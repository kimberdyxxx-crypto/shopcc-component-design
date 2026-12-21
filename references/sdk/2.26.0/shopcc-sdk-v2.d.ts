declare namespace ShopccV2 {
    const endpoints: Record<string, Endpoint>;
}
declare namespace ShopccV2 {
    type ApiCaller = <T = unknown>(operation: string, args?: ApiArguments, options?: RequestOptions) => Promise<T>;
    interface ApiControllers {
        ArticleController: {
            /** GET /article/detail; storefront; Java: Result<Map<String, Object>> */
            detail<T = unknown>(args: {
                query: {
                    "slug": string;
                };
            }, options?: RequestOptions): Promise<T>;
            /** POST /article/page; storefront; Java: Result<Map<String, Object>> */
            page<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** GET /article/titles; storefront; Java: Result<List<Map<String, Object>>> */
            titles<T = unknown>(args?: {}, options?: RequestOptions): Promise<T>;
        };
        AuthController: {
            /** POST /auth/send-code; storefront; Java: Result<Void> */
            sendCode<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /auth/verify-code; storefront; Java: Result<Map<String, Object>> */
            verifyCode<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /auth/register; storefront; Java: Result<Map<String, Object>> */
            register<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** GET /auth/me; storefront; Java: Result<Map<String, Object>> */
            me<T = unknown>(args?: {}, options?: RequestOptions): Promise<T>;
        };
        BDomainProxyController: {
            /** ANY /payment-order/proxy-create; serverOnly; Java: ResponseEntity<byte[]> */
            proxy<T = Response>(args?: {
                body?: unknown;
                query?: JsonObject;
            }, options?: RequestOptions): Promise<T>;
        };
        BlogController: {
            /** GET /blog/detail; storefront; Java: Result<Map<String, Object>> */
            detail<T = unknown>(args: {
                query: {
                    "slug": string;
                };
            }, options?: RequestOptions): Promise<T>;
            /** POST /blog/page; storefront; Java: Result<Map<String, Object>> */
            page<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** GET /blog/titles; storefront; Java: Result<List<Map<String, Object>>> */
            titles<T = unknown>(args?: {}, options?: RequestOptions): Promise<T>;
        };
        BundleComboController: {
            /** GET /bundle-combo/detail; storefront; Java: Result<Map<String, Object>> */
            detail<T = unknown>(args: {
                query: {
                    "routeName": string;
                };
            }, options?: RequestOptions): Promise<T>;
        };
        BundleController: {
            /** GET /bundle/detail; storefront; Java: Result<Map<String, Object>> */
            detail<T = unknown>(args: {
                query: {
                    "routeName": string;
                };
            }, options?: RequestOptions): Promise<T>;
        };
        CartController: {
            /** GET /cart/get; storefront; Java: Result<List<CartVO>> */
            get<T = unknown>(args?: {}, options?: RequestOptions): Promise<T>;
            /** POST /cart/add; storefront; Java: Result<Void> */
            add<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /cart/update; storefront; Java: Result<Void> */
            update<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /cart/remove; storefront; Java: Result<Void> */
            remove<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /cart/clear; storefront; Java: Result<Void> */
            clear<T = unknown>(args?: {}, options?: RequestOptions): Promise<T>;
            /** POST /cart/merge; storefront; Java: Result<Void> */
            merge<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
        };
        CheckoutController: {
            /** GET /pre-checkout/get-checkout-url/{orderNo}; storefront; Java: Result<Map<String, Object>> */
            getCheckoutUrl<T = unknown>(args: {
                path: {
                    "orderNo": string;
                };
                query?: {
                    "recoveryKey"?: string;
                };
            }, options?: RequestOptions): Promise<T>;
            /** GET /checkout/get-checkout-url/{orderNo}; storefront; Java: Result<Map<String, Object>> */
            getCheckoutUrlLegacy<T = unknown>(args: {
                path: {
                    "orderNo": string;
                };
                query?: {
                    "recoveryKey"?: string;
                };
            }, options?: RequestOptions): Promise<T>;
            /** GET /pre-checkout/payment-urls/{paymentNo}; storefront; Java: Result<Map<String, String>> */
            getPaymentUrls<T = unknown>(args: {
                path: {
                    "paymentNo": string;
                };
            }, options?: RequestOptions): Promise<T>;
        };
        CollectionController: {
            /** POST /collection/list; storefront; Java: Result<List<CollectionVO>> */
            list<T = unknown>(args?: {}, options?: RequestOptions): Promise<T>;
            /** GET /collection/detail; storefront; Java: Result<Map<String, Object>> */
            detail<T = unknown>(args: {
                query: {
                    "routeName": string;
                    "page"?: number;
                    "size"?: number;
                    "sortBy"?: string;
                };
            }, options?: RequestOptions): Promise<T>;
        };
        CurrencyController: {
            /** GET /currency/shop; storefront; Java: Result<Map<String, Object>> */
            shopCurrencies<T = unknown>(args?: {}, options?: RequestOptions): Promise<T>;
        };
        CustomerController: {
            /** GET /customer/profile; storefront; Java: Result<Map<String, Object>> */
            profile<T = unknown>(args?: {}, options?: RequestOptions): Promise<T>;
            /** PUT /customer/profile; storefront; Java: Result<Void> */
            updateProfile<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** GET /customer/addresses; storefront; Java: Result<Map<String, Object>> */
            addresses<T = unknown>(args?: {}, options?: RequestOptions): Promise<T>;
        };
        DiscountController: {
            /** POST /discount/apply; storefront; Java: Result<Map<String, Object>> */
            apply<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /discount/activity; storefront; Java: Result<Map<String, Object>> */
            activity<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /discount/product-activities; storefront; Java: Result<java.util.List<Map<String, Object>>> */
            productActivities<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /discount/checkout-activities; storefront; Java: Result<Map<String, Object>> */
            checkoutActivities<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
        };
        DomainController: {
            /** POST /domain/bind; admin; Java: Result<ShopDomain> */
            bind<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /domain/verify; admin; Java: Result<ShopDomain> */
            verify<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /domain/unbind; admin; Java: Result<Void> */
            unbind<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** GET /domain/list; admin; Java: Result<List<ShopDomain>> */
            list<T = unknown>(args?: {}, options?: RequestOptions): Promise<T>;
        };
        DomainRoutingProofController: {
            /** GET /storefront-v2/domain-routing-proof/{token}; storefront; Java: ResponseEntity<String> */
            proof<T = unknown>(args: {
                path: {
                    "token": string;
                };
            }, options?: RequestOptions): Promise<T>;
        };
        EmailController: {
            /** POST /email/send; admin; Java: Result<Map<String, String>> */
            send<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** GET /email/setting/list; admin; Java: Result<List<Map<String, Object>>> */
            settingList<T = unknown>(args?: {}, options?: RequestOptions): Promise<T>;
            /** POST /email/setting/toggle; admin; Java: Result<Void> */
            settingToggle<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /email/setting/batch; admin; Java: Result<Void> */
            settingBatch<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /email/record/list; admin; Java: Result<Map<String, Object>> */
            recordList<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
        };
        EmailEntryController: {
            /** POST /event/email-entry; storefront; Java: Result<Void> */
            record<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
        };
        EmailOpenController: {
            /** GET /event/email-open/{token}.gif; storefront; Java: ResponseEntity<byte[]> */
            image<T = Response>(args: {
                path: {
                    "token": string;
                };
                headers?: {
                    "User-Agent"?: string;
                };
            }, options?: RequestOptions): Promise<T>;
            /** HEAD /event/email-open/{token}.gif; storefront; Java: ResponseEntity<byte[]> */
            head<T = Response>(args: {
                path: {
                    "token": string;
                };
            }, options?: RequestOptions): Promise<T>;
        };
        EmailTemplateController: {
            /** GET /email-template/list; admin; Java: Result<List<SysEmailTemplate>> */
            list<T = unknown>(args?: {}, options?: RequestOptions): Promise<T>;
            /** GET /email-template/get; admin; Java: Result<SysEmailTemplate> */
            get<T = unknown>(args: {
                query: {
                    "code": string;
                };
            }, options?: RequestOptions): Promise<T>;
            /** POST /email-template/save; admin; Java: Result<SysEmailTemplate> */
            save<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /email-template/delete; admin; Java: Result<Void> */
            delete<T = unknown>(args: {
                query: {
                    "id": string;
                };
            }, options?: RequestOptions): Promise<T>;
        };
        EventController: {
            /** POST /event/track; storefront; Java: Result<Void> */
            track<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /event/track-batch; storefront; Java: Result<Void> */
            trackBatch<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** GET /event/realtime; admin; Java: Result<Map<String, Object>> */
            realtime<T = unknown>(args?: {
                query?: {
                    "domain"?: string;
                    "minutes"?: number;
                };
            }, options?: RequestOptions): Promise<T>;
            /** GET /event/recent-products; admin; Java: Result<List<String>> */
            recentProducts<T = unknown>(args?: {
                query?: {
                    "type"?: string;
                    "domain"?: string;
                    "limit"?: number;
                };
            }, options?: RequestOptions): Promise<T>;
            /** GET /event/recent-pages; admin; Java: Result<java.util.List<Map<String, Object>>> */
            recentPages<T = unknown>(args?: {
                query?: {
                    "domain"?: string;
                    "limit"?: number;
                };
            }, options?: RequestOptions): Promise<T>;
            /** GET /event/recent-collections; admin; Java: Result<java.util.List<Map<String, Object>>> */
            recentCollections<T = unknown>(args?: {
                query?: {
                    "domain"?: string;
                    "limit"?: number;
                };
            }, options?: RequestOptions): Promise<T>;
            /** GET /event/today-funnel; admin; Java: Result<Map<String, Object>> */
            todayFunnel<T = unknown>(args?: {
                query?: {
                    "domain"?: string;
                };
            }, options?: RequestOptions): Promise<T>;
            /** GET /event/funnel-detail; admin; Java: Result<Map<String, Object>> */
            funnelDetail<T = unknown>(args?: {
                query?: {
                    "start"?: string;
                    "end"?: string;
                    "source"?: string;
                    "domain"?: string;
                };
            }, options?: RequestOptions): Promise<T>;
            /** GET /event/funnel; admin; Java: Result<List<FunnelStage>> */
            funnel<T = unknown>(args?: {
                query?: {
                    "start"?: string;
                    "end"?: string;
                };
            }, options?: RequestOptions): Promise<T>;
        };
        FreePayProxyController: {
            /** ANY /f/**; storefront; Java: ResponseEntity<byte[]> */
            proxy<T = Response>(args?: {
                path?: {
                    "path"?: string;
                };
                body?: unknown;
                query?: JsonObject;
            }, options?: RequestOptions): Promise<T>;
        };
        GuestMessageController: {
            /** POST /guest-message; storefront; Java: Result<Map<String, String>> */
            submit<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /guest-message/images; storefront; Java: Result<Map<String, String>> */
            image<T = unknown>(args: {
                body: FormData;
            }, options?: RequestOptions): Promise<T>;
        };
        InsuranceProxyController: {
            /** POST /proxy/insurance/calc-price; storefront; Java: Result<Map<String, Object>> */
            calcPrice<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
        };
        MediaController: {
            /** POST /media/upload; admin; Java: Result<UploadVO> */
            upload<T = unknown>(args: {
                query?: {
                    "name"?: string;
                };
                body: FormData;
            }, options?: RequestOptions): Promise<T>;
            /** POST /media/page; admin; Java: Result<Map<String, Object>> */
            page<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** GET /media/{*filePath}; storefront; Java: ResponseEntity<Resource> */
            serve<T = Response>(args: {
                path: {
                    "filePath": string;
                };
            }, options?: RequestOptions): Promise<T>;
        };
        MenuNavigationController: {
            /** GET /shop-menu-navigation/list; storefront; Java: Result<List<MenuNavItemVO>> */
            list<T = unknown>(args?: {}, options?: RequestOptions): Promise<T>;
            /** GET /shop-menu-navigation/get; storefront; Java: Result<Map<String, Object>> */
            get<T = unknown>(args: {
                query: {
                    "id": string;
                };
            }, options?: RequestOptions): Promise<T>;
        };
        NewsletterController: {
            /** POST /newsletter/subscribe; storefront; Java: Result<Map<String, String>> */
            subscribe<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** GET /newsletter/templates; storefront; Java: Result<List<Map<String, Object>>> */
            templates<T = unknown>(args?: {}, options?: RequestOptions): Promise<T>;
        };
        OrderController: {
            /** POST /order/create; storefront; Java: Result<Map<String, Object>> */
            create<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /order/lead; storefront; Java: Result<Map<String, Object>> */
            createLead<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /order/lead/abandon; storefront; Java: Result<Void> */
            abandonLead<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /order/create-v2; storefront; Java: Result<Map<String, Object>> */
            createV2<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /order/virtual-create; storefront; Java: Result<Map<String, Object>> */
            virtualCreate<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** GET /order/detail; storefront; Java: Result<Map<String, Object>> */
            detail<T = unknown>(args: {
                query: {
                    "id": string;
                };
            }, options?: RequestOptions): Promise<T>;
            /** POST /order/list; storefront; Java: Result<Map<String, Object>> */
            list<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /order/cancel; storefront; Java: Result<Void> */
            cancel<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** GET /order/payment-result; storefront; Java: Result<Map<String, Object>> */
            paymentResult<T = unknown>(args: {
                query: {
                    "orderNo": string;
                };
            }, options?: RequestOptions): Promise<T>;
            /** GET /order/shipment; storefront; Java: Result<Map<String, Object>> */
            shipment<T = unknown>(args: {
                query: {
                    "orderId": string;
                };
            }, options?: RequestOptions): Promise<T>;
        };
        OrderRecoveryController: {
            /** GET /order-recovery/{orderNo}; storefront; Java: Result<OrderRecoveryService.RecoveryResult> */
            get<T = unknown>(args: {
                path: {
                    "orderNo": string;
                };
                query: {
                    "key": string;
                };
            }, options?: RequestOptions): Promise<T>;
            /** POST /order-recovery/{orderNo}/continue; storefront; Java: Result<OrderRecoveryService.RecoveryResult> */
            continuePayment<T = unknown>(args: {
                path: {
                    "orderNo": string;
                };
                query: {
                    "key": string;
                };
            }, options?: RequestOptions): Promise<T>;
        };
        PaymentController: {
            /** GET /payment/methods; storefront; Java: Result<List<Map<String, Object>>> */
            methods<T = unknown>(args?: {}, options?: RequestOptions): Promise<T>;
        };
        PaymentNotifyController: {
            /** POST /payment/freepay/notify; serverOnly; Java: Result<String> */
            notify<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
        };
        PaymentNotifyV2Controller: {
            /** POST /payment/yourpay/notify; serverOnly; Java: Result<String> */
            notify<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
        };
        PixelController: {
            /** GET /pixel/active; storefront; Java: Result<PixelConfigPublicVO> */
            active<T = unknown>(args?: {
                query?: {
                    "pixelCode"?: string;
                    "inviteCode"?: string;
                    "platform"?: string;
                };
            }, options?: RequestOptions): Promise<T>;
            /** POST /pixel/config/list; admin; Java: Result<List<ShopPixelConfig>> */
            list<T = unknown>(args?: {}, options?: RequestOptions): Promise<T>;
            /** GET /pixel/config/get; admin; Java: Result<ShopPixelConfig> */
            get<T = unknown>(args: {
                query: {
                    "id": string;
                };
            }, options?: RequestOptions): Promise<T>;
            /** POST /pixel/config/save; admin; Java: Result<ShopPixelConfig> */
            save<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /pixel/config/delete; admin; Java: Result<Void> */
            delete<T = unknown>(args: {
                query: {
                    "id": string;
                };
            }, options?: RequestOptions): Promise<T>;
        };
        PluginController: {
            /** GET /plugin/enabled; storefront; Java: Result<List<ShopPlugin>> */
            getEnabled<T = unknown>(args?: {}, options?: RequestOptions): Promise<T>;
            /** POST /plugin/list; admin; Java: Result<Map<String, Object>> */
            list<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /plugin/install; admin; Java: Result<Map<String, Object>> */
            install<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /plugin/upgrade; admin; Java: Result<Void> */
            upgrade<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /plugin/enable; admin; Java: Result<Void> */
            enable<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /plugin/disable; admin; Java: Result<Void> */
            disable<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /plugin/delete; admin; Java: Result<Void> */
            delete<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /plugin/save-config; admin; Java: Result<Void> */
            saveConfig<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** GET /plugin/recent-purchases/popup-data; storefront; Java: Result<List<Map<String, Object>>> */
            recentPurchasesPopupData<T = unknown>(args?: {}, options?: RequestOptions): Promise<T>;
        };
        ProductController: {
            /** GET /product/list-all; storefront; Java: Result<Map<String, Object>> */
            listAll<T = unknown>(args?: {}, options?: RequestOptions): Promise<T>;
            /** POST /product/page; storefront; Java: Result<Map<String, Object>> */
            page<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /product/list-page; storefront; Java: Result<Map<String, Object>> */
            listPage<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** GET /product/detail; storefront; Java: Result<ProductDetail> */
            detail<T = unknown>(args: {
                query: {
                    "routeName": string;
                };
            }, options?: RequestOptions): Promise<T>;
            /** POST /product/sku-batch; storefront; Java: Result<List<Map<String, Object>>> */
            skuBatch<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** GET /product/titles; storefront; Java: Result<List<Map<String, Object>>> */
            titles<T = unknown>(args?: {}, options?: RequestOptions): Promise<T>;
            /** POST /product/increment-cart-count; storefront; Java: Result<Void> */
            incrementCartCount<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
        };
        ProductReviewController: {
            /** POST /review/page; storefront; Java: Result<Map<String, Object>> */
            page<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /review/all-page; storefront; Java: Result<Map<String, Object>> */
            allPage<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** GET /review/summary; storefront; Java: Result<ProductReviewService.Summary> */
            summary<T = unknown>(args: {
                query: {
                    "productId": string;
                };
            }, options?: RequestOptions): Promise<T>;
        };
        ProductTagController: {
            /** GET /tag/list; storefront; Java: Result<List<TagVO>> */
            list<T = unknown>(args?: {}, options?: RequestOptions): Promise<T>;
        };
        SeoController: {
            /** GET /robots.txt; storefront; Java: String */
            robots<T = Response>(args?: {}, options?: RequestOptions): Promise<T>;
            /** GET /sitemap.xml; storefront; Java: String */
            sitemap<T = Response>(args?: {}, options?: RequestOptions): Promise<T>;
        };
        SeoHeadController: {
            /** GET /seo/head; storefront; Java: ResponseEntity<String> */
            headSeoHead<T = Response>(args?: {}, options?: RequestOptions): Promise<T>;
            /** GET /seo/head/**; storefront; Java: ResponseEntity<String> */
            headSeoHeadPath<T = Response>(args?: {
                path?: {
                    "path"?: string;
                };
            }, options?: RequestOptions): Promise<T>;
        };
        ShippingController: {
            /** GET /shipping/methods; storefront; Java: Result<List<ShippingMethod>> */
            methods<T = unknown>(args?: {}, options?: RequestOptions): Promise<T>;
        };
        ShopBlockPresetController: {
            /** GET /shop-block-preset/getById; admin; Java: Result<ShopBlockPreset> */
            getById<T = unknown>(args: {
                query: {
                    "id": string;
                    "decorationId"?: string;
                    "type"?: number;
                    "typeId"?: string;
                };
            }, options?: RequestOptions): Promise<T>;
            /** POST /shop-block-preset/listByShop; admin; Java: Result<List<ShopBlockPreset>> */
            listByShop<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /shop-block-preset/save; admin; Java: Result<SaveResp> */
            save<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /shop-block-preset/delete; admin; Java: Result<Void> */
            delete<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
        };
        ShopController: {
            /** GET /shop/info; storefront; Java: Result<Map<String, Object>> */
            info<T = unknown>(args?: {}, options?: RequestOptions): Promise<T>;
        };
        ShopDomainManagementController: {
            /** POST /storefront-v2/workspace/domains/api; storefront; Java: ResponseEntity<?> */
            call<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
        };
        ShopPageConfigController: {
            /** GET /shop-page-config/getAllRoute; admin; Java: Result<List<RouteVO>> */
            getAllRoute<T = unknown>(args?: {
                query?: {
                    "templateId"?: string;
                    "decorationId"?: string;
                };
            }, options?: RequestOptions): Promise<T>;
            /** POST /shop-page-config/getTheme; admin; Java: Result<ShopPageConfig> */
            getTheme<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /shop-page-config/saveTheme; admin; Java: Result<Void> */
            saveTheme<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /shop-page-config/create; admin; Java: Result<RouteVO> */
            create<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /shop-page-config/create-product-page; admin; Java: Result<RouteVO> */
            createProductPage<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /shop-page-config/restore-product-page; admin; Java: Result<Void> */
            restoreProductPage<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /shop-page-config/create-collection-page; admin; Java: Result<RouteVO> */
            createCollectionPage<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /shop-page-config/restore-collection-page; admin; Java: Result<Void> */
            restoreCollectionPage<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /shop-page-config/delete; admin; Java: Result<Void> */
            delete<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /shop-page-config/validateEditToken; admin; Java: Result<TokenValidationVO> */
            validateEditToken<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
        };
        ShopSeoConfigController: {
            /** GET /shop-seo-config/get; storefront; Java: Result<ShopSeoConfig> */
            get<T = unknown>(args: {
                query: {
                    "targetType": string;
                    "targetId"?: string;
                };
            }, options?: RequestOptions): Promise<T>;
        };
        SysConfigController: {
            /** GET /sys-config/all; admin; Java: Result<Map<String, String>> */
            all<T = unknown>(args?: {}, options?: RequestOptions): Promise<T>;
            /** GET /sys-config/get; admin; Java: Result<String> */
            get<T = unknown>(args: {
                query: {
                    "key": string;
                };
            }, options?: RequestOptions): Promise<T>;
        };
        SysPluginController: {
            /** POST /sys-plugin/list; admin; Java: Result<Map<String, Object>> */
            list<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** GET /sys-plugin/detail; admin; Java: Result<SysPlugin> */
            detail<T = unknown>(args: {
                query: {
                    "id": string;
                };
            }, options?: RequestOptions): Promise<T>;
            /** POST /sys-plugin/save; admin; Java: Result<Map<String, Object>> */
            save<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /sys-plugin/delete; admin; Java: Result<Void> */
            delete<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
        };
        SysTemplateController: {
            /** POST /sys-template/create; admin; Java: Result<String> */
            create<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /sys-template/setStatus; admin; Java: Result<Void> */
            setStatus<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** GET /sys-template/get; admin; Java: Result<SysTemplate> */
            get<T = unknown>(args: {
                query: {
                    "id": string;
                };
            }, options?: RequestOptions): Promise<T>;
        };
        SysTextTemplateController: {
            /** GET /sys-text-template/list; admin; Java: Result<List<SysTextTemplate>> */
            list<T = unknown>(args?: {}, options?: RequestOptions): Promise<T>;
            /** GET /sys-text-template/get; admin; Java: Result<SysTextTemplate> */
            get<T = unknown>(args: {
                query: {
                    "code": string;
                };
            }, options?: RequestOptions): Promise<T>;
            /** POST /sys-text-template/save; admin; Java: Result<SysTextTemplate> */
            save<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /sys-text-template/delete; admin; Java: Result<Void> */
            delete<T = unknown>(args: {
                query: {
                    "id": string;
                };
            }, options?: RequestOptions): Promise<T>;
        };
        TemplatePageController: {
            /** POST /template-page/saveTheme; admin; Java: Result<Void> */
            saveTheme<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /template-page/create; admin; Java: Result<Long> */
            create<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /template-page/delete; admin; Java: Result<Void> */
            delete<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
        };
        VirtualOrderController: {
            /** ANY /virtual_order; serverOnly; Java: ResponseEntity<byte[]> */
            create<T = Response>(args?: {
                body?: unknown;
                query?: JsonObject;
            }, options?: RequestOptions): Promise<T>;
            /** ANY /yourpay/webhook; serverOnly; Java: ResponseEntity<byte[]> */
            webhook<T = Response>(args?: {
                body?: unknown;
                query?: JsonObject;
            }, options?: RequestOptions): Promise<T>;
        };
        StorefrontV2Controller: {
            /** GET /page-v2; serverOnly; Java: ResponseEntity<String> */
            pagePageV2<T = Response>(args?: {}, options?: RequestOptions): Promise<T>;
            /** GET /page-v2/{*path}; serverOnly; Java: ResponseEntity<String> */
            pagePageV2Pathpath<T = Response>(args?: {}, options?: RequestOptions): Promise<T>;
        };
        StorefrontV2EditorController: {
            /** GET /storefront-v2/editor-bridge; serverOnly; Java: ResponseEntity<String> */
            bridge<T = Response>(args?: {}, options?: RequestOptions): Promise<T>;
            /** POST /page-v2; serverOnly; Java: ResponseEntity<String> */
            previewPageV2<T = Response>(args: {
                query: {
                    "previewTicket": string;
                };
            }, options?: RequestOptions): Promise<T>;
            /** POST /page-v2/{*path}; serverOnly; Java: ResponseEntity<String> */
            previewPageV2Pathpath<T = Response>(args: {
                query: {
                    "previewTicket": string;
                };
            }, options?: RequestOptions): Promise<T>;
        };
        StorefrontV2ManagementController: {
            /** GET /shop-page-config-v2/list; admin; Java: Result<?> */
            listShopPageConfigV2List<T = unknown>(args?: {
                query?: {
                    "decorationId"?: string;
                };
            }, options?: RequestOptions): Promise<T>;
            /** GET /shop-page-component/list; admin; Java: Result<?> */
            listShopPageComponentList<T = unknown>(args?: {
                query?: {
                    "decorationId"?: string;
                };
            }, options?: RequestOptions): Promise<T>;
            /** GET /shop-page-config-v2/get; admin; Java: Result<?> */
            getShopPageConfigV2Get<T = unknown>(args: {
                query: {
                    "id": string;
                    "decorationId"?: string;
                    "componentSource"?: string;
                };
            }, options?: RequestOptions): Promise<T>;
            /** GET /shop-page-component/get; admin; Java: Result<?> */
            getShopPageComponentGet<T = unknown>(args: {
                query: {
                    "id": string;
                    "decorationId"?: string;
                    "componentSource"?: string;
                };
            }, options?: RequestOptions): Promise<T>;
            /** POST /shop-page-config-v2/save; admin; Java: Result<?> */
            savePage<T = unknown>(args: {
                query?: {
                    "decorationId"?: string;
                };
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /shop-page-component/save; admin; Java: Result<?> */
            saveComponent<T = unknown>(args: {
                query?: {
                    "decorationId"?: string;
                };
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /shop-page-config-v2/publish-batch; admin; Java: Result<?> */
            publishBatch<T = unknown>(args: {
                query?: {
                    "decorationId"?: string;
                };
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /shop-page-config-v2/publish; admin; Java: Result<?> */
            pageActionShopPageConfigV2Publish<T = unknown>(args: {
                query?: {
                    "decorationId"?: string;
                };
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /shop-page-config-v2/rollback; admin; Java: Result<?> */
            pageActionShopPageConfigV2Rollback<T = unknown>(args: {
                query?: {
                    "decorationId"?: string;
                };
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /shop-page-config-v2/disable; admin; Java: Result<?> */
            pageActionShopPageConfigV2Disable<T = unknown>(args: {
                query?: {
                    "decorationId"?: string;
                };
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /shop-page-config-v2/delete; admin; Java: Result<?> */
            pageActionShopPageConfigV2Delete<T = unknown>(args: {
                query?: {
                    "decorationId"?: string;
                };
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /shop-page-component/publish; admin; Java: Result<?> */
            componentActionShopPageComponentPublish<T = unknown>(args: {
                query?: {
                    "decorationId"?: string;
                };
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /shop-page-component/disable; admin; Java: Result<?> */
            componentActionShopPageComponentDisable<T = unknown>(args: {
                query?: {
                    "decorationId"?: string;
                };
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /shop-page-component/delete; admin; Java: Result<?> */
            componentActionShopPageComponentDelete<T = unknown>(args: {
                query?: {
                    "decorationId"?: string;
                };
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /shop-page-config-v2/preview-token; admin; Java: ResponseEntity<Result<?>> */
            preview<T = unknown>(args: {
                query?: {
                    "decorationId"?: string;
                };
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
        };
        StorefrontV2WorkspaceController: {
            /** POST /storefront-v2/editor-entry; serverOnly; Java: ResponseEntity<?> */
            entry<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /storefront-v2/workspace/open; serverOnly; Java: ResponseEntity<Void> */
            open<T = Response>(args: {
                query: {
                    "exchangeTicket": string;
                };
            }, options?: RequestOptions): Promise<T>;
            /** GET /; serverOnly; Java: ResponseEntity<?> */
            frontendWorkspace<T = unknown>(args?: {
                query?: {
                    "token"?: string;
                    "decorationId"?: string;
                    "storeOrigin"?: string;
                    "publicPath"?: string;
                };
            }, options?: RequestOptions): Promise<T>;
            /** GET /storefront-v2/workspace; serverOnly; Java: ResponseEntity<?> */
            workspace<T = Response>(args?: {
                query?: {
                    "token"?: string;
                    "decorationId"?: string;
                    "storeOrigin"?: string;
                    "publicPath"?: string;
                };
            }, options?: RequestOptions): Promise<T>;
            /** GET /storefront-v2/workspace/resume; serverOnly; Java: ResponseEntity<String> */
            resume<T = Response>(args: {
                query: {
                    "storeOrigin": string;
                    "publicPath": string;
                    "decorationId"?: string;
                };
            }, options?: RequestOptions): Promise<T>;
            /** POST /storefront-v2/workspace/api; serverOnly; Java: ResponseEntity<?> */
            call<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /storefront-v2/workspace/media; serverOnly; Java: ResponseEntity<?> */
            upload<T = unknown>(args: {
                query: {
                    "file": string;
                };
            }, options?: RequestOptions): Promise<T>;
        };
        CountryController: {
            /** GET /country/list; storefront; Java: Result<List<CountryOption>> */
            list<T = unknown>(args?: {}, options?: RequestOptions): Promise<T>;
            /** GET /country/states; storefront; Java: Result<List<StateOption>> */
            states<T = unknown>(args: {
                query: {
                    "country": string;
                    "query"?: string;
                    "limit"?: number;
                };
            }, options?: RequestOptions): Promise<T>;
            /** GET /country/cities; storefront; Java: Result<List<CityOption>> */
            cities<T = unknown>(args: {
                query: {
                    "country": string;
                    "stateId"?: string;
                    "query": string;
                    "limit"?: number;
                };
            }, options?: RequestOptions): Promise<T>;
        };
        StorefrontV2ProductConfigController: {
            /** GET /storefront-v2/product-config; storefront; Java: Result<Object> */
            get<T = unknown>(args: {
                query: {
                    "decorationId"?: string;
                    "productId"?: string;
                    "routeName"?: string;
                    "configKey": string;
                    "schemaVersion": number;
                };
            }, options?: RequestOptions): Promise<T>;
        };
        ReviewV2Controller: {
            /** GET /review/v2/order; storefront; Java: Result<Map<String,Object>> */
            order<T = unknown>(args: {
                query: {
                    "orderId": string;
                };
            }, options?: RequestOptions): Promise<T>;
            /** GET /review/v2/orders; storefront; Java: Result<Map<String,Object>> */
            orders<T = unknown>(args: {
                query: {
                    "orderIds": string;
                };
            }, options?: RequestOptions): Promise<T>;
            /** POST /review/v2/submit; storefront; Java: Result<Map<String,Object>> */
            submit<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /review/v2/remove; storefront; Rust: {reviewId: string, deleted: true} */
            remove<T = unknown>(args: {
                body: unknown;
            }, options?: RequestOptions): Promise<T>;
            /** POST /review/v2/photos; storefront; Java: Result<Map<String,Object>> */
            photos<T = unknown>(args: {
                query: {
                    "orderId": string;
                };
            }, options?: RequestOptions): Promise<T>;
            /** GET /review/v2/page; storefront; Java: Result<Map<String,Object>> */
            page<T = unknown>(args: {
                query: {
                    "productId": string;
                    "page"?: number;
                    "size"?: number;
                    "rating"?: number;
                    "photosOnly"?: boolean;
                };
            }, options?: RequestOptions): Promise<T>;
            /** GET /review/v2/summary; storefront; Java: Result<Map<String,Object>> */
            summary<T = unknown>(args: {
                query: {
                    "productId": string;
                };
            }, options?: RequestOptions): Promise<T>;
        };
    }
    function createApiControllers(call: ApiCaller): ApiControllers;
}
declare namespace ShopccV2 {
    type PixelPlatform = 'FACEBOOK' | 'TIKTOK' | 'NEWSBREAK';
    interface PixelEvent {
        eventType: string;
        enabled: boolean;
        roas?: boolean;
    }
    interface PixelConfig {
        shopId: string;
        pixelCode: string;
        platform: PixelPlatform;
        pixelId: string;
        status: number;
        eventsConfig: PixelEvent[] | string | null;
    }
    export function normalizePixelCode(value: string | null): string | undefined;
    export function readPixelLanding(search: string, referrer: string): {
        code: string | undefined;
        source: string;
        platform: PixelPlatform | undefined;
        fbclid: string | undefined;
        ttclid: string | undefined;
        gclid: string | undefined;
        newsbreakCid: string | undefined;
    };
    export function pixelAttribution(data: JsonObject): JsonObject;
    export function createPixelRuntime(options: {
        shopId: string;
        code?: string;
        inviteCode?: string;
        disabled?: boolean;
        call: (query: {
            pixelCode?: string;
            inviteCode?: string;
            platform?: string;
        }) => Promise<unknown>;
        source: () => string;
        currency: () => Promise<Currency>;
        report: (error: unknown) => void;
        onResolved?: (pixelCode?: string) => void;
    }): {
        resolve: () => Promise<PixelConfig | undefined>;
        init: () => Promise<boolean>;
        track: (type: string, data?: JsonObject) => Promise<void>;
        identify: (info: {
            email?: string;
            phone?: string;
            externalId?: string;
        }) => Promise<void>;
        dispose(): void;
    };
    export {};
}
declare namespace ShopccV2 {
    type PluginCallback = (...args: any[]) => any;
    export interface PluginHost {
        start(): Promise<void>;
        dispose(): void;
        addAction(name: string, callback: PluginCallback, priority?: number): () => void;
        removeAction(name: string, callback?: PluginCallback): void;
        doAction(name: string, ...args: unknown[]): Promise<void>;
        addFilter(name: string, callback: PluginCallback, priority?: number): () => void;
        removeFilter(name: string, callback?: PluginCallback): void;
        applyFilter<T>(name: string, value: T, ...args: unknown[]): T;
        on(name: string, callback: PluginCallback): () => void;
        off(name: string, callback: PluginCallback): void;
        emit(name: string, value?: unknown): void;
    }
    export function createPluginHost(sdk: Sdk, options?: {
        nonce?: string;
        timeoutMs?: number;
        logicalPath?: string;
    }): PluginHost;
    export {};
}
/** 优惠展示的页面上下文；仅内存交换结账输入，价格与资格仍由原服务端计算。 */
declare namespace ShopccDiscountDisplay {
    type Data = Record<string, any>;
    export interface ActivitySource {
        update(input: Data | null): void;
        dispose(): void;
    }
    export interface PageActivities {
        activities: ShopccV2.DiscountActivity[];
        notice?: string;
        partial?: boolean;
    }
    export interface Api {
        discount: {
            pageActivities(body?: {
                collectionLimit?: number;
            }, request?: ShopccV2.RequestOptions): Promise<PageActivities>;
            onPageActivitiesChange(listener: () => void): () => void;
        };
        checkout: {
            createActivitySource(options?: {
                signal?: AbortSignal;
            }): ActivitySource;
        };
    }
    export function create(getSdk: () => any, win: Window): Api;
    export {};
}
declare namespace ShopccV2 {
    function mountExtensions(actions: HTMLElement, value: unknown): {
        setVisible(_visible: boolean): void;
        accepted: () => boolean;
    };
    interface CheckoutSessionOptions {
        signal: AbortSignal;
        recovery?: JsonObject | null;
        insuranceEnabled?: boolean;
        insuranceService?: (input: JsonObject) => Promise<unknown>;
        reviewServices?: {
            quote(body: JsonObject): Promise<unknown>;
            insurance(body: JsonObject): Promise<unknown>;
        };
    }
    function createCheckoutSession(sdk: any, { signal, insuranceEnabled, insuranceService, reviewServices, recovery }: CheckoutSessionOptions): {
        calculate: (input: any, selected: any) => Promise<any>;
        invalidate: () => void;
        captureLead: (input: any) => Promise<string | null>;
        submit: (input: any, selected: any) => Promise<{
            preview: boolean;
            result?: undefined;
            target?: undefined;
        } | {
            result: any;
            target: any;
            preview?: undefined;
        }>;
        refreshPending: () => Promise<void>;
        allowPaymentReplace: () => void;
        readonly pending: any;
        readonly current: any;
        readonly busy: boolean;
        readonly uncertain: boolean;
        dispose(): void;
    };
    function createAssistedSession(sdk: any, signal: AbortSignal, onStatus?: (value: AssistedCheckoutSnapshot) => void, previewApi?: any): {
        readonly current: any;
        readonly busy: boolean;
        readonly uncertain: boolean;
        invalidate: () => void;
        dispose(): void;
        calculate(input: any, selected: boolean): Promise<any>;
        submit(input: any, selected: boolean): Promise<{
            preview: boolean;
            assistedStatus?: undefined;
            result?: undefined;
            target?: undefined;
        } | {
            assistedStatus: boolean;
            preview?: undefined;
            result?: undefined;
            target?: undefined;
        } | {
            result: any;
            target: any;
            preview?: undefined;
            assistedStatus?: undefined;
        }>;
    };
}
declare namespace ShopccV2 {
    type PaymentState = 'success' | 'failure' | 'refunded' | 'cancelled' | 'incomplete' | 'pending';
    interface PaymentWatcherOptions {
        signal: AbortSignal;
        intervalMs?: number;
        maxWaitMs?: number;
        onBusy?: (busy: boolean) => void;
        onState: (state: PaymentState | 'timeout' | 'error', result?: Readonly<PaymentPageResult>) => void;
    }
    function paymentState(status: string): PaymentState;
    function watchPayment(read: (render: (result: Readonly<PaymentPageResult>) => void, request: RequestOptions) => Promise<unknown>, lifetime: AbortSignal, options: PaymentWatcherOptions): {
        ready: Promise<void>;
        dispose: () => void;
        refresh(): Promise<void> | undefined;
    };
}
declare namespace ShopccV2 {
    interface DiscountActivity extends JsonObject {
        discountId: string;
        title: string;
        method: 'AUTOMATIC' | 'CODE';
        type: string;
        code: string | null;
        valueType: string;
        value: number | null;
        currency: string | null;
    }
    interface ActivityRequirement {
        role: 'MINIMUM' | 'BUY_X' | 'GET_Y';
        type: 'AMOUNT' | 'QUANTITY';
        required: number;
        current: number;
        currency: string | null;
        missingAmount: number;
        missingQuantity: number;
    }
    interface EvaluatedDiscountActivity extends DiscountActivity {
        status: 'APPLIED' | 'PENDING' | 'UNAVAILABLE';
        reasonCode: string | null;
        message: string | null;
        discountAmount: number;
        valueCurrency: string | null;
        missingAmount: number;
        missingQuantity: number;
        requirements: ActivityRequirement[];
    }
    interface DiscountActivitiesInput extends JsonObject {
        currency: string;
        items?: {
            skuId: string;
            quantity: number;
        }[];
        bundles?: JsonObject[];
        discountCode?: string;
        discountCodes?: string[];
        contactEmail?: string;
        shippingCountry?: string;
        shippingMethodId?: string;
        insuranceFee?: number;
        recoveryOrderNo?: string;
        recoveryKey?: string;
    }
    interface DiscountActivitiesResult extends JsonObject {
        activities: EvaluatedDiscountActivity[];
        appliedActivities: EvaluatedDiscountActivity[];
        pendingActivities: EvaluatedDiscountActivity[];
        unavailableActivities: EvaluatedDiscountActivity[];
        applications: JsonObject[];
        rejectedCodes: JsonObject[];
        discountAmount: number;
        payAmount: number;
        currency: string;
    }
    type JsonObject = Record<string, unknown>;
    interface CountryOption {
        code: string;
        name: string;
    }
    interface StateOption {
        id: string;
        code: string;
        name: string;
        country: string;
        nativeName: string;
    }
    interface CityOption {
        id: string;
        name: string;
        country: string;
        stateId: string;
        stateName: string;
    }
    interface StateQuery {
        country: string;
        query?: string;
        limit?: number;
    }
    interface CityQuery {
        country: string;
        stateId?: string;
        query: string;
        limit?: number;
    }
    interface Endpoint {
        method: string;
        path: string;
        scope: string;
        auth: boolean;
        raw: boolean;
        query: string[];
        parameters: Array<{
            kind: string;
            name: string;
            type: string;
            required: boolean;
            default: string | null;
        }>;
        controller: string;
        wrapper: string;
        responseType: string;
        source: string;
        bodyKeys: string[];
    }
    interface RequestOptions {
        signal?: AbortSignal;
        timeoutMs?: number;
        method?: string;
        raw?: boolean;
        bodyFormat?: 'json' | 'raw';
        contentType?: string;
    }
    interface ApiArguments {
        path?: Record<string, string>;
        query?: JsonObject;
        body?: unknown;
        headers?: Record<string, string>;
    }
    interface TemporaryScope {
        mode: 'temporary';
        platformHost: string;
        shopId: string;
        decorationId?: string;
        storefrontVersion: 2;
    }
    interface ProductConfigIdentity {
        productId?: string;
        routeName?: string;
        configKey: string;
        schemaVersion: number;
    }
    interface ProductConfigRecord {
        schemaVersion: number;
        values: JsonObject;
        version: number;
    }
    interface AssistedCheckoutItem {
        productId: string;
        skuId: string;
        productRouteName: string | null;
        name: string;
        variant: string;
        quantity: number;
        price: number;
        amount: number;
    }
    interface AssistedCheckoutCustomer {
        name: string | null;
        email: string | null;
        phone: string | null;
    }
    interface AssistedCheckoutAddress {
        address1: string | null;
        address2: string | null;
        city: string | null;
        state: string | null;
        postalCode: string | null;
        country: string | null;
    }
    interface AssistedCheckoutSnapshot {
        shop: string;
        orderNo: string;
        expiresAt: number;
        phase: 'ready' | 'pending' | 'processing' | 'paid' | 'closed';
        currency: string;
        payAmount: number;
        subtotal: number;
        shippingFee: number;
        discount: number;
        tax: number;
        taxInclusive: boolean;
        shippingName: string | null;
        shippingMethod: {
            id: string;
            name: string;
            fee: number;
        } | null;
        customer: AssistedCheckoutCustomer | null;
        shippingAddress: AssistedCheckoutAddress | null;
        address: string[];
        items: AssistedCheckoutItem[];
        payments: Array<{
            id: string;
            name: string;
        }>;
        paymentUrl: string | null;
    }
    interface AssistedCheckoutDelivery {
        id: string;
        name: string;
        description: string | null;
        fee: number;
        payments: Array<{
            id: string;
            name: string;
        }>;
    }
    interface AssistedCheckoutQuote {
        quote: JsonObject;
        insurance: {
            status: 'ready' | 'disabled' | 'error';
            premium: number;
            currency: string;
            error: string;
        };
    }
    interface AssistedCheckoutSelection {
        shippingMethodId: string;
        insured: boolean;
        expectedPremium: number;
        expectedPayAmount: number;
    }
    interface SdkOptions {
        logicalPath?: string;
        decorationId?: string;
        productConfigSnapshot?: Array<ProductConfigRecord & ProductConfigIdentity>;
        shopId: string;
        adminToken?: string;
        storage?: Storage;
        skipAnalytics?: boolean;
        preview?: boolean;
        inviteParameter?: string;
        temporaryScope?: TemporaryScope;
        previewCart?: Array<{
            skuId: string;
            quantity: number;
            isGift?: boolean;
        }>;
        previewOrder?: {
            id: string;
            data: JsonObject;
        };
    }
    interface Instance {
        instanceId: string;
        functionKey: string;
        params: JsonObject;
        load?: 'eager' | 'visible';
    }
    interface PageData {
        logicalPath?: string;
        decorationId?: string;
        productConfigSnapshot?: Array<ProductConfigRecord & ProductConfigIdentity>;
        schemaVersion: number;
        shop: {
            id: string;
        };
        instances: Instance[];
        status?: number;
        skipAnalytics?: boolean;
        preview?: boolean;
        inviteParameter?: string;
        temporaryScope?: TemporaryScope;
        previewCart?: Array<{
            skuId: string;
            quantity: number;
            isGift?: boolean;
        }>;
        previewOrder?: {
            id: string;
            data: JsonObject;
        };
    }
    interface ComponentContext {
        root: HTMLElement;
        instanceId: string;
        params: Readonly<JsonObject>;
        sdk: Sdk;
        sdkVersion: '2.26.0';
        componentTools(): ComponentTools;
        signal: AbortSignal;
        onCleanup(callback: () => void): void;
    }
    type Initializer = (context: ComponentContext) => void | Promise<void>;
    type DomainMethod = (args?: JsonObject, options?: RequestOptions) => Promise<unknown>;
    interface Product {
        id: string;
        name: string;
        routeName: string;
        [key: string]: unknown;
    }
    /** 商品列表价格为店铺主币种最小单位；划线价只对应最低售价所取的同一规格。 */
    interface ProductListItem extends Product {
        minPrice?: number | null;
        minOriginalPrice: number | null;
    }
    interface ProductPage extends JsonObject {
        records: ProductListItem[];
        total: number;
    }
    interface CollectionDetail extends JsonObject {
        products: ProductPage;
    }
    interface BundleOption extends JsonObject {
        id: string;
        groupId: string;
        productId: string;
        skuId: string;
        extraPrice: number;
        active: boolean;
        available: boolean;
        stock?: number | null;
        price?: number | null;
        productName?: string | null;
        productRouteName?: string | null;
        skuName?: string | null;
        image?: string | null;
        productImage?: string | null;
        specs?: string | null;
    }
    interface BundleGroup extends JsonObject {
        id: string;
        name?: string;
        options: BundleOption[];
    }
    interface BundleGroupRule extends JsonObject {
        groupId: string;
        minQuantity: number;
        maxQuantity: number;
        allowRepeat: boolean;
        additional?: boolean;
        defaultSelections?: Record<string, number>;
    }
    interface BundleTier extends JsonObject {
        id: string;
        name?: string;
        basePrice: number;
        requiredQuantity: number;
        groupRules: BundleGroupRule[];
    }
    interface BundleDetail extends JsonObject {
        id: string;
        name: string;
        routeName: string;
        href: string;
        images: string[];
        description: string | null;
        currency: string | null;
        version: number | null;
        startsAt: string | null;
        endsAt: string | null;
        pricingMode: 'FIXED_TIER';
        couponStackingAllowed: boolean;
        groups: BundleGroup[];
        tiers: BundleTier[];
    }
    interface BundleComboMember extends JsonObject {
        bundleId: string;
        label: string;
        name: string;
        available: boolean;
        images: string[];
        routeName?: string;
        href?: string;
        currency?: string | null;
        version?: number | null;
        minPrice?: number | null;
    }
    interface BundleComboDetail extends JsonObject {
        id: string;
        name: string;
        routeName: string;
        href: string;
        kind: 'bundle-combo';
        images: string[];
        description: string | null;
        version: number | null;
        available: boolean;
        members: BundleComboMember[];
    }
    interface Currency {
        code: string;
        symbol?: string;
        [key: string]: unknown;
    }
    type NavigationValue = string | number | boolean | null;
    type NavigationQuery = Record<string, NavigationValue | NavigationValue[] | undefined> | URLSearchParams;
    interface NavigationOptions {
        preserveQuery?: boolean | readonly string[];
        replace?: boolean;
    }
    type ExitIntentKind = 'checkout.exit_intent' | 'store.exit_intent';
    interface ExitIntentRequest {
        reason: 'return-to-cart' | 'continue-shopping' | 'close-store';
        href?: string;
        checkout?: boolean;
        paymentActive?: boolean;
    }
    type ExitIntentHandler = (intent: Readonly<Pick<ExitIntentRequest, 'reason' | 'href'>>, signal: AbortSignal) => 'stay' | 'leave' | Promise<'stay' | 'leave'>;
    interface AppLink {
        url: string;
        fallbackUrl: string;
    }
    interface PaymentPageResult {
        orderNo: string;
        status: string;
        currency?: string;
        payAmount?: number;
        checkoutRetryable?: boolean;
        msg?: string;
    }
    type PaymentResultNotice = Readonly<Omit<PaymentPageResult, 'msg'>>;
    type PaymentResultHandler = (result: PaymentResultNotice) => void | Promise<void>;
    interface PaymentResultSubscription {
        consumerId?: string;
        signal?: AbortSignal;
    }
    class ShopccApiError extends Error {
        status: number;
        code: number | string;
        endpoint: string;
        requestId: string | null;
        constructor(message: string, status: number, code: number | string, endpoint: string, requestId?: string | null);
    }
    function createSdk(options: SdkOptions): {
        plugins: PluginHost;
        controllers: ApiControllers;
        api: {
            call: <T = unknown>(operation: string, args?: ApiArguments, request?: RequestOptions) => Promise<T>;
            cached: <T = unknown>(operation: string, args?: ApiArguments) => Promise<T>;
            describe: (operation: string) => {
                query: string[];
                bodyKeys: string[];
                parameters: {
                    kind: string;
                    name: string;
                    type: string;
                    required: boolean;
                    default: string | null;
                }[];
                method: string;
                path: string;
                scope: string;
                auth: boolean;
                raw: boolean;
                controller: string;
                wrapper: string;
                responseType: string;
                source: string;
            } | undefined;
            list: () => string[];
        };
        country: {
            list: (request?: RequestOptions) => Promise<CountryOption[]>;
            states: (query: StateQuery, request?: RequestOptions) => Promise<StateOption[]>;
            cities: (query: CityQuery, request?: RequestOptions) => Promise<CityOption[]>;
        };
        product: {
            componentConfig: {
                get: (args: ProductConfigIdentity, request?: RequestOptions) => Promise<ProductConfigRecord | null>;
                save: (args: ProductConfigIdentity & {
                    values: JsonObject;
                    expectedVersion: number;
                }, request?: RequestOptions) => Promise<ProductConfigRecord>;
                remove: (args: ProductConfigIdentity & {
                    expectedVersion: number;
                }, request?: RequestOptions) => Promise<null>;
                resolve(args: ProductConfigIdentity & {
                    mode?: "uniform" | "per-product";
                    defaults?: JsonObject;
                }, request?: RequestOptions): Promise<{
                    values: JsonObject;
                    source: string;
                    status: string;
                    recordVersion?: undefined;
                } | {
                    values: {
                        [x: string]: unknown;
                    };
                    source: string;
                    status: string;
                    recordVersion: number;
                }>;
            };
            page: <T = ProductPage>(body?: JsonObject, request?: RequestOptions) => Promise<T>;
            detail(query: {
                routeName: string;
            }, request?: RequestOptions): Promise<Product>;
        };
        wishlist: {
            has: (productId: string) => boolean;
            toggle(productId: string): boolean;
        };
        auth: {
            sendCode: (body: JsonObject, request?: RequestOptions) => Promise<unknown>;
            verifyCode: (body: JsonObject, request?: RequestOptions) => Promise<{
                token: string;
                customerId: string;
            }>;
            register: (body: JsonObject, request?: RequestOptions) => Promise<{
                token: string;
                customerId: string;
            }>;
            me: (request?: RequestOptions) => Promise<unknown>;
            isLoggedIn: () => boolean;
            logout(): Promise<void> | undefined;
        };
        cart: {
            preview: boolean;
            open(): void;
            selection: {
                isSelected: (skuId: string) => boolean;
                set: (skuId: string, selected: boolean) => void;
                setAll: (skuIds: string[], selected: boolean) => void;
            };
            snapshot(request?: RequestOptions): Promise<{
                items: Record<string, any>[];
                currency: Currency;
                subtotalCents: number;
            }>;
            get(request?: RequestOptions): Promise<{
                [key: string]: unknown;
                skuId: string;
                quantity: number;
                isGift?: boolean;
            }[]>;
            add(input: string | {
                items?: Array<{
                    skuId: string;
                    quantity: number;
                }>;
                giftItems?: Array<{
                    skuId: string;
                    quantity: number;
                }>;
            }, quantity?: number): Promise<unknown>;
            update(skuId: string, quantity: number): Promise<unknown>;
            remove: (skuId: string) => Promise<unknown>;
            clear(): Promise<void>;
            merge(): Promise<void>;
        };
        cartApi: Record<string, DomainMethod>;
        currency: {
            convertMinorUnits(base: number, selected: Currency): number;
            list(request?: RequestOptions): Promise<{
                currencies: Currency[];
                defaultCurrencyCode: string;
            }>;
            getDefault(): Promise<Currency>;
            getCurrent(): Promise<Currency>;
            setSelected(code: string): Promise<Currency>;
            bindPrice(element: HTMLElement, baseCents: number, options?: {
                locale?: string;
                signal?: AbortSignal;
            }): Promise<{
                update(amount: number): void;
                dispose: () => void;
            }>;
            formatMoney(amount: number, selected: Currency, locale?: string): string;
        };
        navigation: {
            segment(prefix: string, id?: boolean): string;
            query(): URLSearchParams;
            loginPath(): string;
            buildUrl(route: string, query?: NavigationQuery, options?: NavigationOptions): string;
            buildLink(route: string, query?: NavigationQuery, options?: NavigationOptions): string;
            navigate(route: string, query?: NavigationQuery, options?: NavigationOptions): void;
            onExitIntent(kind: ExitIntentKind, run: ExitIntentHandler, signal?: AbortSignal): () => void;
            requestExit(request: ExitIntentRequest, signal?: AbortSignal): Promise<boolean>;
            appLink(link: AppLink): Readonly<AppLink>;
            openApp(link: AppLink, event: Event): boolean;
            replaceQuery(query: NavigationQuery): void;
            updateQuery(query: NavigationQuery): void;
            bindLink(anchor: HTMLAnchorElement, route: string, query?: NavigationQuery, options?: NavigationOptions, signal?: AbortSignal): () => void;
        };
        paymentResult: {
            state: typeof paymentState;
            inspect(request?: RequestOptions): Promise<Readonly<{
                orderNo: string;
                status: string;
                state: PaymentState;
            }>>;
            watch(options: PaymentWatcherOptions): ReturnType<typeof watchPayment>;
            onPaymentSuccess(handler: PaymentResultHandler, options?: PaymentResultSubscription): () => void;
            onPaymentFailure(handler: PaymentResultHandler, options?: PaymentResultSubscription): () => void;
            read(render: (result: Readonly<PaymentPageResult>) => void, request?: RequestOptions): Promise<Readonly<PaymentPageResult> | undefined>;
        };
        preferences: {
            get(key: string): string | null;
            set(key: string, value: string | null): void;
            onChange(key: string, listener: (value: string | null) => void): () => void;
        };
        checkout: {
            createActivitySource(options?: {
                signal?: AbortSignal;
            }): ShopccDiscountDisplay.ActivitySource;
            assisted: {
                enabled: () => boolean;
                get: () => Promise<AssistedCheckoutSnapshot | null>;
                refresh: () => Promise<AssistedCheckoutSnapshot | null>;
                deliveryOptions(): Promise<AssistedCheckoutDelivery[]>;
                quote(shippingMethodId: string, insured: boolean): Promise<AssistedCheckoutQuote>;
                submit(paymentId: string, selection?: AssistedCheckoutSelection): Promise<AssistedCheckoutSnapshot>;
            };
            snapshot(request?: RequestOptions): Promise<{
                items: Record<string, any>[];
                currency: Currency;
                subtotalCents: number;
            }>;
            recoveryOrder(orderNo: string, key: string, signal: AbortSignal): Promise<{
                key: string;
            }>;
            resumePayment(orderNo: string, key: string, signal: AbortSignal): Promise<void>;
            recoveryCart(data: Record<string, any>, snapshot: Record<string, any>, signal: AbortSignal): Promise<Record<string, any>>;
            mountExtensions: typeof mountExtensions;
            createSession(options: CheckoutSessionOptions): ReturnType<typeof createCheckoutSession>;
            createAssistedSession(signal: AbortSignal, onStatus?: (value: AssistedCheckoutSnapshot) => void, previewApi?: unknown): ReturnType<typeof createAssistedSession>;
            getPending(orderNo?: string): {
                orderNo: string;
            } | null;
            setPending(orderNo: string): void;
            clearPending(orderNo: string): void;
            refreshPending(orderNo: string, request?: RequestOptions): Promise<JsonObject | null>;
            isTerminal(status: string): boolean;
            paymentTarget(result: JsonObject): {
                type: "iframe" | "redirect" | "result";
                url: string;
            };
            redirect(result: JsonObject): void;
            shippingAvailable(method: JsonObject, country: string): boolean;
            quote(body: JsonObject, request?: RequestOptions): Promise<Record<string, any>>;
        };
        events: {
            on(name: string, listener: (value: unknown) => void): () => void;
            emit(name: string, value?: unknown): void;
        };
        runtime: {
            signal: AbortSignal;
            accountPreview: boolean;
            newsletterPreview: boolean;
            preview: boolean;
            readOnly: boolean;
            shopId: string;
            temporaryScope: Readonly<{
                mode: "temporary";
                platformHost: string;
                shopId: string;
                decorationId?: string;
                storefrontVersion: 2;
            }> | undefined;
        };
        shop: {
            info(request?: RequestOptions): Promise<{
                name: string;
                favicon: {
                    url: string;
                } | null;
            }>;
        };
        collection: {
            detail: (query?: JsonObject, request?: RequestOptions) => Promise<CollectionDetail>;
        };
        bundle: {
            detail: ({ routeName }: {
                routeName: string;
            }, request?: RequestOptions) => Promise<BundleDetail>;
            comboDetail: ({ routeName }: {
                routeName: string;
            }, request?: RequestOptions) => Promise<BundleComboDetail>;
        };
        tag: Record<string, DomainMethod>;
        review: {
            v2: Record<string, DomainMethod> & {
                remove: ({ reviewId }: {
                    reviewId: string;
                }, request?: RequestOptions) => Promise<{
                    reviewId: string;
                    deleted: true;
                }>;
            };
            mountOrder: (context: ComponentContext, order: JsonObject) => Promise<void>;
            uploadPhoto: (file: File, orderId: string, request?: RequestOptions) => Promise<{
                id: string;
                url: string;
            }>;
        };
        customer: Record<string, DomainMethod>;
        order: {
            createLead: (body: JsonObject, request?: RequestOptions) => Promise<unknown>;
            createV2: (body: JsonObject, request?: RequestOptions) => Promise<unknown>;
        };
        article: Record<string, DomainMethod>;
        blog: Record<string, DomainMethod>;
        shipping: Record<string, DomainMethod>;
        payment: Record<string, DomainMethod>;
        discount: {
            apply: DomainMethod;
            activity: (body: {
                discountId: string;
            }, request?: RequestOptions) => Promise<DiscountActivity>;
            productActivities: (body: {
                productId: string;
                skuId?: string;
            }, request?: RequestOptions) => Promise<DiscountActivity[]>;
            checkoutActivities: (body: DiscountActivitiesInput, request?: RequestOptions) => Promise<DiscountActivitiesResult>;
            pageActivities(body?: {
                collectionLimit?: number;
            }, request?: ShopccV2.RequestOptions): Promise<ShopccDiscountDisplay.PageActivities>;
            onPageActivitiesChange(listener: () => void): () => void;
        };
        recovery: Record<string, DomainMethod>;
        newsletter: Record<string, DomainMethod>;
        guestMessage: Record<string, DomainMethod>;
        tracking: {
            track(eventType: string, eventData?: JsonObject): Promise<void>;
            getIdentity: () => {
                visitorId: string;
                sessionId: string;
                lastActiveAt: number;
                attribution: JsonObject;
                startEventId: string;
                startPending: boolean;
            };
        };
        pixel: {
            init: () => Promise<boolean>;
            track: (type: string, data?: JsonObject) => Promise<void>;
            identify: (info: {
                email?: string;
                phone?: string;
                externalId?: string;
            }) => Promise<void>;
            dispose(): void;
        };
        plugin: {
            enabled: (request?: RequestOptions) => Promise<unknown>;
        };
        navigationData: Record<string, DomainMethod>;
        insurance: Record<string, DomainMethod>;
        admin: {
            domain: Record<string, DomainMethod>;
            media: Record<string, DomainMethod>;
        } | undefined;
        dispose(): void;
    };
    type Sdk = ReturnType<typeof createSdk>;
    function register(key: string, initialize: Initializer): void;
    function startPage(page: PageData, initializers?: Record<string, Initializer>): {
        sdk: {
            plugins: PluginHost;
            controllers: ApiControllers;
            api: {
                call: <T = unknown>(operation: string, args?: ApiArguments, request?: RequestOptions) => Promise<T>;
                cached: <T = unknown>(operation: string, args?: ApiArguments) => Promise<T>;
                describe: (operation: string) => {
                    query: string[];
                    bodyKeys: string[];
                    parameters: {
                        kind: string;
                        name: string;
                        type: string;
                        required: boolean;
                        default: string | null;
                    }[];
                    method: string;
                    path: string;
                    scope: string;
                    auth: boolean;
                    raw: boolean;
                    controller: string;
                    wrapper: string;
                    responseType: string;
                    source: string;
                } | undefined;
                list: () => string[];
            };
            country: {
                list: (request?: RequestOptions) => Promise<CountryOption[]>;
                states: (query: StateQuery, request?: RequestOptions) => Promise<StateOption[]>;
                cities: (query: CityQuery, request?: RequestOptions) => Promise<CityOption[]>;
            };
            product: {
                componentConfig: {
                    get: (args: ProductConfigIdentity, request?: RequestOptions) => Promise<ProductConfigRecord | null>;
                    save: (args: ProductConfigIdentity & {
                        values: JsonObject;
                        expectedVersion: number;
                    }, request?: RequestOptions) => Promise<ProductConfigRecord>;
                    remove: (args: ProductConfigIdentity & {
                        expectedVersion: number;
                    }, request?: RequestOptions) => Promise<null>;
                    resolve(args: ProductConfigIdentity & {
                        mode?: "uniform" | "per-product";
                        defaults?: JsonObject;
                    }, request?: RequestOptions): Promise<{
                        values: JsonObject;
                        source: string;
                        status: string;
                        recordVersion?: undefined;
                    } | {
                        values: {
                            [x: string]: unknown;
                        };
                        source: string;
                        status: string;
                        recordVersion: number;
                    }>;
                };
                page: <T = ProductPage>(body?: JsonObject, request?: RequestOptions) => Promise<T>;
                detail(query: {
                    routeName: string;
                }, request?: RequestOptions): Promise<Product>;
            };
            wishlist: {
                has: (productId: string) => boolean;
                toggle(productId: string): boolean;
            };
            auth: {
                sendCode: (body: JsonObject, request?: RequestOptions) => Promise<unknown>;
                verifyCode: (body: JsonObject, request?: RequestOptions) => Promise<{
                    token: string;
                    customerId: string;
                }>;
                register: (body: JsonObject, request?: RequestOptions) => Promise<{
                    token: string;
                    customerId: string;
                }>;
                me: (request?: RequestOptions) => Promise<unknown>;
                isLoggedIn: () => boolean;
                logout(): Promise<void> | undefined;
            };
            cart: {
                preview: boolean;
                open(): void;
                selection: {
                    isSelected: (skuId: string) => boolean;
                    set: (skuId: string, selected: boolean) => void;
                    setAll: (skuIds: string[], selected: boolean) => void;
                };
                snapshot(request?: RequestOptions): Promise<{
                    items: Record<string, any>[];
                    currency: Currency;
                    subtotalCents: number;
                }>;
                get(request?: RequestOptions): Promise<{
                    [key: string]: unknown;
                    skuId: string;
                    quantity: number;
                    isGift?: boolean;
                }[]>;
                add(input: string | {
                    items?: Array<{
                        skuId: string;
                        quantity: number;
                    }>;
                    giftItems?: Array<{
                        skuId: string;
                        quantity: number;
                    }>;
                }, quantity?: number): Promise<unknown>;
                update(skuId: string, quantity: number): Promise<unknown>;
                remove: (skuId: string) => Promise<unknown>;
                clear(): Promise<void>;
                merge(): Promise<void>;
            };
            cartApi: Record<string, DomainMethod>;
            currency: {
                convertMinorUnits(base: number, selected: Currency): number;
                list(request?: RequestOptions): Promise<{
                    currencies: Currency[];
                    defaultCurrencyCode: string;
                }>;
                getDefault(): Promise<Currency>;
                getCurrent(): Promise<Currency>;
                setSelected(code: string): Promise<Currency>;
                bindPrice(element: HTMLElement, baseCents: number, options?: {
                    locale?: string;
                    signal?: AbortSignal;
                }): Promise<{
                    update(amount: number): void;
                    dispose: () => void;
                }>;
                formatMoney(amount: number, selected: Currency, locale?: string): string;
            };
            navigation: {
                segment(prefix: string, id?: boolean): string;
                query(): URLSearchParams;
                loginPath(): string;
                buildUrl(route: string, query?: NavigationQuery, options?: NavigationOptions): string;
                buildLink(route: string, query?: NavigationQuery, options?: NavigationOptions): string;
                navigate(route: string, query?: NavigationQuery, options?: NavigationOptions): void;
                onExitIntent(kind: ExitIntentKind, run: ExitIntentHandler, signal?: AbortSignal): () => void;
                requestExit(request: ExitIntentRequest, signal?: AbortSignal): Promise<boolean>;
                appLink(link: AppLink): Readonly<AppLink>;
                openApp(link: AppLink, event: Event): boolean;
                replaceQuery(query: NavigationQuery): void;
                updateQuery(query: NavigationQuery): void;
                bindLink(anchor: HTMLAnchorElement, route: string, query?: NavigationQuery, options?: NavigationOptions, signal?: AbortSignal): () => void;
            };
            paymentResult: {
                state: typeof paymentState;
                inspect(request?: RequestOptions): Promise<Readonly<{
                    orderNo: string;
                    status: string;
                    state: PaymentState;
                }>>;
                watch(options: PaymentWatcherOptions): ReturnType<typeof watchPayment>;
                onPaymentSuccess(handler: PaymentResultHandler, options?: PaymentResultSubscription): () => void;
                onPaymentFailure(handler: PaymentResultHandler, options?: PaymentResultSubscription): () => void;
                read(render: (result: Readonly<PaymentPageResult>) => void, request?: RequestOptions): Promise<Readonly<PaymentPageResult> | undefined>;
            };
            preferences: {
                get(key: string): string | null;
                set(key: string, value: string | null): void;
                onChange(key: string, listener: (value: string | null) => void): () => void;
            };
            checkout: {
                createActivitySource(options?: {
                    signal?: AbortSignal;
                }): ShopccDiscountDisplay.ActivitySource;
                assisted: {
                    enabled: () => boolean;
                    get: () => Promise<AssistedCheckoutSnapshot | null>;
                    refresh: () => Promise<AssistedCheckoutSnapshot | null>;
                    deliveryOptions(): Promise<AssistedCheckoutDelivery[]>;
                    quote(shippingMethodId: string, insured: boolean): Promise<AssistedCheckoutQuote>;
                    submit(paymentId: string, selection?: AssistedCheckoutSelection): Promise<AssistedCheckoutSnapshot>;
                };
                snapshot(request?: RequestOptions): Promise<{
                    items: Record<string, any>[];
                    currency: Currency;
                    subtotalCents: number;
                }>;
                recoveryOrder(orderNo: string, key: string, signal: AbortSignal): Promise<{
                    key: string;
                }>;
                resumePayment(orderNo: string, key: string, signal: AbortSignal): Promise<void>;
                recoveryCart(data: Record<string, any>, snapshot: Record<string, any>, signal: AbortSignal): Promise<Record<string, any>>;
                mountExtensions: typeof mountExtensions;
                createSession(options: CheckoutSessionOptions): ReturnType<typeof createCheckoutSession>;
                createAssistedSession(signal: AbortSignal, onStatus?: (value: AssistedCheckoutSnapshot) => void, previewApi?: unknown): ReturnType<typeof createAssistedSession>;
                getPending(orderNo?: string): {
                    orderNo: string;
                } | null;
                setPending(orderNo: string): void;
                clearPending(orderNo: string): void;
                refreshPending(orderNo: string, request?: RequestOptions): Promise<JsonObject | null>;
                isTerminal(status: string): boolean;
                paymentTarget(result: JsonObject): {
                    type: "iframe" | "redirect" | "result";
                    url: string;
                };
                redirect(result: JsonObject): void;
                shippingAvailable(method: JsonObject, country: string): boolean;
                quote(body: JsonObject, request?: RequestOptions): Promise<Record<string, any>>;
            };
            events: {
                on(name: string, listener: (value: unknown) => void): () => void;
                emit(name: string, value?: unknown): void;
            };
            runtime: {
                signal: AbortSignal;
                accountPreview: boolean;
                newsletterPreview: boolean;
                preview: boolean;
                readOnly: boolean;
                shopId: string;
                temporaryScope: Readonly<{
                    mode: "temporary";
                    platformHost: string;
                    shopId: string;
                    decorationId?: string;
                    storefrontVersion: 2;
                }> | undefined;
            };
            shop: {
                info(request?: RequestOptions): Promise<{
                    name: string;
                    favicon: {
                        url: string;
                    } | null;
                }>;
            };
            collection: {
                detail: (query?: JsonObject, request?: RequestOptions) => Promise<CollectionDetail>;
            };
            bundle: {
                detail: ({ routeName }: {
                    routeName: string;
                }, request?: RequestOptions) => Promise<BundleDetail>;
                comboDetail: ({ routeName }: {
                    routeName: string;
                }, request?: RequestOptions) => Promise<BundleComboDetail>;
            };
            tag: Record<string, DomainMethod>;
            review: {
                v2: Record<string, DomainMethod> & {
                    remove: ({ reviewId }: {
                        reviewId: string;
                    }, request?: RequestOptions) => Promise<{
                        reviewId: string;
                        deleted: true;
                    }>;
                };
                mountOrder: (context: ComponentContext, order: JsonObject) => Promise<void>;
                uploadPhoto: (file: File, orderId: string, request?: RequestOptions) => Promise<{
                    id: string;
                    url: string;
                }>;
            };
            customer: Record<string, DomainMethod>;
            order: {
                createLead: (body: JsonObject, request?: RequestOptions) => Promise<unknown>;
                createV2: (body: JsonObject, request?: RequestOptions) => Promise<unknown>;
            };
            article: Record<string, DomainMethod>;
            blog: Record<string, DomainMethod>;
            shipping: Record<string, DomainMethod>;
            payment: Record<string, DomainMethod>;
            discount: {
                apply: DomainMethod;
                activity: (body: {
                    discountId: string;
                }, request?: RequestOptions) => Promise<DiscountActivity>;
                productActivities: (body: {
                    productId: string;
                    skuId?: string;
                }, request?: RequestOptions) => Promise<DiscountActivity[]>;
                checkoutActivities: (body: DiscountActivitiesInput, request?: RequestOptions) => Promise<DiscountActivitiesResult>;
                pageActivities(body?: {
                    collectionLimit?: number;
                }, request?: ShopccV2.RequestOptions): Promise<ShopccDiscountDisplay.PageActivities>;
                onPageActivitiesChange(listener: () => void): () => void;
            };
            recovery: Record<string, DomainMethod>;
            newsletter: Record<string, DomainMethod>;
            guestMessage: Record<string, DomainMethod>;
            tracking: {
                track(eventType: string, eventData?: JsonObject): Promise<void>;
                getIdentity: () => {
                    visitorId: string;
                    sessionId: string;
                    lastActiveAt: number;
                    attribution: JsonObject;
                    startEventId: string;
                    startPending: boolean;
                };
            };
            pixel: {
                init: () => Promise<boolean>;
                track: (type: string, data?: JsonObject) => Promise<void>;
                identify: (info: {
                    email?: string;
                    phone?: string;
                    externalId?: string;
                }) => Promise<void>;
                dispose(): void;
            };
            plugin: {
                enabled: (request?: RequestOptions) => Promise<unknown>;
            };
            navigationData: Record<string, DomainMethod>;
            insurance: Record<string, DomainMethod>;
            admin: {
                domain: Record<string, DomainMethod>;
                media: Record<string, DomainMethod>;
            } | undefined;
            dispose(): void;
        };
        dispose: () => void;
    };
}
interface Window {
    ShopCC: typeof ShopccV2;
}
declare namespace ShopccV2 {
    type NativeData = Record<string, any>;
    function componentTools(context: ComponentContext): {
        root: HTMLElement;
        box: HTMLDivElement;
        sdk: {
            plugins: PluginHost;
            controllers: ApiControllers;
            api: {
                call: <T = unknown>(operation: string, args?: ApiArguments, request?: RequestOptions) => Promise<T>;
                cached: <T = unknown>(operation: string, args?: ApiArguments) => Promise<T>;
                describe: (operation: string) => {
                    query: string[];
                    bodyKeys: string[];
                    parameters: {
                        kind: string;
                        name: string;
                        type: string;
                        required: boolean;
                        default: string | null;
                    }[];
                    method: string;
                    path: string;
                    scope: string;
                    auth: boolean;
                    raw: boolean;
                    controller: string;
                    wrapper: string;
                    responseType: string;
                    source: string;
                } | undefined;
                list: () => string[];
            };
            country: {
                list: (request?: RequestOptions) => Promise<CountryOption[]>;
                states: (query: StateQuery, request?: RequestOptions) => Promise<StateOption[]>;
                cities: (query: CityQuery, request?: RequestOptions) => Promise<CityOption[]>;
            };
            product: {
                componentConfig: {
                    get: (args: ProductConfigIdentity, request?: RequestOptions) => Promise<ProductConfigRecord | null>;
                    save: (args: ProductConfigIdentity & {
                        values: JsonObject;
                        expectedVersion: number;
                    }, request?: RequestOptions) => Promise<ProductConfigRecord>;
                    remove: (args: ProductConfigIdentity & {
                        expectedVersion: number;
                    }, request?: RequestOptions) => Promise<null>;
                    resolve(args: ProductConfigIdentity & {
                        mode?: "uniform" | "per-product";
                        defaults?: JsonObject;
                    }, request?: RequestOptions): Promise<{
                        values: JsonObject;
                        source: string;
                        status: string;
                        recordVersion?: undefined;
                    } | {
                        values: {
                            [x: string]: unknown;
                        };
                        source: string;
                        status: string;
                        recordVersion: number;
                    }>;
                };
                page: <T = ProductPage>(body?: JsonObject, request?: RequestOptions) => Promise<T>;
                detail(query: {
                    routeName: string;
                }, request?: RequestOptions): Promise<Product>;
            };
            wishlist: {
                has: (productId: string) => boolean;
                toggle(productId: string): boolean;
            };
            auth: {
                sendCode: (body: JsonObject, request?: RequestOptions) => Promise<unknown>;
                verifyCode: (body: JsonObject, request?: RequestOptions) => Promise<{
                    token: string;
                    customerId: string;
                }>;
                register: (body: JsonObject, request?: RequestOptions) => Promise<{
                    token: string;
                    customerId: string;
                }>;
                me: (request?: RequestOptions) => Promise<unknown>;
                isLoggedIn: () => boolean;
                logout(): Promise<void> | undefined;
            };
            cart: {
                preview: boolean;
                open(): void;
                selection: {
                    isSelected: (skuId: string) => boolean;
                    set: (skuId: string, selected: boolean) => void;
                    setAll: (skuIds: string[], selected: boolean) => void;
                };
                snapshot(request?: RequestOptions): Promise<{
                    items: Record<string, any>[];
                    currency: Currency;
                    subtotalCents: number;
                }>;
                get(request?: RequestOptions): Promise<{
                    [key: string]: unknown;
                    skuId: string;
                    quantity: number;
                    isGift?: boolean;
                }[]>;
                add(input: string | {
                    items?: Array<{
                        skuId: string;
                        quantity: number;
                    }>;
                    giftItems?: Array<{
                        skuId: string;
                        quantity: number;
                    }>;
                }, quantity?: number): Promise<unknown>;
                update(skuId: string, quantity: number): Promise<unknown>;
                remove: (skuId: string) => Promise<unknown>;
                clear(): Promise<void>;
                merge(): Promise<void>;
            };
            cartApi: Record<string, DomainMethod>;
            currency: {
                convertMinorUnits(base: number, selected: Currency): number;
                list(request?: RequestOptions): Promise<{
                    currencies: Currency[];
                    defaultCurrencyCode: string;
                }>;
                getDefault(): Promise<Currency>;
                getCurrent(): Promise<Currency>;
                setSelected(code: string): Promise<Currency>;
                bindPrice(element: HTMLElement, baseCents: number, options?: {
                    locale?: string;
                    signal?: AbortSignal;
                }): Promise<{
                    update(amount: number): void;
                    dispose: () => void;
                }>;
                formatMoney(amount: number, selected: Currency, locale?: string): string;
            };
            navigation: {
                segment(prefix: string, id?: boolean): string;
                query(): URLSearchParams;
                loginPath(): string;
                buildUrl(route: string, query?: NavigationQuery, options?: NavigationOptions): string;
                buildLink(route: string, query?: NavigationQuery, options?: NavigationOptions): string;
                navigate(route: string, query?: NavigationQuery, options?: NavigationOptions): void;
                onExitIntent(kind: ExitIntentKind, run: ExitIntentHandler, signal?: AbortSignal): () => void;
                requestExit(request: ExitIntentRequest, signal?: AbortSignal): Promise<boolean>;
                appLink(link: AppLink): Readonly<AppLink>;
                openApp(link: AppLink, event: Event): boolean;
                replaceQuery(query: NavigationQuery): void;
                updateQuery(query: NavigationQuery): void;
                bindLink(anchor: HTMLAnchorElement, route: string, query?: NavigationQuery, options?: NavigationOptions, signal?: AbortSignal): () => void;
            };
            paymentResult: {
                state: typeof paymentState;
                inspect(request?: RequestOptions): Promise<Readonly<{
                    orderNo: string;
                    status: string;
                    state: PaymentState;
                }>>;
                watch(options: PaymentWatcherOptions): ReturnType<typeof watchPayment>;
                onPaymentSuccess(handler: PaymentResultHandler, options?: PaymentResultSubscription): () => void;
                onPaymentFailure(handler: PaymentResultHandler, options?: PaymentResultSubscription): () => void;
                read(render: (result: Readonly<PaymentPageResult>) => void, request?: RequestOptions): Promise<Readonly<PaymentPageResult> | undefined>;
            };
            preferences: {
                get(key: string): string | null;
                set(key: string, value: string | null): void;
                onChange(key: string, listener: (value: string | null) => void): () => void;
            };
            checkout: {
                createActivitySource(options?: {
                    signal?: AbortSignal;
                }): ShopccDiscountDisplay.ActivitySource;
                assisted: {
                    enabled: () => boolean;
                    get: () => Promise<AssistedCheckoutSnapshot | null>;
                    refresh: () => Promise<AssistedCheckoutSnapshot | null>;
                    deliveryOptions(): Promise<AssistedCheckoutDelivery[]>;
                    quote(shippingMethodId: string, insured: boolean): Promise<AssistedCheckoutQuote>;
                    submit(paymentId: string, selection?: AssistedCheckoutSelection): Promise<AssistedCheckoutSnapshot>;
                };
                snapshot(request?: RequestOptions): Promise<{
                    items: Record<string, any>[];
                    currency: Currency;
                    subtotalCents: number;
                }>;
                recoveryOrder(orderNo: string, key: string, signal: AbortSignal): Promise<{
                    key: string;
                }>;
                resumePayment(orderNo: string, key: string, signal: AbortSignal): Promise<void>;
                recoveryCart(data: Record<string, any>, snapshot: Record<string, any>, signal: AbortSignal): Promise<Record<string, any>>;
                mountExtensions: typeof mountExtensions;
                createSession(options: CheckoutSessionOptions): ReturnType<typeof createCheckoutSession>;
                createAssistedSession(signal: AbortSignal, onStatus?: (value: AssistedCheckoutSnapshot) => void, previewApi?: unknown): ReturnType<typeof createAssistedSession>;
                getPending(orderNo?: string): {
                    orderNo: string;
                } | null;
                setPending(orderNo: string): void;
                clearPending(orderNo: string): void;
                refreshPending(orderNo: string, request?: RequestOptions): Promise<JsonObject | null>;
                isTerminal(status: string): boolean;
                paymentTarget(result: JsonObject): {
                    type: "iframe" | "redirect" | "result";
                    url: string;
                };
                redirect(result: JsonObject): void;
                shippingAvailable(method: JsonObject, country: string): boolean;
                quote(body: JsonObject, request?: RequestOptions): Promise<Record<string, any>>;
            };
            events: {
                on(name: string, listener: (value: unknown) => void): () => void;
                emit(name: string, value?: unknown): void;
            };
            runtime: {
                signal: AbortSignal;
                accountPreview: boolean;
                newsletterPreview: boolean;
                preview: boolean;
                readOnly: boolean;
                shopId: string;
                temporaryScope: Readonly<{
                    mode: "temporary";
                    platformHost: string;
                    shopId: string;
                    decorationId?: string;
                    storefrontVersion: 2;
                }> | undefined;
            };
            shop: {
                info(request?: RequestOptions): Promise<{
                    name: string;
                    favicon: {
                        url: string;
                    } | null;
                }>;
            };
            collection: {
                detail: (query?: JsonObject, request?: RequestOptions) => Promise<CollectionDetail>;
            };
            bundle: {
                detail: ({ routeName }: {
                    routeName: string;
                }, request?: RequestOptions) => Promise<BundleDetail>;
                comboDetail: ({ routeName }: {
                    routeName: string;
                }, request?: RequestOptions) => Promise<BundleComboDetail>;
            };
            tag: Record<string, DomainMethod>;
            review: {
                v2: Record<string, DomainMethod> & {
                    remove: ({ reviewId }: {
                        reviewId: string;
                    }, request?: RequestOptions) => Promise<{
                        reviewId: string;
                        deleted: true;
                    }>;
                };
                mountOrder: (context: ComponentContext, order: JsonObject) => Promise<void>;
                uploadPhoto: (file: File, orderId: string, request?: RequestOptions) => Promise<{
                    id: string;
                    url: string;
                }>;
            };
            customer: Record<string, DomainMethod>;
            order: {
                createLead: (body: JsonObject, request?: RequestOptions) => Promise<unknown>;
                createV2: (body: JsonObject, request?: RequestOptions) => Promise<unknown>;
            };
            article: Record<string, DomainMethod>;
            blog: Record<string, DomainMethod>;
            shipping: Record<string, DomainMethod>;
            payment: Record<string, DomainMethod>;
            discount: {
                apply: DomainMethod;
                activity: (body: {
                    discountId: string;
                }, request?: RequestOptions) => Promise<DiscountActivity>;
                productActivities: (body: {
                    productId: string;
                    skuId?: string;
                }, request?: RequestOptions) => Promise<DiscountActivity[]>;
                checkoutActivities: (body: DiscountActivitiesInput, request?: RequestOptions) => Promise<DiscountActivitiesResult>;
                pageActivities(body?: {
                    collectionLimit?: number;
                }, request?: ShopccV2.RequestOptions): Promise<ShopccDiscountDisplay.PageActivities>;
                onPageActivitiesChange(listener: () => void): () => void;
            };
            recovery: Record<string, DomainMethod>;
            newsletter: Record<string, DomainMethod>;
            guestMessage: Record<string, DomainMethod>;
            tracking: {
                track(eventType: string, eventData?: JsonObject): Promise<void>;
                getIdentity: () => {
                    visitorId: string;
                    sessionId: string;
                    lastActiveAt: number;
                    attribution: JsonObject;
                    startEventId: string;
                    startPending: boolean;
                };
            };
            pixel: {
                init: () => Promise<boolean>;
                track: (type: string, data?: JsonObject) => Promise<void>;
                identify: (info: {
                    email?: string;
                    phone?: string;
                    externalId?: string;
                }) => Promise<void>;
                dispose(): void;
            };
            plugin: {
                enabled: (request?: RequestOptions) => Promise<unknown>;
            };
            navigationData: Record<string, DomainMethod>;
            insurance: Record<string, DomainMethod>;
            admin: {
                domain: Record<string, DomainMethod>;
                media: Record<string, DomainMethod>;
            } | undefined;
            dispose(): void;
        };
        signal: AbortSignal;
        params: Readonly<JsonObject>;
        id: (name: string) => string;
        links: (value: unknown) => Array<{
            label: string;
            path: string;
        }>;
        el: <K extends keyof HTMLElementTagNameMap>(tag: K, text?: string, parent?: HTMLElement, attributes?: Record<string, string>) => HTMLElementTagNameMap[K];
        link: (label: string, path: string, parent?: HTMLElement) => HTMLAnchorElement;
        field: (form: HTMLElement, name: string, label: string, value?: string, type?: string, required?: boolean) => HTMLInputElement;
        select: (form: HTMLElement, name: string, label: string, choices: Array<[string, string]>, value?: string) => HTMLSelectElement;
        button: (label: string, parent?: HTMLElement, action?: () => void | Promise<void>) => HTMLButtonElement;
        message: (text: string) => void;
        image: (src: string, alt: string, parent?: HTMLElement) => HTMLImageElement | undefined;
        api: (operation: string, args?: ApiArguments) => Promise<any>;
        cached: (operation: string, args?: ApiArguments) => Promise<any>;
        currency: () => Promise<Currency>;
        cents: (base: number, selected: Currency) => number;
        money: (amount: number, selected: Currency) => string;
        snapshot: () => Promise<{
            items: Record<string, any>[];
            currency: Currency;
            subtotalCents: number;
        }>;
        segment: (prefix: string, id?: boolean) => string;
        account: () => Promise<boolean>;
        richText: (html: string, parent?: HTMLElement, options?: {
            editorial?: boolean;
        }) => void;
        pager: (page: number, total: number, size: number, parent: HTMLElement, onPage: (page: number) => Promise<void>) => void;
        productCards: (records: NativeData[], selected: Currency, parent?: HTMLDivElement) => void;
        listing: (mode: "all" | "collection" | "search") => Promise<void>;
        safeUrl: (value: string, external?: boolean) => string;
        load: (work: () => Promise<void>, target?: HTMLElement) => Promise<void>;
        integer: (value: unknown, fallback: number, min: number, max: number) => number;
        watchAccount: () => void;
        accountVersion: () => number;
    };
    type ComponentTools = ReturnType<typeof componentTools>;
}
declare namespace ShopccV2 {
    interface EditorConnection {
        call(operation: string, args?: ApiArguments): Promise<unknown>;
        close(): void;
    }
    function connectEditorWindow(options: {
        origin: string;
        shopId: string;
        adminToken: string;
    }): Promise<EditorConnection>;
    function installEditorBridge(options: {
        shopId: string;
        allowedOrigins: string[];
        previewFrame?: HTMLIFrameElement;
    }): () => void;
}
declare namespace ShopccV2 {
    function classicSubmissionLock(shopId: string): (() => void) | null;
}
declare namespace ShopccV2 {
    interface ReviewOrderItem {
        itemKey: string;
        productId: string;
        skuId?: string;
        productName: string;
        skuName: string;
        image?: string;
        productRouteName?: string;
        quantity: number;
        orderItemIndexes?: number[];
        reviewId?: string;
        moderation?: string;
        rating?: number;
    }
    /** 所有正文以文本节点呈现，照片通过后台领取的素材 ID 提交。 */
    export function openReviewDialog(context: ComponentContext, orderId: string, item: ReviewOrderItem, done: () => Promise<void>): void;
    /** 为现有订单商品行追加评价动作，权限失败只在当前区块显示。 */
    export function mountOrderReviews(context: ComponentContext, order: NativeData): Promise<void>;
    export {};
}
declare namespace ShopccV2 {
    function managedCommerce(sdk: Sdk): {
        quote: (rawCode?: string) => Promise<{
            items: Record<string, any>[];
            subtotal: number;
            discount: number;
            total: number;
            currency: string;
        } | null>;
        begin: () => Promise<void>;
        buyNow: (skuId: string, quantity: number) => Promise<void>;
        ownCheckout: () => void;
        update: (skuId: string, quantity: number) => Promise<{
            items: Record<string, any>[];
            currency: Currency;
            subtotalCents: number;
        }>;
        select: (ids: string[], selected: boolean) => void;
        readonly canCheckout: boolean;
    };
}
