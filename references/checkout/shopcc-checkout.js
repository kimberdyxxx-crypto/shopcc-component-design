// ShopCC checkout integration SDK 1.0.0. Bundle before the component initializer.
(function(){if(window.ShopCCCheckout?.version==='1.0.0')return;
"use strict";
/** 外部结账组件的无界面适配层；只调用宿主SDK，不持有鉴权、租户或网络实现。 */
var ShopccCheckout;
(function (ShopccCheckout) {
    const locks = new Set();
    const scripts = new WeakMap();
    function create(context) {
        const { sdk, signal } = context;
        const own = [];
        const call = (operation, args = {}) => sdk.api.call(operation, args, { signal });
        const cents = (n) => Number.isSafeInteger(n) && n >= 0;
        const parse = (raw) => { try {
            return typeof raw === 'string' ? JSON.parse(raw) : raw;
        }
        catch {
            return undefined;
        } };
        let disposed = false, loadedRecovery;
        function alive() { if (disposed || signal.aborted)
            throw new DOMException('Checkout disposed', 'AbortError'); }
        function cleanup(off) { own.push(off); return off; }
        function dispose() { if (disposed)
            return; disposed = true; for (const off of own.splice(0).reverse())
            off(); }
        context.onCleanup?.(dispose);
        signal.addEventListener('abort', dispose, { once: true });
        cleanup(() => signal.removeEventListener('abort', dispose));
        async function quote(body) {
            alive();
            const next = await call('DiscountController.apply', { body });
            alive();
            // 含税不再加税，另计税才加；金额统一为整数分，兼容未配置税的现有响应。
            const tax = next?.taxAmount ?? 0, fee = body.insuranceFee ?? 0;
            if (!next || next.currency !== body.currency || ![next.subtotalAmount, next.originalShippingFee, next.payAmount, next.discountAmount ?? 0, tax, fee].every(cents))
                throw Error('Invalid checkout quote');
            const total = next.subtotalAmount + next.originalShippingFee - (next.discountAmount || 0) + fee + (next.taxInclusive === true ? 0 : tax);
            if (!Number.isSafeInteger(total) || next.payAmount !== total)
                throw Error('Invalid checkout total');
            if (body.discountCode && next.applied !== true)
                throw Error(next.message || 'Discount code is not available');
            return next;
        }
        const api = {
            version: '1.0.0',
            countries: () => sdk.country.list({ signal }),
            states: (country, query = '', limit = 50) => sdk.country.states({ country, query, limit }, { signal }),
            cities: (country, query, stateId, limit = 50) => sdk.country.cities({ country, query, stateId, limit }, { signal }),
            shippingMethods: () => call('ShippingController.methods'),
            paymentMethods: () => call('PaymentController.methods'),
            enabledPlugins: () => sdk.plugin.enabled({ signal }),
            customer: () => call('AuthController.me'),
            cart: () => sdk.cart.snapshot({ signal }),
            availableShipping: (methods, country) => methods.filter(m => sdk.checkout.shippingAvailable(m, country)),
            estimateShipping(method, cart) {
                const raw = parse(method.pricingRules), rules = Array.isArray(raw) ? raw : raw?.rules || [], type = raw?.type || rules[0]?.type || 'ORDER_PRICE';
                const value = type === 'PRODUCT_QUANTITY' ? cart.items.reduce((n, i) => n + i.quantity * (i.pieces || 1), 0) : type === 'PRODUCT_WEIGHT' ? cart.items.reduce((n, i) => n + (i.weight || 0) * i.quantity, 0) / 1000 : cart.items.reduce((n, i) => n + i.basePrice * i.quantity, 0);
                const rule = [...rules].sort((a, b) => (a.min || 0) - (b.min || 0)).find(r => value >= (r.min ?? r.minAmount ?? 0) && value <= (r.max ?? r.maxAmount ?? Infinity));
                return sdk.currency.convertMinorUnits(Math.max(0, Math.round(Number(rule?.price) || 0)), cart.currency);
            },
            quote,
            insuranceQuote: (body) => sdk.insurance.calcPrice(body, { signal }),
            paymentResult: (orderNo) => call('OrderController.paymentResult', { query: { orderNo } }),
            shipment: (orderId) => call('OrderController.shipment', { query: { orderId } }),
            recovery: {
                get: (orderNo, key) => call('OrderRecoveryController.get', { path: { orderNo }, query: { key } }),
                continue: (orderNo, key) => call('OrderRecoveryController.continuePayment', { path: { orderNo }, query: { key } })
            },
            async loadRecovery(orderNo, key, cart) {
                const data = await api.recovery.get(orderNo, key);
                alive();
                if (!data || data.orderNo !== orderNo)
                    throw Error('This recovery link is not available');
                if (data.state !== 'READY')
                    return { recovery: { ...data, key }, cart };
                if (data.checkout?.bundles?.length || data.items?.some((item) => item.bundleInstanceId))
                    throw Error('Use the existing bundle checkout to preserve its purchase identity');
                if (cart.currency.code !== data.currency || !Array.isArray(data.items) || !data.items.length || data.items.length > 100)
                    throw Error('Recovered items are unavailable');
                const skus = await call('ProductController.skuBatch', { body: { skuIds: data.items.map((i) => String(i.skuId)) } });
                alive();
                const items = data.items.map((i) => {
                    const sku = skus.find((s) => String(s.id) === String(i.skuId));
                    const quantity = Number(i.quantity);
                    if (!sku || !Number.isSafeInteger(quantity) || quantity < 1 || !cents(sku.price))
                        throw Error('Recovered items are unavailable');
                    return { ...sku, skuId: String(i.skuId), quantity, isGift: i.isGift === true, basePrice: sku.price, unitPriceCents: i.isGift === true ? 0 : sdk.currency.convertMinorUnits(sku.price, cart.currency), available: true };
                });
                return { recovery: { ...data, key }, cart: { ...cart, items, subtotalCents: items.reduce((sum, i) => sum + i.unitPriceCents * i.quantity, 0) } };
            },
            assisted: sdk.checkout.assisted,
            money: (amount, currency) => sdk.currency.formatMoney(amount, currency),
            paymentTarget: (result) => sdk.checkout.paymentTarget(result),
            redirect: (result) => sdk.checkout.redirect(result),
            on: (name, listener) => cleanup(sdk.events.on(name, listener)),
            track: (name, data) => sdk.runtime.readOnly || sdk.checkout.assisted?.enabled() ? Promise.resolve() : sdk.tracking.track(name, data),
            async load() {
                alive();
                if (sdk.checkout.assisted?.enabled()) {
                    const snapshot = await sdk.checkout.assisted.get();
                    if (snapshot?.phase !== 'ready')
                        return { mode: 'assisted', snapshot };
                    const [shipping, plugins] = await Promise.all([sdk.checkout.assisted.deliveryOptions(), api.enabledPlugins()]);
                    alive();
                    return { mode: 'assisted', snapshot, shipping, plugins, payments: [] };
                }
                let [cart, shipping, payments, plugins, countries] = await Promise.all([api.cart(), api.shippingMethods(), api.paymentMethods(), api.enabledPlugins(), api.countries()]);
                alive();
                if (![shipping, payments, plugins, countries].every(Array.isArray))
                    throw Error('Checkout options are unavailable');
                const query = sdk.navigation.query(), orderNo = query.get('recoveryOrderNo'), key = query.get('recoveryKey');
                if (orderNo || key) {
                    if (!orderNo || !key)
                        throw Error('The recovery link is incomplete');
                    const restored = await api.loadRecovery(orderNo, key, cart);
                    loadedRecovery = restored.recovery;
                    return { mode: 'recovery', ...restored, shipping, payments, plugins, countries };
                }
                return { mode: 'normal', cart, shipping, payments, plugins, countries };
            },
            // 已有数组/赠品身份原样保留；不把商品价格或订单凭据写进组件参数。
            input(cart, fields) {
                return { ...fields, currency: cart.currency.code, items: cart.items.map((i) => ({ skuId: String(i.skuId), quantity: i.quantity, basePrice: i.basePrice, unitPriceCents: i.unitPriceCents, isGift: i.isGift === true })), discountCodes: fields.discountCodes || [] };
            },
            createSession(options = {}) {
                alive();
                // 复用宿主transport与订单方法，仅替换本适配层支持税额的报价校验，不改注入SDK。
                const sessionSdk = { ...sdk, checkout: { ...sdk.checkout, quote } };
                const session = createBusiness({ sdk: sessionSdk, signal, insuranceEnabled: options.insuranceEnabled === true, recovery: options.recovery || loadedRecovery,
                    insuranceService: api.insuranceQuote, acquireLock: (orderNo) => {
                        const key = sdk.runtime.shopId + ':' + orderNo;
                        if (locks.has(key))
                            return;
                        locks.add(key);
                        return () => locks.delete(key);
                    } });
                cleanup(() => session.dispose());
                return session;
            },
            createAssistedSession() {
                const assisted = sdk.checkout.assisted;
                let current, revision = 0, busy = false;
                const invalidate = () => { revision++; current = undefined; };
                cleanup(invalidate);
                return { invalidate, dispose: invalidate, get current() { return current; }, get busy() { return busy; },
                    async calculate(input, selected) { const serial = ++revision; const result = await assisted.quote(input.shippingMethodId, selected); alive(); if (serial !== revision)
                        return null; return current = { ...result, input, selected, protection: { selected: selected ? 1 : 0, premium: result.insurance.premium } }; },
                    async submit(input, selected) {
                        if (busy || !current || current.input.shippingMethodId !== input.shippingMethodId || current.selected !== selected)
                            throw Error('Update totals before placing your order');
                        busy = true;
                        try {
                            const result = await assisted.submit(input.paymentMethodId, { shippingMethodId: input.shippingMethodId, insured: selected, expectedPremium: selected ? current.insurance.premium : 0, expectedPayAmount: current.quote.payAmount });
                            alive();
                            if (result.phase !== 'pending' || !result.paymentUrl) {
                                invalidate();
                                const error = Error(result.phase === 'paid' ? 'Payment received.' : 'Check the payment status before trying again.');
                                error.uncertain = result.phase === 'processing';
                                throw error;
                            }
                            return { result, target: sdk.checkout.paymentTarget(result) };
                        }
                        finally {
                            busy = false;
                        }
                    }
                };
            },
            async mountInsurance(slot, options) {
                const plugin = options.plugins.find(p => p.pluginId === 'shipping-insurance');
                if (!plugin || options.show === false)
                    return null;
                const doc = slot.ownerDocument, win = doc.defaultView;
                if (!win.customElements.get('plugin-shipping-insurance')) {
                    if (!scripts.has(doc))
                        scripts.set(doc, new Promise((resolve, reject) => {
                            const script = doc.createElement('script');
                            script.src = new URL('/storefront-v2/plugins/shipping-insurance/1/shipping-insurance.js', doc.baseURI).href;
                            const nonce = doc.querySelector('script[nonce]')?.nonce;
                            if (nonce)
                                script.nonce = nonce;
                            const timer = setTimeout(() => finish(Error('Insurance plugin timed out')), 10000);
                            function finish(error) { clearTimeout(timer); script.onload = script.onerror = null; if (error) {
                                script.remove();
                                scripts.delete(doc);
                                reject(error);
                            }
                            else
                                resolve(); }
                            script.onload = () => finish();
                            script.onerror = () => finish(Error('Unable to load shipping insurance'));
                            doc.head.append(script);
                        }));
                    await scripts.get(doc);
                }
                alive();
                const element = doc.createElement('plugin-shipping-insurance');
                element.beforeMount(parse(plugin.configJson) || {}, { sdk, currency: options.currency, signal });
                slot.append(element);
                element.mounted();
                // 小棉花由结账主动挂载，通用插件宿主跳过此插件，不能只声明同名data-plugin-slot。
                const off = sdk.plugins.on('checkout.insurance-choice', (data) => options.onChange(data.selected === true));
                let destroyed = false;
                const destroy = () => { if (destroyed)
                    return; destroyed = true; off(); element.beforeDestroy?.(); element.remove(); };
                cleanup(destroy);
                return { selected: parse(plugin.configJson)?.defaultSelected === true, update: (state, selected, busy = false) => element.showQuote(state, selected, busy), dispose: destroy };
            },
            dispose
        };
        return api;
    }
    ShopccCheckout.create = create;
    function createBusiness({ sdk, signal, insuranceEnabled, insuranceService, reviewServices, acquireLock, recovery }) {
        const preview = sdk.runtime.readOnly;
        const services = preview && reviewServices ? reviewServices : {
            quote: (body) => sdk.checkout.quote(body, { signal }),
            insurance: (body) => insuranceService(body)
        };
        let revision = 0, current, insuranceCache, submitting = false, uncertain = false;
        let lead, leadRequest, leadKey = '', release;
        // A pending flag belongs only to this server-created initialization order.
        const ownPending = () => {
            const orderNo = recovery?.orderNo || lead;
            if (!orderNo)
                return null;
            const saved = sdk.checkout.getPending(orderNo);
            return saved?.orderNo === orderNo ? saved : null;
        };
        async function refreshPending() {
            const pending = ownPending();
            if (!pending || !sdk.checkout.refreshPending)
                return;
            const order = await sdk.checkout.refreshPending(pending.orderNo, { signal });
            if (order?.checkoutRetryable === true || ['payment_failed', 'expired', 'cancelled'].includes(order?.status)) {
                sdk.checkout.clearPending(pending.orderNo);
                uncertain = false;
                submitting = false;
                release?.();
                release = undefined;
            }
        }
        const copy = (value) => JSON.parse(JSON.stringify(value));
        const cents = (value) => Number.isSafeInteger(value) && value >= 0;
        const fingerprint = (input) => JSON.stringify(input);
        const acceptedCodes = (quote) => [...new Set((Array.isArray(quote.discountCodes) ? quote.discountCodes :
                (quote.applications || []).filter((row) => row.method === 'CODE' && row.code).map((row) => row.code))
                .map((code) => String(code).trim().toUpperCase()).filter(Boolean))];
        const alive = () => {
            if (signal.aborted)
                throw Error('Checkout cancelled');
        };
        const track = (name, value) => {
            if (!preview)
                void sdk.tracking.track(name, value).catch(() => { });
        };
        function request(input, insuranceFee = 0) {
            return {
                currency: input.currency, contactEmail: input.email, items: input.items.filter((item) => !item.isGift).map(({ skuId, quantity }) => ({ skuId, quantity })),
                shippingMethodId: input.shippingMethodId || undefined, shippingCountry: input.shippingAddress.country || undefined,
                discountCodes: input.discountCodes?.length ? input.discountCodes : undefined, insuranceFee,
                ...(recovery ? { recoveryOrderNo: recovery.orderNo, recoveryKey: recovery.key } : {})
            };
        }
        function validateQuote(quote, input, fee) {
            if (!quote || quote.currency !== input.currency || !['subtotalAmount', 'originalShippingFee', 'payAmount'].every((name) => cents(quote[name]))
                || !cents(quote.discountAmount ?? 0) || !cents(quote.taxAmount ?? 0) || quote.payAmount !== quote.subtotalAmount + quote.originalShippingFee - (quote.discountAmount || 0) + fee + (quote.taxInclusive === true ? 0 : (quote.taxAmount || 0))) {
                throw Error('The checkout quote is invalid. Please try again.');
            }
            if (quote.reasonCode === 'ZERO_AMOUNT_PAYMENT_UNSUPPORTED' || quote.payAmount === 0) {
                throw Error(quote.message || 'This payment method cannot process a zero-total order.');
            }
            if (!cents(quote.shippingDiscountAmount ?? 0) || (quote.shippingDiscountAmount || 0) > quote.originalShippingFee) {
                throw Error('The shipping discount is invalid. Please update your quote.');
            }
            return quote;
        }
        async function calculate(input, selected) {
            if (!input.items.some((item) => item.isGift !== true))
                throw Error('Select at least one paid product to checkout.');
            const version = ++revision;
            current = undefined;
            if (!services)
                throw Error('Live quoting is disabled in the editor preview.');
            const quoteInput = copy(input);
            let base = validateQuote(await services.quote(request(quoteInput)), quoteInput, 0);
            alive();
            if (version !== revision)
                return null;
            const insuranceKey = JSON.stringify([quoteInput.currency, quoteInput.items, quoteInput.shippingMethodId,
                quoteInput.shippingAddress.country, base.subtotalAmount, base.originalShippingFee, base.discountAmount, base.payAmount]);
            let insurance = { status: 'disabled', premium: 0, currency: input.currency, error: '' };
            if (insuranceEnabled && quoteInput.shippingMethodId && quoteInput.shippingAddress.country) {
                if (insuranceCache?.key === insuranceKey && Date.now() - insuranceCache.at < 120000)
                    insurance = insuranceCache.value;
                else {
                    try {
                        // XCOTTON uses decimal major units; orders and checkout quotes use integer minor units.
                        const result = await services.insurance({
                            currency: input.currency,
                            totalPrice: (base.subtotalAmount / 100).toFixed(2), totalPayPrice: (base.payAmount / 100).toFixed(2),
                            preferentialPrice: ((base.discountAmount || 0) / 100).toFixed(2), taxPrice: ((base.taxAmount || 0) / 100).toFixed(2), shipPrice: (base.originalShippingFee / 100).toFixed(2)
                        });
                        alive();
                        if (version !== revision)
                            return null;
                        const premium = Math.round(Number(result?.premium) * 100);
                        if (result?.rcAction !== 'accept')
                            throw Error(result?.rcMsg || 'Shipping insurance is not available for this order.');
                        if (result.currency !== input.currency)
                            throw Error('Shipping insurance currency does not match the checkout currency.');
                        if (!cents(premium) || premium <= 0 || premium > 2147483647)
                            throw Error('Invalid shipping insurance premium.');
                        insurance = { status: 'ready', premium, currency: result.currency, error: '' };
                        insuranceCache = { key: insuranceKey, value: insurance, at: Date.now() };
                    }
                    catch (error) {
                        if (signal.aborted || version !== revision)
                            return null;
                        insurance = { status: 'error', premium: 0, currency: input.currency, error: error.message };
                        insuranceCache = undefined;
                    }
                }
            }
            if (selected && insuranceEnabled && quoteInput.shippingMethodId && quoteInput.shippingAddress.country && insurance.status !== 'ready') {
                const error = Error(insurance.error || 'Wait for the insurance quote.');
                error.insurance = insurance;
                throw error;
            }
            const protection = { selected: selected && insuranceEnabled && insurance.status === 'ready' ? 1 : 0, premium: insurance.premium, currency: input.currency, serviceOrderNo: '' };
            const fee = protection.selected ? protection.premium : 0;
            const quote = fee ? validateQuote(await services.quote(request(quoteInput, fee)), quoteInput, fee) : base;
            alive();
            if (version !== revision)
                return null;
            if (quote.subtotalAmount !== base.subtotalAmount || quote.originalShippingFee !== base.originalShippingFee
                || (quote.discountAmount || 0) !== (base.discountAmount || 0))
                throw Error('Prices changed. Review the updated quote before continuing.');
            quoteInput.discountCodes = acceptedCodes(quote);
            current = { input: quoteInput, key: fingerprint(quoteInput), selected: Boolean(selected), quote, insurance, protection, at: Date.now() };
            sdk.plugins.emit('checkout.insurance-updated', protection);
            return copy(current);
        }
        function invalidate() { revision++; current = undefined; }
        async function captureLead(input, duringSubmit = false) {
            if (preview || recovery || (submitting && !duringSubmit) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email))
                return null;
            const key = JSON.stringify([input.email, input.currency, input.items.map((i) => [i.skuId, i.quantity, i.isGift])]);
            if (lead && key === leadKey)
                return lead;
            if (leadRequest) {
                await leadRequest;
                return captureLead(input, duringSubmit);
            }
            leadRequest = (async () => {
                const result = await sdk.order.createLead({
                    email: input.email, name: input.shippingAddress.firstName + ' ' + input.shippingAddress.lastName,
                    currency: input.currency, items: input.items.filter((i) => !i.isGift).map((i) => ({ skuId: i.skuId, quantity: i.quantity, price: i.unitPriceCents ?? i.basePrice })),
                    shippingAddress: input.shippingAddress, billingAddress: input.billingAddress, buyerNote: input.buyerNote
                }, { signal });
                alive();
                if (!result?.orderNo)
                    throw Error('Unable to save checkout details. Please try again.');
                lead = String(result.orderNo);
                leadKey = key;
                uncertain = Boolean(ownPending());
                return lead;
            })();
            try {
                return await leadRequest;
            }
            finally {
                leadRequest = undefined;
            }
        }
        async function submit(input, selected) {
            if (preview)
                return { preview: true };
            await refreshPending();
            if (submitting || uncertain || ownPending())
                throw Error('Check your pending payment before placing another order.');
            if (!current || current.key !== fingerprint(input) || current.selected !== Boolean(selected))
                throw Error('Update totals before placing your order.');
            submitting = true;
            const displayed = copy(current);
            let creating = false, orderNoForRetry = '';
            try {
                // Recheck live prices and stock immediately before submitting, including guest carts.
                if (!recovery) {
                    const snapshot = await sdk.cart.snapshot({ signal });
                    alive();
                    if (snapshot.currency.code !== input.currency || JSON.stringify(snapshot.items.map((i) => [i.skuId, i.quantity, i.basePrice, i.available, i.isGift === true]))
                        !== JSON.stringify(input.items.map((i) => [i.skuId, i.quantity, i.basePrice, true, i.isGift === true]))) {
                        throw Error('Your cart or prices changed. Review your cart before ordering.');
                    }
                }
                else {
                    const confirmed = await sdk.controllers.OrderRecoveryController.continuePayment({ path: { orderNo: recovery.orderNo }, query: { key: recovery.key } }, { signal });
                    if (confirmed.state !== 'READY')
                        throw Error(confirmed.message || 'Recovery state changed. Check payment status.');
                }
                const latest = await calculate(input, selected);
                alive();
                if (!latest || latest.quote.payAmount !== displayed.quote.payAmount || (selected && latest.insurance.premium !== displayed.insurance.premium)
                    || latest.quote.subtotalAmount !== displayed.quote.subtotalAmount || latest.quote.originalShippingFee !== displayed.quote.originalShippingFee) {
                    throw Error('Prices changed. Review the updated totals before placing your order.');
                }
                const submittedCodes = acceptedCodes(latest.quote);
                if (input.discountCodes.some((code) => !submittedCodes.includes(code.trim().toUpperCase()))) {
                    throw Error('A discount code is no longer available. Review the updated discounts before ordering.');
                }
                let orderNo = recovery?.orderNo;
                if (!orderNo) {
                    // captureLead shares requests and identity with the debounced email capture.
                    orderNo = await captureLead(input, true);
                }
                if (!orderNo)
                    throw Error('Unable to initialize checkout.');
                alive();
                orderNoForRetry = orderNo;
                // Different orders may submit together; only this order shares a lock.
                release = acquireLock?.(orderNo);
                if (acquireLock && !release)
                    throw Error('This order is already submitting. Check its payment status.');
                if (ownPending())
                    throw Error('Check this order payment status before submitting it again.');
                sdk.checkout.setPending(orderNo);
                creating = true;
                uncertain = true;
                const items = input.items.filter((i) => !i.isGift).map((i) => ({ skuId: i.skuId, quantity: i.quantity, price: i.unitPriceCents ?? i.basePrice }));
                const giftItems = input.items.filter((i) => i.isGift).map((i) => ({ skuId: i.skuId, quantity: i.quantity }));
                // 上报真实发起的付款请求。报价复核或重复提交拦截不计为付款尝试。
                track('payment_attempt', { methodId: input.paymentMethodId, payAmount: latest.quote.payAmount, currency: input.currency });
                // Payment creation includes the gateway round trip; retain V1-style waiting without retrying.
                const result = await sdk.order.createV2({
                    leadOrderNo: orderNo, items, ...(giftItems.length ? { giftItems } : {}),
                    contact: { email: input.email, subscribe: input.subscribe }, shippingAddress: input.shippingAddress, billingAddress: input.billingAddress,
                    shippingMethodId: input.shippingMethodId, shippingMethodName: input.shippingMethodName, paymentMethodId: input.paymentMethodId,
                    shippingFee: latest.quote.originalShippingFee, insuranceFee: latest.protection.selected ? latest.protection.premium : 0,
                    shippingInsurance: latest.protection, totalPrice: (latest.quote.payAmount / 100).toFixed(2), currency: input.currency,
                    expectedPayAmount: latest.quote.payAmount,
                    discountCodes: submittedCodes.length ? submittedCodes : undefined, buyerNote: input.buyerNote,
                    ...(recovery ? { recoveryKey: recovery.key } : {})
                }, { signal, timeoutMs: 60000 });
                alive();
                if (!result?.orderNo)
                    throw Error('Order response is incomplete.');
                sdk.checkout.setPending(String(result.orderNo));
                const target = sdk.checkout.paymentTarget(result);
                if (!recovery) {
                    try {
                        const loggedIn = sdk.auth.isLoggedIn();
                        if (loggedIn)
                            sdk.events.emit('cart:changed');
                        // The backend consumes signed-in paid rows; explicit gifts remain
                        // browser-scoped and must be consumed separately after order creation.
                        const rows = await sdk.cart.get();
                        for (const item of input.items.filter((row) => !loggedIn || row.isGift === true)) {
                            const remaining = rows.find((row) => row.skuId === item.skuId && (row.isGift === true) === (item.isGift === true));
                            if (remaining)
                                await sdk.cart.update(item.skuId, Math.max(0, remaining.quantity - item.quantity));
                        }
                    }
                    catch { /* An already created order must not be retried because cart cleanup failed. */ }
                }
                return { result, target };
            }
            catch (error) {
                // 409 is a quote conflict; 422 is a confirmed validation/gateway rejection.
                // A transport failure remains uncertain and must never be retried blindly.
                if (creating && error.endpoint === 'OrderController.createV2' && (error.code === 409 || (error.status === 200 && error.code === 422))) {
                    sdk.checkout.clearPending(orderNoForRetry);
                    uncertain = false;
                    creating = false;
                    if (error.code === 409)
                        current = undefined;
                }
                if (creating) {
                    error.uncertain = true;
                    error.message = (error.message ? error.message + ' ' : '') + 'Order submission may have completed. Check payment status before retrying.';
                }
                throw error;
            }
            finally {
                // The per-order pending ledger and server row lock protect an uncertain attempt.
                // Do not retain a window-wide in-flight lock after the request has settled.
                release?.();
                release = undefined;
                submitting = false;
            }
        }
        return {
            calculate, invalidate, captureLead, submit, refreshPending, get pending() { return ownPending(); }, get current() { return current; }, get busy() { return submitting; }, get uncertain() { return uncertain; }, dispose() {
                invalidate();
                if (!uncertain)
                    release?.();
            }
        };
    }
})(ShopccCheckout || (ShopccCheckout = {}));
window.ShopCCCheckout = { version: '1.0.0', create: ShopccCheckout.create };

})();
