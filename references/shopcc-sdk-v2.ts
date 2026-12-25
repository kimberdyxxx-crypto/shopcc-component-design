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
        verifyGifts?: boolean;
        insuranceService?: (input: JsonObject) => Promise<unknown>;
        reviewServices?: {
            quote(body: JsonObject): Promise<unknown>;
            insurance(body: JsonObject): Promise<unknown>;
        };
    }
    function chargeTotal(quote: any, input: any): number;
    function createCheckoutSession(sdk: any, { signal, insuranceEnabled, insuranceService, reviewServices, recovery, verifyGifts }: CheckoutSessionOptions): {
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
    function parseIdJson(raw: string): ReturnType<typeof JSON.parse>;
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
        serviceId?: string;
        serviceVersion?: string;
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
        functionKey?: string;
        businessBinding?: ComponentBinding;
        bindingSticky?: JsonObject;
        settingFields?: Parameters<typeof componentBindings.mount>[3];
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
        charges?: readonly Readonly<{
            id: string;
            name: string;
            amount: number;
            currency: string;
            refundedAmount?: number;
        }>[];
        orderNo: string;
        status: string;
        currency?: string;
        payAmount?: number;
        checkoutRetryable?: boolean;
        msg?: string;
    }
    type PaymentResultNotice = Readonly<Omit<PaymentPageResult, 'msg' | 'charges'>>;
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
            listPage: DomainMethod;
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
            list: DomainMethod;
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
            allPage: DomainMethod;
            summary: DomainMethod;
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
                listPage: DomainMethod;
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
                list: DomainMethod;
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
                allPage: DomainMethod;
                summary: DomainMethod;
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
                listPage: DomainMethod;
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
                list: DomainMethod;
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
                allPage: DomainMethod;
                summary: DomainMethod;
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
        product: (routeName: string) => Promise<Readonly<{
            read: () => Readonly<{
                routeName: string;
                productId: string;
                name: string;
                skus: readonly Readonly<{
                    id: string;
                    name: string;
                    stock: number;
                    price: number;
                    available: boolean;
                }>[];
                skuId: string;
                unitPriceCents: number;
                currency: string;
                stock: number;
                quantity: number;
                available: boolean;
                busy: boolean;
            }>;
            choose: (skuId: string, count?: number) => void;
            view: Readonly<{
                images: readonly string[];
                firstCollectionId: string | undefined;
                subtitle: string;
                imageFor: (id: string) => string;
                format: (amount: number) => string;
            }>;
            promotion: () => Promise<Readonly<{
                subtotal: number;
                discount: number;
                total: number;
                currency: string;
            }> | null>;
            add: () => Promise<void>;
            buyNow: () => Promise<void>;
        }>>;
        bindSlot: (slot: {
            kind: "product_price" | "add_to_cart" | "promotion_summary" | "cart_entry";
            id: string;
            view: {
                variant?: "primary";
            };
        }, routeName?: string) => Promise<Readonly<{
            kind: "cart_entry";
            subscribe: (listener: () => void) => () => void;
            read: () => Promise<number>;
            activate: () => void;
        }> | Readonly<{
            kind: "product_price";
            subscribe: (listener: () => void) => () => void;
            read: () => Readonly<{
                routeName: string;
                productId: string;
                name: string;
                skus: readonly Readonly<{
                    id: string;
                    name: string;
                    stock: number;
                    price: number;
                    available: boolean;
                }>[];
                skuId: string;
                unitPriceCents: number;
                currency: string;
                stock: number;
                quantity: number;
                available: boolean;
                busy: boolean;
            }>;
        }> | Readonly<{
            kind: "promotion_summary";
            subscribe: (listener: () => void) => () => void;
            read: () => Promise<Readonly<{
                subtotal: number;
                discount: number;
                total: number;
                currency: string;
            }> | null>;
        }> | Readonly<{
            kind: "add_to_cart";
            subscribe: (listener: () => void) => () => void;
            read: () => Readonly<{
                routeName: string;
                productId: string;
                name: string;
                skus: readonly Readonly<{
                    id: string;
                    name: string;
                    stock: number;
                    price: number;
                    available: boolean;
                }>[];
                skuId: string;
                unitPriceCents: number;
                currency: string;
                stock: number;
                quantity: number;
                available: boolean;
                busy: boolean;
            }>;
            activate: () => Promise<void>;
        }>>;
        subscribe: (listener: () => void) => () => void;
        readonly canCheckout: boolean;
    };
}
declare namespace ShopccV2 {
    const bindingAssets: Readonly<{
        readonly navigation: {
            readonly file: "navigation-58d8e12c339c06e5711c.js";
            readonly integrity: "sha256-WNjhLDOcBuVxHCRHzpfjlDEuxcLNdp/MisJ6FfzNRDU=";
        };
        readonly footer: {
            readonly file: "footer-95a0aeb1656397b3865d.js";
            readonly integrity: "sha256-laCusWVjl7OGXXKlH4WL6PWcFODWhBRrBEpHm3T+nKI=";
        };
        readonly collections: {
            readonly file: "collections-52a12f8f5926cb73cd70.js";
            readonly integrity: "sha256-UqEvj1kmy3PNcNrztxm+MrgPtk4tjh04f61ckOu0/+U=";
        };
        readonly products: {
            readonly file: "products-d94e933df30a74ab16ef.js";
            readonly integrity: "sha256-2U6TPfMKdKsW7yaclrMP2w6tXKdo3Am2PqtbZzmcobc=";
        };
        readonly "collection.products": {
            readonly file: "collection.products-6b78d46c4ad9b2136839.js";
            readonly integrity: "sha256-a3jUbErZshNoOTIM8n+bUmEtVZYesiuaKzo9awF3xYo=";
        };
        readonly search: {
            readonly file: "search-1ae7d57c170d387eee53.js";
            readonly integrity: "sha256-GufVfBcNOH7uU36YmmYbCr38gyyhA1P7p8CKXkuS/zY=";
        };
        readonly cart: {
            readonly file: "cart-217144291a02d0b18254.js";
            readonly integrity: "sha256-IXFEKRoC0LGCVOZjlytfqoSyKZuNlUy/amyGNv0vCjg=";
        };
        readonly checkout: {
            readonly file: "checkout-90ec46e1cd7862781b99.js";
            readonly integrity: "sha256-kOxG4c14YngbmVVevb1GZ3D4Qy0K+0Mz5aJBlQE2yDA=";
        };
        readonly "account.login": {
            readonly file: "account.login-fb4051f862d2761aa971.js";
            readonly integrity: "sha256-+0BR+GLSdhqpcTfQuLmo2BVvbLjLXmrmUGgGWW8bw4s=";
        };
        readonly account: {
            readonly file: "account-cf496c161957aaa12072.js";
            readonly integrity: "sha256-z0lsFhlXqqEgcvUQyEPgTS7U4NHEb3/jgRPEsGAV6Ho=";
        };
        readonly "order.detail": {
            readonly file: "order.detail-f659de5d8d4c9b7b5efd.js";
            readonly integrity: "sha256-9lneXY1Mm3te/XIhg7G2IofxxT5qqZ/ZwI4JmYeVLPk=";
        };
        readonly "payment.result": {
            readonly file: "payment.result-cdaef2f71ced6a19f9a6.js";
            readonly integrity: "sha256-za7y9xztahn5pqnFBZhDZzoumWq9Ppat5NiTkWRdwQ8=";
        };
        readonly article: {
            readonly file: "article-63919d188ddb2e468358.js";
            readonly integrity: "sha256-Y5GdGI3bLkaDWBzY0PAUvX9LPTB3+tH+pdz4SpLP4a4=";
        };
        readonly notFound: {
            readonly file: "notFound-d955c1ef0127e95f23d9.js";
            readonly integrity: "sha256-2VXB7wEn6V8j2WTdYL8n+Ak9G1xh85gaMnweIpQCzmU=";
        };
        readonly maintenance: {
            readonly file: "maintenance-550978fc046bf391763c.js";
            readonly integrity: "sha256-VQl4/ARr85F2PBDl/OBhugu4896WcsddVuDa1CYICa4=";
        };
        readonly blog: {
            readonly file: "blog-9c511df3488f5f71f131.js";
            readonly integrity: "sha256-nFEd80iPX3HxMTZ5ToBf99TjetZq8OifikVFTdhsS1w=";
        };
        readonly "checkout-one": {
            readonly file: "checkout-one-c4cd8d3a938ed75c409c.js";
            readonly integrity: "sha256-xM2NOpOO11xAnHnhzNoDXxua3hiU2L1H4i38hTZKqEQ=";
        };
    }>;
}
declare namespace ShopccV2 {
    const foundationAssets: {
        readonly "foundation-classic-article-content": {
            readonly file: "foundation-classic-article-content-3c825e4e463b61eafb09.js";
            readonly integrity: "sha256-PIJeTkY7Yer7CcYYFALA0I7yXOIxTfRDM7tvI10rOBk=";
            readonly template: "<span data-sc=\"article.title\"></span><div data-sc=\"article.content\"></div>";
            readonly business: {
                readonly type: "article";
            };
            readonly native: false;
        };
        readonly "foundation-classic-blog-content": {
            readonly file: "foundation-classic-blog-content-444af55982c1810c8f10.js";
            readonly integrity: "sha256-REr1WYLBgQyPECWzDAu/0iCpsdhwEKdd6d8EusDln/k=";
            readonly template: "<span data-sc=\"blog.title\"></span><div data-sc=\"blog.content\"></div>";
            readonly business: {
                readonly type: "blog";
            };
            readonly native: false;
        };
        readonly "foundation-classic-checkout": {
            readonly file: "foundation-classic-checkout-5384870dc86df4d6d95d.js";
            readonly integrity: "sha256-U4SHDcht9NbZXWYcbs1QoXlMW/Z03HJ7/6FmhoU6du8=";
            readonly template: "<div data-sc=\"checkout.steps\"></div><div data-sc=\"checkout.flow\"><div data-sc=\"checkout.insurance\"></div><div data-sc=\"checkout.contact\"></div><div data-sc=\"checkout.shipping\"></div><div data-sc=\"checkout.payment\"></div><div data-sc=\"checkout.review\"></div><div data-sc=\"checkout.feedback\"></div><div data-sc=\"checkout.actions\"><button type=\"button\" data-sc=\"checkout.next\">下一步</button><button type=\"button\" data-sc=\"checkout.place\">提交订单</button></div></div><div data-sc=\"checkout.summary\"><button type=\"button\" data-sc=\"checkout.summaryToggle\">展开订单摘要</button><div data-sc=\"checkout.quote\"><div data-sc=\"checkout.items\"></div><div data-sc=\"checkout.totals\"></div></div></div>";
            readonly business: {
                readonly type: "checkout";
            };
            readonly native: false;
        };
        readonly "foundation-classic-maintenance": {
            readonly file: "foundation-classic-maintenance-9c45588fab626dfb1696.js";
            readonly integrity: "sha256-nEVYj6tibfsWllYBZZo774ZuG8W0J31IonZKj5fgbbM=";
            readonly template: "<span data-sc=\"maintenance.title\"></span><span data-sc=\"maintenance.message\"></span>";
            readonly business: {
                readonly type: "maintenance";
            };
            readonly native: false;
        };
        readonly "foundation-classic-not-found": {
            readonly file: "foundation-classic-not-found-1acda132154b511251f7.js";
            readonly integrity: "sha256-Gs2hMhVLURJR9wYPqKfCzhjixXRoh/2J1P7bsXleIas=";
            readonly template: "<span data-sc=\"notFound.title\"></span><span data-sc=\"notFound.message\"></span><div data-sc=\"notFound.home\"></div>";
            readonly business: {
                readonly type: "notFound";
            };
            readonly native: false;
        };
        readonly "foundation-classic-product-list-page": {
            readonly file: "foundation-classic-product-list-page-a013f6d99ee0f4d31c24.js";
            readonly integrity: "sha256-oBP22Z7g9NMcJAZ6UdxP+p+9IJuz+/RYO3hn6IOP5Vw=";
            readonly template: "<span data-sc=\"search.heading\"></span><div data-sc=\"search.filters\"><div data-sc=\"search.keyword\"></div><div data-sc=\"search.sort\"></div><div data-sc=\"search.tags\"></div><div data-sc=\"search.min\"></div><div data-sc=\"search.max\"></div><button type=\"button\" data-sc=\"search.apply\">应用条件</button></div><div data-sc=\"search.results\"></div>";
            readonly business: {
                readonly type: "search";
            };
            readonly native: false;
        };
        readonly "foundation-v2-collection-products-press": {
            readonly file: "foundation-v2-collection-products-press-43f53299677b7bd8e980.js";
            readonly integrity: "sha256-Q/UymWd7e9jpgBM6wPMWfGZEY+P2qii3TOuMT6045Ro=";
            readonly template: "<div data-sc=\"collection.heading\"></div><div data-sc=\"collection.toolbar\"></div><div data-sc=\"collection.filters\"></div><div data-sc=\"collection.count\"></div><div data-sc=\"collection.grid\"></div><div data-sc=\"collection.pager\"></div>";
            readonly business: {
                readonly type: "collection.products";
            };
            readonly native: false;
        };
        readonly "foundation-account": {
            readonly file: "foundation-account-28db228f453c98cf14eb.js";
            readonly integrity: "sha256-KNsij0U8mM8U637LhA4oubjEGC6eCBt5mezCYDjsPtw=";
            readonly template: "<div data-sc=\"account.profile\"><div data-sc=\"account.identity\"></div><button type=\"button\" data-sc=\"account.logout\">退出登录</button></div><div data-sc=\"account.orders\"><div data-sc=\"account.list\"></div><button type=\"button\" data-sc=\"account.more\">更多订单</button><div data-sc=\"account.empty\"></div></div>";
            readonly business: {
                readonly type: "account";
            };
            readonly native: false;
        };
        readonly "foundation-articles": {
            readonly file: "foundation-articles-ae0273fa56133e2ae248.js";
            readonly integrity: "sha256-rgJz+lYTPiriSK8C0b2sx3QB4WuQRvCm2GFQSsDMP4M=";
            readonly template: "<section class=\"foundation-articles\"><div data-setting=\"cards\"></div></section>";
            readonly business: {};
            readonly native: true;
        };
        readonly "foundation-cart": {
            readonly file: "foundation-cart-d9bd2713ab2ff0583e8c.js";
            readonly integrity: "sha256-2b0nE6sv8Fg+jGExPR02bDT3zYOj3oKvrz4+7d8rAfk=";
            readonly template: "<div data-sc=\"cart.heading\"></div><div data-sc=\"cart.content\"><div data-sc=\"cart.items\"></div><div data-sc=\"cart.totals\"><span data-sc=\"cart.total\"></span><div data-sc=\"cart.breakdown\"></div><div data-sc=\"cart.discount\"></div><button type=\"button\" data-sc=\"cart.checkout\">前往结账</button></div></div><div data-sc=\"cart.empty\"></div>";
            readonly business: {
                readonly type: "cart";
            };
            readonly native: false;
        };
        readonly "foundation-collection-list": {
            readonly file: "foundation-collection-list-932f66781d54fd59402e.js";
            readonly integrity: "sha256-ky9meB1U/VlALgCsuUSElKP74ixrQzEAPtYx/n+1bqg=";
            readonly template: "<div data-sc=\"collections.heading\"></div><div data-sc=\"collections.grid\"></div><div data-sc=\"collections.pager\"></div>";
            readonly business: {
                readonly type: "collections";
            };
            readonly native: false;
        };
        readonly "foundation-collections": {
            readonly file: "foundation-collections-326024a02449886e5797.js";
            readonly integrity: "sha256-MmAkoCRJiG5Xl/Ges7TGGF8La+chK2drmKyPRUoTmnY=";
            readonly template: "<section class=\"foundation-collections\"><div data-setting=\"collections\"></div></section>";
            readonly business: {};
            readonly native: true;
        };
        readonly "foundation-footer": {
            readonly file: "foundation-footer-b6983f6879128ea6c6eb.js";
            readonly integrity: "sha256-tpg/aHkSjqbG63QU18VmgXf+ITHcwsLYfkwEig6DlwQ=";
            readonly template: "<div data-sc=\"footer.brand\"></div><div data-sc=\"footer.links\"></div><div data-sc=\"footer.contact\"></div><div data-sc=\"footer.social\"></div><span data-sc=\"footer.copyright\"></span>";
            readonly business: {
                readonly type: "footer";
            };
            readonly native: false;
        };
        readonly "foundation-header": {
            readonly file: "foundation-header-fcf92fce49ddea2c1529.js";
            readonly integrity: "sha256-/Pkvzknd6iwVKZHXGWcLQsIi3Oghse4Li+p75tKoxPc=";
            readonly template: "<div data-sc=\"navigation.brand\"></div><div data-sc=\"navigation.menu\"></div><div data-sc=\"navigation.tools\"><div data-sc=\"navigation.search\"></div><div data-sc=\"navigation.account\"></div><button type=\"button\" data-sc=\"navigation.cart\">购物车入口</button><button type=\"button\" data-sc=\"navigation.toggle\">移动菜单开关</button></div>";
            readonly business: {
                readonly type: "navigation";
            };
            readonly native: false;
        };
        readonly "foundation-hero": {
            readonly file: "foundation-hero-8dfc60462a71f1983844.js";
            readonly integrity: "sha256-jfxgRipx8Zg4RNiH+DM1bjlGn0irHiqilTCz0VnKRSs=";
            readonly template: "<div data-sc=\"media.slides\"></div>";
            readonly business: {
                readonly capabilities: readonly ["media.carousel"];
            };
            readonly native: true;
        };
        readonly "foundation-login": {
            readonly file: "foundation-login-03240ed78e230fe5113e.js";
            readonly integrity: "sha256-AyQO144jD+URPivcu0efCBYpFh1/xEeIzzM4guj3OuY=";
            readonly template: "<div data-sc=\"login.tabs\"></div><div data-sc=\"login.form\"><div data-sc=\"login.name\"></div><div data-sc=\"login.email\"></div><div data-sc=\"login.code\"></div><button type=\"button\" data-sc=\"login.submit\">提交验证</button><div data-sc=\"login.feedback\"></div></div>";
            readonly business: {
                readonly type: "account.login";
            };
            readonly native: false;
        };
        readonly "foundation-notice": {
            readonly file: "foundation-notice-c5ef4c45142b74bca8c2.js";
            readonly integrity: "sha256-xe9MRRQrdLyowlQKoP1E+d8podzeUJORXtMFKdlTcbU=";
            readonly template: "<section class=\"foundation-notice\"><div data-setting=\"messages\"></div></section>";
            readonly business: {};
            readonly native: true;
        };
        readonly "foundation-order-detail": {
            readonly file: "foundation-order-detail-83db704889552b3f3394.js";
            readonly integrity: "sha256-g9twSIlVKz8zlOelchQxcvz1Q3KGMDMzixeuu4JBwsQ=";
            readonly template: "<div data-sc=\"order.heading\"></div><div data-sc=\"order.content\"><div data-sc=\"order.items\"></div><div data-sc=\"order.shipping\"></div><div data-sc=\"order.summary\"><span data-sc=\"order.total\"></span><div data-sc=\"order.breakdown\"></div></div></div><div data-sc=\"order.state\"></div>";
            readonly business: {
                readonly type: "order.detail";
            };
            readonly native: false;
        };
        readonly "foundation-partners": {
            readonly file: "foundation-partners-5ae3b6c54cf945763c4f.js";
            readonly integrity: "sha256-WuO2xUz5RXY8TwjtG+JGPjXX3JjZN2OdBP1Z+cn2F6M=";
            readonly template: "<section class=\"foundation-partners\"><div data-setting=\"partners\"></div></section>";
            readonly business: {};
            readonly native: true;
        };
        readonly "foundation-payment-result": {
            readonly file: "foundation-payment-result-0dd5798daefef795d567.js";
            readonly integrity: "sha256-DdV5ja7+95XVZ2NHYCgOdC1o6ApGmAlu02WR3cWVwU8=";
            readonly template: "<div data-sc=\"payment.heading\"><span data-sc=\"payment.title\"></span><span data-sc=\"payment.message\"></span></div><div data-sc=\"payment.details\"><div data-sc=\"payment.reference\"></div><div data-sc=\"payment.time\"></div><div data-sc=\"payment.actions\"><button type=\"button\" data-sc=\"payment.refresh\">刷新状态</button><div data-sc=\"payment.continue\"></div><div data-sc=\"payment.retry\"></div><div data-sc=\"payment.orders\"></div></div></div>";
            readonly business: {
                readonly type: "payment.result";
            };
            readonly native: false;
        };
        readonly "foundation-product-carousel": {
            readonly file: "foundation-product-carousel-afc7dd033b892c448258.js";
            readonly integrity: "sha256-r8fdAzuJLESCWAV/EluIS1DmeQjWWoXcZwM088+gYvo=";
            readonly template: "<div data-sc=\"products.cards\"></div>";
            readonly business: {
                readonly capabilities: readonly ["product.list"];
            };
            readonly native: true;
        };
        readonly "foundation-product-detail": {
            readonly file: "foundation-product-detail-78fa997ed2b3f423a7c1.js";
            readonly integrity: "sha256-ePqZftKz9COnwckyQnCXLh3zd3SpXWbWMj+0GmO4Ob8=";
            readonly template: "<div data-sc=\"product.gallery\"></div>\n<section class=\"sc-pd-info\">\n  <h1 data-sc=\"product.title\"></h1>\n  <span data-sc=\"product.price\"></span>\n  <div data-sc=\"product.variants\"></div>\n  <p data-sc=\"product.stock\"></p>\n  <div data-sc=\"product.quantity\"></div>\n  <div class=\"sc-pd-actions\">\n    <button type=\"button\" data-sc=\"product.addToCart\">Add to Cart</button>\n    <button type=\"button\" data-sc=\"product.buyNow\">Buy Now</button>\n  </div>\n</section>";
            readonly business: {
                readonly type: "product.detail";
            };
            readonly native: true;
        };
        readonly "foundation-product-list": {
            readonly file: "foundation-product-list-8d26403f774c84913c13.js";
            readonly integrity: "sha256-jSZAP3dMhJE8E2OlVZgUwUb3ppw0muqICFyf3pymXNc=";
            readonly template: "<div data-sc=\"products.heading\"></div><div data-sc=\"products.toolbar\"></div><div data-sc=\"products.filters\"></div><div data-sc=\"products.count\"></div><div data-sc=\"products.grid\"></div><div data-sc=\"products.pager\"></div>";
            readonly business: {
                readonly type: "products";
            };
            readonly native: false;
        };
        readonly "foundation-product-reviews": {
            readonly file: "foundation-product-reviews-50fad0b09298a0a5a12f.js";
            readonly integrity: "sha256-UPrQsJKYoKWhLyqnNxmc7K+bTSQKMwvp3zArO1Oq71A=";
            readonly template: "<div data-sc=\"reviews.list\"></div>";
            readonly business: {
                readonly capabilities: readonly ["product.reviews"];
            };
            readonly native: true;
        };
        readonly "foundation-subscribe": {
            readonly file: "foundation-subscribe-b50ae176c04ee93d1c44.js";
            readonly integrity: "sha256-tQrhdsBO6T0cRNE0bV7UFQ0ZCvJHQBy848yq90e6NhQ=";
            readonly template: "<div data-sc=\"newsletter.form\"></div>";
            readonly business: {
                readonly capabilities: readonly ["newsletter.subscribe"];
            };
            readonly native: true;
        };
        readonly "foundation-text": {
            readonly file: "foundation-text-eabc01bc2fce251ae8a0.js";
            readonly integrity: "sha256-6rwBvC/OJRrooB//VeWpFfnQQLS8DCyj5F7tNQt1w1k=";
            readonly template: "<section class=\"foundation-text\"><div data-setting=\"title\"></div></section>";
            readonly business: {};
            readonly native: true;
        };
    };
}
declare namespace ShopccV2 {
    type CompactComponent = {
        key: string;
        name: string;
        html: string;
        css?: string;
        js?: string;
        settings?: Record<string, unknown>;
        business?: {
            type?: NonNullable<ComponentBinding['type']>;
            capabilities?: readonly BindingCapability[];
        };
    };
    type SettingField = {
        'x-shopcc-setting'?: string;
        'x-shopcc-render'?: string;
        'x-shopcc-options'?: string;
        properties?: Record<string, SettingField>;
        items?: SettingField;
    };
    type BindingCapability = 'review.groups' | 'product.reviews' | 'product.discount' | 'product.bundle' | 'product.gift' | 'cart.summary' | 'newsletter.subscribe' | 'guestMessage.submit' | 'collection.list' | 'product.related' | 'product.list' | 'media.gallery' | 'media.carousel' | 'content.accordion';
    type ComponentBinding = {
        uiScript?: string;
        capabilities?: readonly BindingCapability[];
    } & ({
        category: 'core';
        type: 'product.detail' | Exclude<keyof typeof bindingAssets, 'checkout-one'>;
        layout?: 'elements';
    } | {
        category: 'display' | 'enhancement';
        type: null;
    });
    type BindingElement = {
        kind: 'bind' | 'widget' | 'action';
        key: string;
        tags: string[];
        repeatable: boolean;
        label: string;
        parent?: string;
        container?: boolean;
        capability?: BindingCapability;
    };
    type BindingIssue = {
        reason: string;
        key: string;
    };
    const componentBindings: Readonly<{
        bindingFor: (business?: CompactComponent["business"]) => ComponentBinding;
        capabilitiesFor: (binding: ComponentBinding) => {
            key: BindingCapability;
            label: string;
            parameter: string | null;
            required: {
                tags: string[];
                capability: BindingCapability;
                kind: "bind" | "widget" | "action";
                key: string;
                repeatable: boolean;
                label: string;
                parent?: string;
                container?: boolean;
            }[];
            optional: {
                tags: string[];
                capability: BindingCapability;
                kind: "bind" | "widget" | "action";
                key: string;
                repeatable: boolean;
                label: string;
                parent?: string;
                container?: boolean;
            }[];
        }[];
        describe: (binding: ComponentBinding) => {
            required: BindingElement[];
            optional: BindingElement[];
        };
        template: (binding: ComponentBinding, includeOptional?: boolean) => string;
        validate: (binding: ComponentBinding, html: string, jsCode?: string) => {
            ok: boolean;
            issues: {
                reason: string;
                key: string;
            }[];
        };
        validateComponent: (file: CompactComponent | {
            businessBinding: ComponentBinding;
            htmlCode: string;
            jsCode?: string;
        }) => {
            ok: boolean;
            issues: {
                reason: string;
                key: string;
            }[];
        };
        adaptLegacySettings: (binding: ComponentBinding, schema: JsonObject, params: Readonly<JsonObject>) => Promise<{
            settingFields: Record<string, SettingField>;
            params: {
                [x: string]: unknown;
            };
            widgetKeys: string[];
            missingInputs: string[];
        }>;
        planLegacyReference: (ref: {
            componentSource: "system";
            componentKey: string;
            revision: number;
            contentHash: string;
            archive: {
                htmlCode: string;
                cssCode: string;
                jsCode: string;
                defaultParams: JsonObject;
                paramsSchema: JsonObject;
                sdkMajor: number;
            };
        } & ({
            scope: "draft" | "previous";
            route: string;
        } | {
            scope: "template";
            current: {
                htmlCode: string;
                cssCode: string;
                jsCode: string;
                defaultParams: JsonObject;
                paramsSchema: JsonObject;
                sdkMajor: number;
            };
            currentHash: string;
        })) => Promise<{
            readonly mode: "template";
            readonly binding: ComponentBinding;
            readonly contentHash: string;
            readonly targetHash: string;
        } | {
            readonly mode: "home";
            readonly binding: ComponentBinding;
            readonly contentHash: string;
            readonly targetHash?: undefined;
        } | {
            readonly mode: "intro";
            readonly binding: ComponentBinding;
            readonly contentHash: string;
            readonly targetHash?: undefined;
        } | {
            readonly mode: "managed";
            readonly binding: ComponentBinding;
            readonly contentHash: string;
            readonly targetHash?: undefined;
        }>;
        planInactiveEmpty: (input: {
            htmlCode: string;
            cssCode: string;
            jsCode: string;
            defaultParams: JsonObject;
            paramsSchema: JsonObject;
            sdkMajor: number;
        } & {
            componentId: string;
            componentSource: "shop";
            shopId: string;
            decorationId: string;
            revision: number;
            status: 0 | 1;
            contentHash: string;
            globalKey: string | null;
            references: readonly ({
                instanceId: string;
                componentSource: string;
                componentId: string;
                revision: number;
                enabled: boolean;
                params: JsonObject;
                globalRef?: unknown;
            } & {
                shopId: string;
                decorationId: string;
                scope: "draft" | "previous" | "published";
                route: string;
            })[];
            globalTargets?: readonly {
                shopId: string;
                decorationId: string;
                globalKey: string;
                componentId: string;
                scope: "draft" | "published" | "previous";
                revision: number;
                hasSource: boolean;
            }[];
        }) => Promise<{
            readonly mode: "draft" | "retain" | "global";
            readonly componentId: string;
            readonly instanceId: string;
            readonly markup: "";
            readonly binding: null;
        }>;
        planLegacyEmpty: (input: {
            route: string;
            componentId: string;
            revision: number;
            paramsSchema: JsonObject;
            defaultParams: JsonObject;
            htmlCode: string;
            cssCode: string;
            jsCode: string;
            published: readonly {
                instanceId: string;
                componentSource: string;
                componentId: string;
                revision: number;
                enabled: boolean;
                params: JsonObject;
                globalRef?: unknown;
            }[];
            previous: readonly {
                instanceId: string;
                componentSource: string;
                componentId: string;
                revision: number;
                enabled: boolean;
                params: JsonObject;
                globalRef?: unknown;
            }[];
            draft: readonly {
                instanceId: string;
                componentSource: string;
                componentId: string;
                revision: number;
                enabled: boolean;
                params: JsonObject;
                globalRef?: unknown;
            }[];
        }) => {
            readonly mode: "omit";
            readonly instanceId: string;
            readonly markup: "";
            readonly binding: null;
            readonly draftChanged?: undefined;
        } | {
            readonly mode: "managed";
            readonly instanceId: string;
            readonly binding: ComponentBinding;
            readonly markup: string;
            readonly draftChanged: boolean;
        };
        resolveLegacyBusiness: (sdk: Sdk, input: {
            kind: "gallery";
            images: readonly {
                src: string;
                alt?: string;
                caption?: string;
            }[];
        } | {
            kind: "reviews";
            page: number;
            size: number;
        } | {
            kind: "whatsapp";
            phoneNumber?: string;
            message?: string;
        }, signal: AbortSignal) => Promise<{
            readonly kind: "whatsapp";
            readonly enabled: false;
            readonly href: null;
            readonly reason: "PHONE_INVALID" | "PHONE_REQUIRED";
            readonly total?: undefined;
            readonly records?: undefined;
            readonly source?: undefined;
            readonly images?: undefined;
        } | {
            readonly kind: "whatsapp";
            readonly enabled: true;
            readonly href: string;
            readonly reason?: undefined;
            readonly total?: undefined;
            readonly records?: undefined;
            readonly source?: undefined;
            readonly images?: undefined;
        } | {
            readonly kind: "reviews";
            readonly total: number;
            readonly records: JsonObject[];
            readonly enabled?: undefined;
            readonly href?: undefined;
            readonly reason?: undefined;
            readonly source?: undefined;
            readonly images?: undefined;
        } | {
            readonly kind: "gallery";
            readonly source: "settings";
            readonly images: {
                src: string;
                alt?: string;
                caption?: string;
            }[];
            readonly enabled?: undefined;
            readonly href?: undefined;
            readonly reason?: undefined;
            readonly total?: undefined;
            readonly records?: undefined;
        } | {
            readonly kind: "gallery";
            readonly source: "product" | "missing";
            readonly images: {
                src: string;
                alt: string;
            }[];
            readonly enabled?: undefined;
            readonly href?: undefined;
            readonly reason?: undefined;
            readonly total?: undefined;
            readonly records?: undefined;
        }>;
        legacyMessagePayload: (input: {
            name: string;
            email: string;
            phone?: string;
            subject: string;
            message: string;
            requestId: string;
        }) => {
            content: string;
            requestId: string;
            phone?: string | undefined;
            name: string;
            email: string;
        };
        planLegacyShellPreview: (binding: ComponentBinding, mode: "badge" | "explicitFooter" | "keyword" | "suggestions") => {
            uiScript?: string;
            capabilities?: readonly BindingCapability[];
            category: "core";
            type: "product.detail" | Exclude<keyof typeof bindingAssets, "checkout-one">;
            layout?: "elements";
        };
        planLegacyFooterPreview: (binding: ComponentBinding, copyrightText: string, logoText: string, logoImage: string) => {
            uiScript?: string;
            capabilities?: readonly BindingCapability[];
            category: "core";
            type: "product.detail" | Exclude<keyof typeof bindingAssets, "checkout-one">;
            layout?: "elements";
        };
        planLegacyBrandPreview: (binding: ComponentBinding, name: string, logo: string | null) => {
            uiScript?: string;
            capabilities?: readonly BindingCapability[];
            category: "core";
            type: "product.detail" | Exclude<keyof typeof bindingAssets, "checkout-one">;
            layout?: "elements";
        };
        planLegacyReadPreview: (sdk: Sdk, source: {
            kind: "gift";
            routeName: string;
        } | {
            kind: "emptyOrder";
            emptyText: string;
            helpText?: string;
            helpHref?: string;
        } | {
            kind: "guest";
            label: string;
        } | {
            kind: "directory";
            ids?: readonly string[];
        } | {
            kind: "footer";
            links: readonly {
                label: string;
                link: string;
            }[];
            subscribe: boolean;
        } | {
            kind: "photos";
            limit: number;
        } | {
            kind: "reviews";
            size: number;
            visible: number;
        } | {
            kind: "reviewBoard";
            emptyText: string;
        } | {
            kind: "groupedReviews";
            size: number;
            previewCount: number;
        } | {
            kind: "productReviews";
            routeName: string;
            size: number;
        } | {
            kind: "featured";
            sections: readonly {
                routeName: string;
                size: number;
            }[];
        }, signal: AbortSignal, heading?: string, intro?: string, rail?: {
            shell: string;
            prefix: string;
            limit: number;
            sourceLabel: string;
            priceFromLabel: string;
            emptyText: string;
            tabs: {
                collectionRoute?: string;
                keywords?: string;
            }[];
            intervalMs?: number;
        }, groupLayout?: {
            shell: string;
            star: string;
            prefix: string;
            photos: boolean;
            replies: boolean;
        }) => Promise<({
            css: string;
            binding: ComponentBinding;
            markup: string;
            params: JsonObject;
            settingFields: Record<string, SettingField>;
            mode: "slides" | "cards" | "panel" | "directory" | "document" | "ticker" | "watermark";
            blocked: string[];
            localLinks: {
                [k: string]: string;
            };
            enabled: boolean;
            intervalMs: number;
            mobileMax: number;
            pixelsPerSecond: number;
            backToTop: boolean;
            subjects: string[];
        } & {
            unresolved: number;
        }) | {
            binding: ComponentBinding;
            markup: string;
            unresolved: number;
            params: JsonObject;
            settingFields: Record<string, SettingField>;
            mode: "slides" | "cards" | "panel" | "directory" | "document" | "ticker" | "watermark";
            blocked: string[];
            localLinks: {
                [k: string]: string;
            };
            enabled: boolean;
            intervalMs: number;
            mobileMax: number;
            pixelsPerSecond: number;
            backToTop: boolean;
            subjects: string[];
        }>;
        planLegacyProductPreview: (binding: ComponentBinding, reads: {
            summary: boolean;
            page: boolean;
            pageSize?: 5 | 6 | 10;
            staticCards?: boolean;
            related?: "newest" | "sales_desc" | "configured";
            collectionId?: string;
            limit?: number;
        }) => {
            uiScript?: string;
            capabilities?: readonly BindingCapability[];
            category: "core";
            type: "product.detail" | Exclude<keyof typeof bindingAssets, "checkout-one">;
            layout?: "elements";
        };
        planLegacyCatalogPreview: (sdk: Sdk, source: ({
            kind: "related";
            routeName: string;
            size: number;
            ratings: boolean;
            sortBy: "sales_desc" | "newest" | "price_asc" | "price_desc";
        } | {
            kind: "emptyGroup";
            size: number;
            emptyText: string;
        } | {
            kind: "featuredGroup";
            size: number;
            collectionId: string;
            independentRecommendations?: boolean;
        } | {
            kind: "listing";
            size: number;
            priceOnDemand?: boolean;
            ratings?: boolean;
            routeName?: string;
            collectionId?: string;
            sortBy?: "default" | "newest" | "sales_desc";
            mode: "page" | "facets" | "filtered";
        } | {
            kind: "directory";
            routes: readonly string[];
            size: number;
        } | {
            kind: "collection";
            routeName: string;
            size: number;
            defaultSort?: boolean;
            more?: string;
            ratings?: boolean;
            maxPages?: number;
            confirmEmpty?: boolean;
            emptyText?: string;
        } | {
            kind: "productCollection";
            productRoute: string;
            size: number;
            fallback?: string;
        } | {
            kind: "selectedCollection";
            collectionId: string;
            size: number;
        } | {
            kind: "links";
            rows: readonly {
                title?: string;
                text?: string;
                image?: string;
                mobileImage?: string;
                alt?: string;
                label?: string;
                link?: string;
                category?: string;
                secondaryLabel?: string;
                secondaryLink?: string;
                accent?: string;
            }[];
        }) & {
            quickView?: "options" | "carousel";
            columns?: 4 | 5;
            allTab?: boolean;
        }, signal: AbortSignal, heading?: string, intro?: string, rail?: {
            shell: string;
            prefix: string;
            fallbackLabel: string;
            detailText: string;
            ribbonText: string;
            pricePrefix: string;
            autoPlay: boolean;
            showDiscount?: boolean;
            savePrefix?: string;
            offSuffix?: string;
        }, stripLayout?: {
            shell: string;
            prefix: string;
            icon?: string;
            simulateDefaultSku?: boolean;
            cardTemplate?: boolean;
            savePercent?: boolean;
            skuMode?: "firstAvailable" | "panel";
        }) => Promise<{
            unresolved: number;
            binding: ComponentBinding;
            markup: string;
            params: JsonObject;
            settingFields: Record<string, SettingField>;
            mode: "slides" | "cards" | "panel" | "directory" | "document" | "ticker" | "watermark";
            blocked: string[];
            localLinks: {
                [k: string]: string;
            };
            enabled: boolean;
            intervalMs: number;
            mobileMax: number;
            pixelsPerSecond: number;
            backToTop: boolean;
            subjects: string[];
        }>;
        resolveLegacyVideoPreview: (sdk: Sdk, spec: Extract<{
            kind: "timer";
            trigger: HTMLElement;
            output: HTMLElement;
        } | {
            kind: "video";
            items: readonly JsonObject[];
            autoPlay: boolean;
            fallbackMs: 0 | 4000 | 4500;
        } | {
            kind: "collections";
            drag: boolean;
            autoplay: boolean;
            intervalMs: number;
            tilt?: boolean;
            imageTilt?: boolean;
        } | {
            kind: "receipt";
            carousel: boolean;
        }, {
            kind: "video";
        }>, signal: AbortSignal, shell?: string) => Promise<{
            items: any[];
            layout: {
                css: string;
                binding: ComponentBinding;
                markup: string;
                params: JsonObject;
                settingFields: Record<string, SettingField>;
                mode: "slides" | "cards" | "panel" | "directory" | "document" | "ticker" | "watermark";
                blocked: string[];
                localLinks: {
                    [k: string]: string;
                };
                enabled: boolean;
                intervalMs: number;
                mobileMax: number;
                pixelsPerSecond: number;
                backToTop: boolean;
                subjects: string[];
            };
            kind: "video";
            autoPlay: boolean;
            fallbackMs: 0 | 4000 | 4500;
        } | {
            items: any[];
            kind: "video";
            autoPlay: boolean;
            fallbackMs: 0 | 4000 | 4500;
        }>;
        mountLegacyCartTimerPreview: (root: HTMLElement, sdk: Sdk, signal: AbortSignal) => {
            reset(): void;
        } | {
            reset?: undefined;
        };
        planLegacyCollectionPreview: (sdk: Sdk, input: {
            heading?: string;
            lead?: string;
            sub?: string;
            items?: readonly {
                collectionRouteName: string;
            }[];
            tiles?: readonly {
                collectionId?: string;
                title: string;
                subtitle?: string;
                image?: string;
                linkText?: string;
                href?: string;
            }[];
        }, signal: AbortSignal, cardShell?: string) => Promise<({
            css: string;
            binding: ComponentBinding;
            markup: string;
            params: JsonObject;
            settingFields: Record<string, SettingField>;
            mode: "slides" | "cards" | "panel" | "directory" | "document" | "ticker" | "watermark";
            blocked: string[];
            localLinks: {
                [k: string]: string;
            };
            enabled: boolean;
            intervalMs: number;
            mobileMax: number;
            pixelsPerSecond: number;
            backToTop: boolean;
            subjects: string[];
        } & {
            unresolved: number;
        }) | {
            unresolved: number;
            binding: ComponentBinding;
            markup: string;
            params: JsonObject;
            settingFields: Record<string, SettingField>;
            mode: "slides" | "cards" | "panel" | "directory" | "document" | "ticker" | "watermark";
            blocked: string[];
            localLinks: {
                [k: string]: string;
            };
            enabled: boolean;
            intervalMs: number;
            mobileMax: number;
            pixelsPerSecond: number;
            backToTop: boolean;
            subjects: string[];
        }>;
        planLegacyContent: (input: {
            mode: "cards" | "slides" | "panel" | "directory" | "document" | "ticker" | "watermark";
            heading?: string;
            intro?: string;
            rows?: readonly {
                title?: string;
                text?: string;
                image?: string;
                mobileImage?: string;
                alt?: string;
                label?: string;
                link?: string;
                category?: string;
                secondaryLabel?: string;
                secondaryLink?: string;
                accent?: string;
            }[];
            html?: string;
            intervalMs?: number;
            initiallyOpen?: boolean;
            enabled?: boolean;
            backToTop?: boolean;
            subjects?: readonly string[];
            mobileMax?: number;
            pixelsPerSecond?: number;
            questions?: readonly {
                question: string;
                answer: string;
            }[];
        }) => {
            binding: ComponentBinding;
            markup: string;
            params: JsonObject;
            settingFields: Record<string, SettingField>;
            mode: "slides" | "cards" | "panel" | "directory" | "document" | "ticker" | "watermark";
            blocked: string[];
            localLinks: {
                [k: string]: string;
            };
            enabled: boolean;
            intervalMs: number;
            mobileMax: number;
            pixelsPerSecond: number;
            backToTop: boolean;
            subjects: string[];
        };
        planLegacyDisplayPreview: (sdk: Sdk, html: string, css?: string, faq?: {
            singleOpen: boolean;
            initialVisible?: number;
            moreText?: string;
            lessText?: string;
            resultShowingText?: string;
            resultTotalText?: string;
        }, controls?: {
            review?: {
                routes: string[];
                names: string[];
                tabs: {
                    collectionRoute?: string;
                    keywords?: string;
                }[];
            };
            kind: "reviews" | "media" | "tools" | "products" | "rail" | "form" | "directory" | "notice" | "copy";
            slides?: readonly JsonObject[];
            intervalMs?: number;
            rootStyle?: string;
            managedWidths?: boolean;
            directory?: {
                rows: readonly {
                    title: string;
                    category: string;
                    url: string;
                }[];
                pageSize: number;
            };
            messages?: readonly string[];
        }) => {
            css: string;
            binding: ComponentBinding;
            markup: string;
            params: JsonObject;
            settingFields: Record<string, SettingField>;
            mode: "slides" | "cards" | "panel" | "directory" | "document" | "ticker" | "watermark";
            blocked: string[];
            localLinks: {
                [k: string]: string;
            };
            enabled: boolean;
            intervalMs: number;
            mobileMax: number;
            pixelsPerSecond: number;
            backToTop: boolean;
            subjects: string[];
        };
        bindLegacyPreview: (root: HTMLElement, sdk: Sdk, plan: ReturnType<(input: {
            mode: "cards" | "slides" | "panel" | "directory" | "document" | "ticker" | "watermark";
            heading?: string;
            intro?: string;
            rows?: readonly {
                title?: string;
                text?: string;
                image?: string;
                mobileImage?: string;
                alt?: string;
                label?: string;
                link?: string;
                category?: string;
                secondaryLabel?: string;
                secondaryLink?: string;
                accent?: string;
            }[];
            html?: string;
            intervalMs?: number;
            initiallyOpen?: boolean;
            enabled?: boolean;
            backToTop?: boolean;
            subjects?: readonly string[];
            mobileMax?: number;
            pixelsPerSecond?: number;
            questions?: readonly {
                question: string;
                answer: string;
            }[];
        }) => {
            binding: ComponentBinding;
            markup: string;
            params: JsonObject;
            settingFields: Record<string, SettingField>;
            mode: "slides" | "cards" | "panel" | "directory" | "document" | "ticker" | "watermark";
            blocked: string[];
            localLinks: {
                [k: string]: string;
            };
            enabled: boolean;
            intervalMs: number;
            mobileMax: number;
            pixelsPerSecond: number;
            backToTop: boolean;
            subjects: string[];
        }>, signal: AbortSignal) => () => void;
        planLegacyStructure: (binding: ComponentBinding, html: string, fields: Record<string, SettingField>, scripted: boolean, params?: Readonly<JsonObject>) => {
            binding: ComponentBinding;
            markup: string;
            mapped: string[];
            fallback: string[];
            ambiguous: string[];
            settings: string[];
            inferred: string[];
            rows: number;
            disclosures: number;
            textNodes: number;
            skipped: number;
            scripted: boolean;
            discarded: boolean;
            review: boolean;
        };
        planLegacyCapabilities: (binding: ComponentBinding, candidates: readonly BindingCapability[], evidence: Partial<Record<BindingCapability, "rating" | "resend45" | "resend60" | "receipt" | "promo" | "offers" | "gift" | "coupon" | "couponActivities" | "pendingReviews" | "orderReview">>, params?: JsonObject) => {
            binding: {
                capabilities: BindingCapability[];
                uiScript?: string;
                category: "core";
                type: "product.detail" | Exclude<keyof typeof bindingAssets, "checkout-one">;
                layout?: "elements";
            } | {
                capabilities: BindingCapability[];
                uiScript?: string;
                category: "display" | "enhancement";
                type: null;
            };
            plans: ({
                use: "resend45" | "resend60";
                afterSuccessSeconds: number;
                interaction?: undefined;
                discountId?: undefined;
                fallbackCode?: undefined;
                visible?: undefined;
                discountIds?: undefined;
                giftRoute?: undefined;
                requiresQuote?: undefined;
                checkoutActivities?: undefined;
                scope?: undefined;
                skipPreview?: undefined;
                key: BindingCapability;
            } | {
                use: "receipt";
                interaction: {
                    kind: "receipt";
                    carousel: boolean;
                };
                afterSuccessSeconds?: undefined;
                discountId?: undefined;
                fallbackCode?: undefined;
                visible?: undefined;
                discountIds?: undefined;
                giftRoute?: undefined;
                requiresQuote?: undefined;
                checkoutActivities?: undefined;
                scope?: undefined;
                skipPreview?: undefined;
                key: BindingCapability;
            } | {
                use: "promo";
                discountId: string;
                fallbackCode: string;
                visible: boolean;
                afterSuccessSeconds?: undefined;
                interaction?: undefined;
                discountIds?: undefined;
                giftRoute?: undefined;
                requiresQuote?: undefined;
                checkoutActivities?: undefined;
                scope?: undefined;
                skipPreview?: undefined;
                key: BindingCapability;
            } | {
                use: "offers";
                discountIds: string[];
                afterSuccessSeconds?: undefined;
                interaction?: undefined;
                discountId?: undefined;
                fallbackCode?: undefined;
                visible?: undefined;
                giftRoute?: undefined;
                requiresQuote?: undefined;
                checkoutActivities?: undefined;
                scope?: undefined;
                skipPreview?: undefined;
                key: BindingCapability;
            } | {
                use: "gift";
                giftRoute: string;
                requiresQuote: boolean;
                afterSuccessSeconds?: undefined;
                interaction?: undefined;
                discountId?: undefined;
                fallbackCode?: undefined;
                visible?: undefined;
                discountIds?: undefined;
                checkoutActivities?: undefined;
                scope?: undefined;
                skipPreview?: undefined;
                key: BindingCapability;
            } | {
                use: "coupon" | "couponActivities";
                requiresQuote: boolean;
                checkoutActivities: boolean;
                afterSuccessSeconds?: undefined;
                interaction?: undefined;
                discountId?: undefined;
                fallbackCode?: undefined;
                visible?: undefined;
                discountIds?: undefined;
                giftRoute?: undefined;
                scope?: undefined;
                skipPreview?: undefined;
                key: BindingCapability;
            } | {
                use: "rating";
                scope: "product";
                afterSuccessSeconds?: undefined;
                interaction?: undefined;
                discountId?: undefined;
                fallbackCode?: undefined;
                visible?: undefined;
                discountIds?: undefined;
                giftRoute?: undefined;
                requiresQuote?: undefined;
                checkoutActivities?: undefined;
                skipPreview?: undefined;
                key: BindingCapability;
            } | {
                use: "pendingReviews";
                scope: "accountOrders";
                skipPreview: boolean;
                afterSuccessSeconds?: undefined;
                interaction?: undefined;
                discountId?: undefined;
                fallbackCode?: undefined;
                visible?: undefined;
                discountIds?: undefined;
                giftRoute?: undefined;
                requiresQuote?: undefined;
                checkoutActivities?: undefined;
                key: BindingCapability;
            } | {
                use: "orderReview";
                scope: "currentOrder";
                afterSuccessSeconds?: undefined;
                interaction?: undefined;
                discountId?: undefined;
                fallbackCode?: undefined;
                visible?: undefined;
                discountIds?: undefined;
                giftRoute?: undefined;
                requiresQuote?: undefined;
                checkoutActivities?: undefined;
                skipPreview?: undefined;
                key: BindingCapability;
            })[];
            blocked: BindingCapability[];
        };
        planLegacyCarousel: (binding: ComponentBinding, params: Readonly<JsonObject>, source: {
            kind: "images";
            keys: readonly string[];
        } | {
            kind: "text";
            rows: readonly string[];
            intervalMs: number;
        } | {
            kind: "video";
            fallbackMs?: 0 | 4000 | 4500;
        } | {
            kind: "gallery" | "products" | "collections" | "receipt" | "timer" | "cards" | "embedded";
        }) => {
            binding: ComponentBinding;
            params: {
                slides: {
                    src: string;
                }[];
            };
            markup: string;
            review: boolean;
            interaction?: undefined;
        } | {
            binding: ComponentBinding;
            params: {
                [x: string]: unknown;
            };
            markup: string;
            review: boolean;
            interaction: {
                kind: "video";
                items: readonly JsonObject[];
                autoPlay: boolean;
                fallbackMs: 0 | 4000 | 4500;
            } | {
                kind: "collections";
                drag: boolean;
                autoplay: boolean;
                intervalMs: number;
                tilt?: boolean;
                imageTilt?: boolean;
            } | {
                kind: "receipt";
                carousel: boolean;
            } | {
                kind: "timer";
            } | undefined;
        };
        mountLegacyVideoPreview: (root: HTMLElement, sdk: Sdk, spec: Extract<{
            kind: "timer";
            trigger: HTMLElement;
            output: HTMLElement;
        } | {
            kind: "video";
            items: readonly JsonObject[];
            autoPlay: boolean;
            fallbackMs: 0 | 4000 | 4500;
        } | {
            kind: "collections";
            drag: boolean;
            autoplay: boolean;
            intervalMs: number;
            tilt?: boolean;
            imageTilt?: boolean;
        } | {
            kind: "receipt";
            carousel: boolean;
        }, {
            kind: "video";
        }>, signal: AbortSignal) => void;
        mountLegacyInteraction: (root: HTMLElement, spec: {
            kind: "timer";
            trigger: HTMLElement;
            output: HTMLElement;
        } | {
            kind: "video";
            items: readonly JsonObject[];
            autoPlay: boolean;
            fallbackMs: 0 | 4000 | 4500;
        } | {
            kind: "collections";
            drag: boolean;
            autoplay: boolean;
            intervalMs: number;
            tilt?: boolean;
            imageTilt?: boolean;
        } | {
            kind: "receipt";
            carousel: boolean;
        }, signal: AbortSignal) => {
            reset(): void;
        } | {
            reset?: undefined;
        };
        mount: (ctx: ComponentContext, binding: ComponentBinding, logicalPath?: string, fields?: Record<string, SettingField>) => Promise<void>;
    }>;
}
