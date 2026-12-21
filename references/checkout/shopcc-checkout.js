// ShopCC checkout integration SDK 1.0.0. Bundle before the component initializer.
(function(){if(window.ShopCCCheckout?.version==='1.0.0')return;
"use strict";
/** 外部结账组件的无界面适配层；只调用宿主SDK，不持有鉴权、租户或网络实现。 */
var ShopccCheckout;
(function (ShopccCheckout) {
    const scripts = new WeakMap();
    function create(context) {
        const { sdk, signal } = context;
        const own = [];
        const call = (operation, args = {}) => sdk.api.call(operation, args, { signal });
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
        // 报价金额、税费和币种校验统一交给当前商城宿主。
        async function quote(body) {
            alive();
            const result = await sdk.checkout.quote(body, { signal });
            alive();
            return result;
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
            cart: () => sdk.checkout.snapshot({ signal }),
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
                const recovery = await sdk.checkout.recoveryOrder(orderNo, key, signal);
                alive();
                const restored = await sdk.checkout.recoveryCart(recovery, cart, signal);
                alive();
                return { recovery, cart: restored };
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
                const session = sdk.checkout.createSession({ signal, insuranceEnabled: options.insuranceEnabled === true,
                    recovery: options.recovery || loadedRecovery, insuranceService: api.insuranceQuote });
                cleanup(() => session.dispose());
                return session;
            },
            createAssistedSession() {
                alive();
                const session = sdk.checkout.createAssistedSession(signal);
                cleanup(() => session.dispose());
                return session;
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
})(ShopccCheckout || (ShopccCheckout = {}));
window.ShopCCCheckout = { version: '1.0.0', create: ShopccCheckout.create };

})();
