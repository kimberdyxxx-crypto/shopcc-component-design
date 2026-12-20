// Generated from Java controllers by scripts/build.py. Do not edit.
namespace ShopccV2 {
  export type ApiCaller = <T = unknown>(operation: string, args?: ApiArguments, options?: RequestOptions) => Promise<T>;
  export interface ApiControllers {
    ArticleController: {
      /** GET /article/detail; storefront; Java: Result<Map<String, Object>> */
      detail<T = unknown>(args: { query: { "slug": string } }, options?: RequestOptions): Promise<T>;
      /** POST /article/page; storefront; Java: Result<Map<String, Object>> */
      page<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** GET /article/titles; storefront; Java: Result<List<Map<String, Object>>> */
      titles<T = unknown>(args?: {  }, options?: RequestOptions): Promise<T>;
    };
    AuthController: {
      /** POST /auth/send-code; storefront; Java: Result<Void> */
      sendCode<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /auth/verify-code; storefront; Java: Result<Map<String, Object>> */
      verifyCode<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /auth/register; storefront; Java: Result<Map<String, Object>> */
      register<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** GET /auth/me; storefront; Java: Result<Map<String, Object>> */
      me<T = unknown>(args?: {  }, options?: RequestOptions): Promise<T>;
    };
    BDomainProxyController: {
      /** ANY /payment-order/proxy-create; serverOnly; Java: ResponseEntity<byte[]> */
      proxy<T = Response>(args?: { body?: unknown; query?: JsonObject }, options?: RequestOptions): Promise<T>;
    };
    BlogController: {
      /** GET /blog/detail; storefront; Java: Result<Map<String, Object>> */
      detail<T = unknown>(args: { query: { "slug": string } }, options?: RequestOptions): Promise<T>;
      /** POST /blog/page; storefront; Java: Result<Map<String, Object>> */
      page<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** GET /blog/titles; storefront; Java: Result<List<Map<String, Object>>> */
      titles<T = unknown>(args?: {  }, options?: RequestOptions): Promise<T>;
    };
    BundleComboController: {
      /** GET /bundle-combo/detail; storefront; Java: Result<Map<String, Object>> */
      detail<T = unknown>(args: { query: { "routeName": string } }, options?: RequestOptions): Promise<T>;
    };
    BundleController: {
      /** GET /bundle/detail; storefront; Java: Result<Map<String, Object>> */
      detail<T = unknown>(args: { query: { "routeName": string } }, options?: RequestOptions): Promise<T>;
    };
    CartController: {
      /** GET /cart/get; storefront; Java: Result<List<CartVO>> */
      get<T = unknown>(args?: {  }, options?: RequestOptions): Promise<T>;
      /** POST /cart/add; storefront; Java: Result<Void> */
      add<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /cart/update; storefront; Java: Result<Void> */
      update<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /cart/remove; storefront; Java: Result<Void> */
      remove<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /cart/clear; storefront; Java: Result<Void> */
      clear<T = unknown>(args?: {  }, options?: RequestOptions): Promise<T>;
      /** POST /cart/merge; storefront; Java: Result<Void> */
      merge<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
    };
    CheckoutController: {
      /** GET /pre-checkout/get-checkout-url/{orderNo}; storefront; Java: Result<Map<String, Object>> */
      getCheckoutUrl<T = unknown>(args: { path: { "orderNo": string }; query?: { "recoveryKey"?: string } }, options?: RequestOptions): Promise<T>;
      /** GET /checkout/get-checkout-url/{orderNo}; storefront; Java: Result<Map<String, Object>> */
      getCheckoutUrlLegacy<T = unknown>(args: { path: { "orderNo": string }; query?: { "recoveryKey"?: string } }, options?: RequestOptions): Promise<T>;
      /** GET /pre-checkout/payment-urls/{paymentNo}; storefront; Java: Result<Map<String, String>> */
      getPaymentUrls<T = unknown>(args: { path: { "paymentNo": string } }, options?: RequestOptions): Promise<T>;
    };
    CollectionController: {
      /** POST /collection/list; storefront; Java: Result<List<CollectionVO>> */
      list<T = unknown>(args?: {  }, options?: RequestOptions): Promise<T>;
      /** GET /collection/detail; storefront; Java: Result<Map<String, Object>> */
      detail<T = unknown>(args: { query: { "routeName": string; "page"?: number; "size"?: number; "sortBy"?: string } }, options?: RequestOptions): Promise<T>;
    };
    CurrencyController: {
      /** GET /currency/shop; storefront; Java: Result<Map<String, Object>> */
      shopCurrencies<T = unknown>(args?: {  }, options?: RequestOptions): Promise<T>;
    };
    CustomerController: {
      /** GET /customer/profile; storefront; Java: Result<Map<String, Object>> */
      profile<T = unknown>(args?: {  }, options?: RequestOptions): Promise<T>;
      /** PUT /customer/profile; storefront; Java: Result<Void> */
      updateProfile<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** GET /customer/addresses; storefront; Java: Result<Map<String, Object>> */
      addresses<T = unknown>(args?: {  }, options?: RequestOptions): Promise<T>;
    };
    DiscountController: {
      /** POST /discount/apply; storefront; Java: Result<Map<String, Object>> */
      apply<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /discount/activity; storefront; Java: Result<Map<String, Object>> */
      activity<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /discount/product-activities; storefront; Java: Result<java.util.List<Map<String, Object>>> */
      productActivities<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /discount/checkout-activities; storefront; Java: Result<Map<String, Object>> */
      checkoutActivities<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
    };
    DomainController: {
      /** POST /domain/bind; admin; Java: Result<ShopDomain> */
      bind<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /domain/verify; admin; Java: Result<ShopDomain> */
      verify<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /domain/unbind; admin; Java: Result<Void> */
      unbind<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** GET /domain/list; admin; Java: Result<List<ShopDomain>> */
      list<T = unknown>(args?: {  }, options?: RequestOptions): Promise<T>;
    };
    DomainRoutingProofController: {
      /** GET /storefront-v2/domain-routing-proof/{token}; storefront; Java: ResponseEntity<String> */
      proof<T = unknown>(args: { path: { "token": string } }, options?: RequestOptions): Promise<T>;
    };
    EmailController: {
      /** POST /email/send; admin; Java: Result<Map<String, String>> */
      send<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** GET /email/setting/list; admin; Java: Result<List<Map<String, Object>>> */
      settingList<T = unknown>(args?: {  }, options?: RequestOptions): Promise<T>;
      /** POST /email/setting/toggle; admin; Java: Result<Void> */
      settingToggle<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /email/setting/batch; admin; Java: Result<Void> */
      settingBatch<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /email/record/list; admin; Java: Result<Map<String, Object>> */
      recordList<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
    };
    EmailEntryController: {
      /** POST /event/email-entry; storefront; Java: Result<Void> */
      record<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
    };
    EmailOpenController: {
      /** GET /event/email-open/{token}.gif; storefront; Java: ResponseEntity<byte[]> */
      image<T = Response>(args: { path: { "token": string }; headers?: { "User-Agent"?: string } }, options?: RequestOptions): Promise<T>;
      /** HEAD /event/email-open/{token}.gif; storefront; Java: ResponseEntity<byte[]> */
      head<T = Response>(args: { path: { "token": string } }, options?: RequestOptions): Promise<T>;
    };
    EmailTemplateController: {
      /** GET /email-template/list; admin; Java: Result<List<SysEmailTemplate>> */
      list<T = unknown>(args?: {  }, options?: RequestOptions): Promise<T>;
      /** GET /email-template/get; admin; Java: Result<SysEmailTemplate> */
      get<T = unknown>(args: { query: { "code": string } }, options?: RequestOptions): Promise<T>;
      /** POST /email-template/save; admin; Java: Result<SysEmailTemplate> */
      save<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /email-template/delete; admin; Java: Result<Void> */
      delete<T = unknown>(args: { query: { "id": string } }, options?: RequestOptions): Promise<T>;
    };
    EventController: {
      /** POST /event/track; storefront; Java: Result<Void> */
      track<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /event/track-batch; storefront; Java: Result<Void> */
      trackBatch<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** GET /event/realtime; admin; Java: Result<Map<String, Object>> */
      realtime<T = unknown>(args?: { query?: { "domain"?: string; "minutes"?: number } }, options?: RequestOptions): Promise<T>;
      /** GET /event/recent-products; admin; Java: Result<List<String>> */
      recentProducts<T = unknown>(args?: { query?: { "type"?: string; "domain"?: string; "limit"?: number } }, options?: RequestOptions): Promise<T>;
      /** GET /event/recent-pages; admin; Java: Result<java.util.List<Map<String, Object>>> */
      recentPages<T = unknown>(args?: { query?: { "domain"?: string; "limit"?: number } }, options?: RequestOptions): Promise<T>;
      /** GET /event/recent-collections; admin; Java: Result<java.util.List<Map<String, Object>>> */
      recentCollections<T = unknown>(args?: { query?: { "domain"?: string; "limit"?: number } }, options?: RequestOptions): Promise<T>;
      /** GET /event/today-funnel; admin; Java: Result<Map<String, Object>> */
      todayFunnel<T = unknown>(args?: { query?: { "domain"?: string } }, options?: RequestOptions): Promise<T>;
      /** GET /event/funnel-detail; admin; Java: Result<Map<String, Object>> */
      funnelDetail<T = unknown>(args?: { query?: { "start"?: string; "end"?: string; "source"?: string; "domain"?: string } }, options?: RequestOptions): Promise<T>;
      /** GET /event/funnel; admin; Java: Result<List<FunnelStage>> */
      funnel<T = unknown>(args?: { query?: { "start"?: string; "end"?: string } }, options?: RequestOptions): Promise<T>;
    };
    FreePayProxyController: {
      /** ANY /f/**; storefront; Java: ResponseEntity<byte[]> */
      proxy<T = Response>(args?: { path?: { "path"?: string }; body?: unknown; query?: JsonObject }, options?: RequestOptions): Promise<T>;
    };
    GuestMessageController: {
      /** POST /guest-message; storefront; Java: Result<Map<String, String>> */
      submit<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /guest-message/images; storefront; Java: Result<Map<String, String>> */
      image<T = unknown>(args: { body: FormData }, options?: RequestOptions): Promise<T>;
    };
    InsuranceProxyController: {
      /** POST /proxy/insurance/calc-price; storefront; Java: Result<Map<String, Object>> */
      calcPrice<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
    };
    MediaController: {
      /** POST /media/upload; admin; Java: Result<UploadVO> */
      upload<T = unknown>(args: { query?: { "name"?: string }; body: FormData }, options?: RequestOptions): Promise<T>;
      /** POST /media/page; admin; Java: Result<Map<String, Object>> */
      page<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** GET /media/{*filePath}; storefront; Java: ResponseEntity<Resource> */
      serve<T = Response>(args: { path: { "filePath": string } }, options?: RequestOptions): Promise<T>;
    };
    MenuNavigationController: {
      /** GET /shop-menu-navigation/list; storefront; Java: Result<List<MenuNavItemVO>> */
      list<T = unknown>(args?: {  }, options?: RequestOptions): Promise<T>;
      /** GET /shop-menu-navigation/get; storefront; Java: Result<Map<String, Object>> */
      get<T = unknown>(args: { query: { "id": string } }, options?: RequestOptions): Promise<T>;
    };
    NewsletterController: {
      /** POST /newsletter/subscribe; storefront; Java: Result<Map<String, String>> */
      subscribe<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** GET /newsletter/templates; storefront; Java: Result<List<Map<String, Object>>> */
      templates<T = unknown>(args?: {  }, options?: RequestOptions): Promise<T>;
    };
    OrderController: {
      /** POST /order/create; storefront; Java: Result<Map<String, Object>> */
      create<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /order/lead; storefront; Java: Result<Map<String, Object>> */
      createLead<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /order/lead/abandon; storefront; Java: Result<Void> */
      abandonLead<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /order/create-v2; storefront; Java: Result<Map<String, Object>> */
      createV2<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /order/virtual-create; storefront; Java: Result<Map<String, Object>> */
      virtualCreate<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** GET /order/detail; storefront; Java: Result<Map<String, Object>> */
      detail<T = unknown>(args: { query: { "id": string } }, options?: RequestOptions): Promise<T>;
      /** POST /order/list; storefront; Java: Result<Map<String, Object>> */
      list<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /order/cancel; storefront; Java: Result<Void> */
      cancel<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** GET /order/payment-result; storefront; Java: Result<Map<String, Object>> */
      paymentResult<T = unknown>(args: { query: { "orderNo": string } }, options?: RequestOptions): Promise<T>;
      /** GET /order/shipment; storefront; Java: Result<Map<String, Object>> */
      shipment<T = unknown>(args: { query: { "orderId": string } }, options?: RequestOptions): Promise<T>;
    };
    OrderRecoveryController: {
      /** GET /order-recovery/{orderNo}; storefront; Java: Result<OrderRecoveryService.RecoveryResult> */
      get<T = unknown>(args: { path: { "orderNo": string }; query: { "key": string } }, options?: RequestOptions): Promise<T>;
      /** POST /order-recovery/{orderNo}/continue; storefront; Java: Result<OrderRecoveryService.RecoveryResult> */
      continuePayment<T = unknown>(args: { path: { "orderNo": string }; query: { "key": string } }, options?: RequestOptions): Promise<T>;
    };
    PaymentController: {
      /** GET /payment/methods; storefront; Java: Result<List<Map<String, Object>>> */
      methods<T = unknown>(args?: {  }, options?: RequestOptions): Promise<T>;
    };
    PaymentNotifyController: {
      /** POST /payment/freepay/notify; serverOnly; Java: Result<String> */
      notify<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
    };
    PaymentNotifyV2Controller: {
      /** POST /payment/yourpay/notify; serverOnly; Java: Result<String> */
      notify<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
    };
    PixelController: {
      /** GET /pixel/active; storefront; Java: Result<PixelConfigPublicVO> */
      active<T = unknown>(args?: { query?: { "pixelCode"?: string; "inviteCode"?: string; "platform"?: string } }, options?: RequestOptions): Promise<T>;
      /** POST /pixel/config/list; admin; Java: Result<List<ShopPixelConfig>> */
      list<T = unknown>(args?: {  }, options?: RequestOptions): Promise<T>;
      /** GET /pixel/config/get; admin; Java: Result<ShopPixelConfig> */
      get<T = unknown>(args: { query: { "id": string } }, options?: RequestOptions): Promise<T>;
      /** POST /pixel/config/save; admin; Java: Result<ShopPixelConfig> */
      save<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /pixel/config/delete; admin; Java: Result<Void> */
      delete<T = unknown>(args: { query: { "id": string } }, options?: RequestOptions): Promise<T>;
    };
    PluginController: {
      /** GET /plugin/enabled; storefront; Java: Result<List<ShopPlugin>> */
      getEnabled<T = unknown>(args?: {  }, options?: RequestOptions): Promise<T>;
      /** POST /plugin/list; admin; Java: Result<Map<String, Object>> */
      list<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /plugin/install; admin; Java: Result<Map<String, Object>> */
      install<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /plugin/upgrade; admin; Java: Result<Void> */
      upgrade<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /plugin/enable; admin; Java: Result<Void> */
      enable<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /plugin/disable; admin; Java: Result<Void> */
      disable<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /plugin/delete; admin; Java: Result<Void> */
      delete<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /plugin/save-config; admin; Java: Result<Void> */
      saveConfig<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** GET /plugin/recent-purchases/popup-data; storefront; Java: Result<List<Map<String, Object>>> */
      recentPurchasesPopupData<T = unknown>(args?: {  }, options?: RequestOptions): Promise<T>;
    };
    ProductController: {
      /** GET /product/list-all; storefront; Java: Result<Map<String, Object>> */
      listAll<T = unknown>(args?: {  }, options?: RequestOptions): Promise<T>;
      /** POST /product/page; storefront; Java: Result<Map<String, Object>> */
      page<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /product/list-page; storefront; Java: Result<Map<String, Object>> */
      listPage<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** GET /product/detail; storefront; Java: Result<ProductDetail> */
      detail<T = unknown>(args: { query: { "routeName": string } }, options?: RequestOptions): Promise<T>;
      /** POST /product/sku-batch; storefront; Java: Result<List<Map<String, Object>>> */
      skuBatch<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** GET /product/titles; storefront; Java: Result<List<Map<String, Object>>> */
      titles<T = unknown>(args?: {  }, options?: RequestOptions): Promise<T>;
      /** POST /product/increment-cart-count; storefront; Java: Result<Void> */
      incrementCartCount<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
    };
    ProductReviewController: {
      /** POST /review/page; storefront; Java: Result<Map<String, Object>> */
      page<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /review/all-page; storefront; Java: Result<Map<String, Object>> */
      allPage<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** GET /review/summary; storefront; Java: Result<ProductReviewService.Summary> */
      summary<T = unknown>(args: { query: { "productId": string } }, options?: RequestOptions): Promise<T>;
    };
    ProductTagController: {
      /** GET /tag/list; storefront; Java: Result<List<TagVO>> */
      list<T = unknown>(args?: {  }, options?: RequestOptions): Promise<T>;
    };
    SeoController: {
      /** GET /robots.txt; storefront; Java: String */
      robots<T = Response>(args?: {  }, options?: RequestOptions): Promise<T>;
      /** GET /sitemap.xml; storefront; Java: String */
      sitemap<T = Response>(args?: {  }, options?: RequestOptions): Promise<T>;
    };
    SeoHeadController: {
      /** GET /seo/head; storefront; Java: ResponseEntity<String> */
      headSeoHead<T = Response>(args?: {  }, options?: RequestOptions): Promise<T>;
      /** GET /seo/head/**; storefront; Java: ResponseEntity<String> */
      headSeoHeadPath<T = Response>(args?: { path?: { "path"?: string } }, options?: RequestOptions): Promise<T>;
    };
    ShippingController: {
      /** GET /shipping/methods; storefront; Java: Result<List<ShippingMethod>> */
      methods<T = unknown>(args?: {  }, options?: RequestOptions): Promise<T>;
    };
    ShopBlockPresetController: {
      /** GET /shop-block-preset/getById; admin; Java: Result<ShopBlockPreset> */
      getById<T = unknown>(args: { query: { "id": string; "decorationId"?: string; "type"?: number; "typeId"?: string } }, options?: RequestOptions): Promise<T>;
      /** POST /shop-block-preset/listByShop; admin; Java: Result<List<ShopBlockPreset>> */
      listByShop<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /shop-block-preset/save; admin; Java: Result<SaveResp> */
      save<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /shop-block-preset/delete; admin; Java: Result<Void> */
      delete<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
    };
    ShopController: {
      /** GET /shop/info; storefront; Java: Result<Map<String, Object>> */
      info<T = unknown>(args?: {  }, options?: RequestOptions): Promise<T>;
    };
    ShopDomainManagementController: {
      /** POST /storefront-v2/workspace/domains/api; storefront; Java: ResponseEntity<?> */
      call<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
    };
    ShopPageConfigController: {
      /** GET /shop-page-config/getAllRoute; admin; Java: Result<List<RouteVO>> */
      getAllRoute<T = unknown>(args?: { query?: { "templateId"?: string; "decorationId"?: string } }, options?: RequestOptions): Promise<T>;
      /** POST /shop-page-config/getTheme; admin; Java: Result<ShopPageConfig> */
      getTheme<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /shop-page-config/saveTheme; admin; Java: Result<Void> */
      saveTheme<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /shop-page-config/create; admin; Java: Result<RouteVO> */
      create<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /shop-page-config/create-product-page; admin; Java: Result<RouteVO> */
      createProductPage<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /shop-page-config/restore-product-page; admin; Java: Result<Void> */
      restoreProductPage<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /shop-page-config/create-collection-page; admin; Java: Result<RouteVO> */
      createCollectionPage<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /shop-page-config/restore-collection-page; admin; Java: Result<Void> */
      restoreCollectionPage<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /shop-page-config/delete; admin; Java: Result<Void> */
      delete<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /shop-page-config/validateEditToken; admin; Java: Result<TokenValidationVO> */
      validateEditToken<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
    };
    ShopSeoConfigController: {
      /** GET /shop-seo-config/get; storefront; Java: Result<ShopSeoConfig> */
      get<T = unknown>(args: { query: { "targetType": string; "targetId"?: string } }, options?: RequestOptions): Promise<T>;
    };
    SysConfigController: {
      /** GET /sys-config/all; admin; Java: Result<Map<String, String>> */
      all<T = unknown>(args?: {  }, options?: RequestOptions): Promise<T>;
      /** GET /sys-config/get; admin; Java: Result<String> */
      get<T = unknown>(args: { query: { "key": string } }, options?: RequestOptions): Promise<T>;
    };
    SysPluginController: {
      /** POST /sys-plugin/list; admin; Java: Result<Map<String, Object>> */
      list<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** GET /sys-plugin/detail; admin; Java: Result<SysPlugin> */
      detail<T = unknown>(args: { query: { "id": string } }, options?: RequestOptions): Promise<T>;
      /** POST /sys-plugin/save; admin; Java: Result<Map<String, Object>> */
      save<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /sys-plugin/delete; admin; Java: Result<Void> */
      delete<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
    };
    SysTemplateController: {
      /** POST /sys-template/create; admin; Java: Result<String> */
      create<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /sys-template/setStatus; admin; Java: Result<Void> */
      setStatus<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** GET /sys-template/get; admin; Java: Result<SysTemplate> */
      get<T = unknown>(args: { query: { "id": string } }, options?: RequestOptions): Promise<T>;
    };
    SysTextTemplateController: {
      /** GET /sys-text-template/list; admin; Java: Result<List<SysTextTemplate>> */
      list<T = unknown>(args?: {  }, options?: RequestOptions): Promise<T>;
      /** GET /sys-text-template/get; admin; Java: Result<SysTextTemplate> */
      get<T = unknown>(args: { query: { "code": string } }, options?: RequestOptions): Promise<T>;
      /** POST /sys-text-template/save; admin; Java: Result<SysTextTemplate> */
      save<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /sys-text-template/delete; admin; Java: Result<Void> */
      delete<T = unknown>(args: { query: { "id": string } }, options?: RequestOptions): Promise<T>;
    };
    TemplatePageController: {
      /** POST /template-page/saveTheme; admin; Java: Result<Void> */
      saveTheme<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /template-page/create; admin; Java: Result<Long> */
      create<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /template-page/delete; admin; Java: Result<Void> */
      delete<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
    };
    VirtualOrderController: {
      /** ANY /virtual_order; serverOnly; Java: ResponseEntity<byte[]> */
      create<T = Response>(args?: { body?: unknown; query?: JsonObject }, options?: RequestOptions): Promise<T>;
      /** ANY /yourpay/webhook; serverOnly; Java: ResponseEntity<byte[]> */
      webhook<T = Response>(args?: { body?: unknown; query?: JsonObject }, options?: RequestOptions): Promise<T>;
    };
    StorefrontV2Controller: {
      /** GET /page-v2; serverOnly; Java: ResponseEntity<String> */
      pagePageV2<T = Response>(args?: {  }, options?: RequestOptions): Promise<T>;
      /** GET /page-v2/{*path}; serverOnly; Java: ResponseEntity<String> */
      pagePageV2Pathpath<T = Response>(args?: {  }, options?: RequestOptions): Promise<T>;
    };
    StorefrontV2EditorController: {
      /** GET /storefront-v2/editor-bridge; serverOnly; Java: ResponseEntity<String> */
      bridge<T = Response>(args?: {  }, options?: RequestOptions): Promise<T>;
      /** POST /page-v2; serverOnly; Java: ResponseEntity<String> */
      previewPageV2<T = Response>(args: { query: { "previewTicket": string } }, options?: RequestOptions): Promise<T>;
      /** POST /page-v2/{*path}; serverOnly; Java: ResponseEntity<String> */
      previewPageV2Pathpath<T = Response>(args: { query: { "previewTicket": string } }, options?: RequestOptions): Promise<T>;
    };
    StorefrontV2ManagementController: {
      /** GET /shop-page-config-v2/list; admin; Java: Result<?> */
      listShopPageConfigV2List<T = unknown>(args?: { query?: { "decorationId"?: string } }, options?: RequestOptions): Promise<T>;
      /** GET /shop-page-component/list; admin; Java: Result<?> */
      listShopPageComponentList<T = unknown>(args?: { query?: { "decorationId"?: string } }, options?: RequestOptions): Promise<T>;
      /** GET /shop-page-config-v2/get; admin; Java: Result<?> */
      getShopPageConfigV2Get<T = unknown>(args: { query: { "id": string; "decorationId"?: string; "componentSource"?: string } }, options?: RequestOptions): Promise<T>;
      /** GET /shop-page-component/get; admin; Java: Result<?> */
      getShopPageComponentGet<T = unknown>(args: { query: { "id": string; "decorationId"?: string; "componentSource"?: string } }, options?: RequestOptions): Promise<T>;
      /** POST /shop-page-config-v2/save; admin; Java: Result<?> */
      savePage<T = unknown>(args: { query?: { "decorationId"?: string }; body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /shop-page-component/save; admin; Java: Result<?> */
      saveComponent<T = unknown>(args: { query?: { "decorationId"?: string }; body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /shop-page-config-v2/publish-batch; admin; Java: Result<?> */
      publishBatch<T = unknown>(args: { query?: { "decorationId"?: string }; body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /shop-page-config-v2/publish; admin; Java: Result<?> */
      pageActionShopPageConfigV2Publish<T = unknown>(args: { query?: { "decorationId"?: string }; body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /shop-page-config-v2/rollback; admin; Java: Result<?> */
      pageActionShopPageConfigV2Rollback<T = unknown>(args: { query?: { "decorationId"?: string }; body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /shop-page-config-v2/disable; admin; Java: Result<?> */
      pageActionShopPageConfigV2Disable<T = unknown>(args: { query?: { "decorationId"?: string }; body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /shop-page-config-v2/delete; admin; Java: Result<?> */
      pageActionShopPageConfigV2Delete<T = unknown>(args: { query?: { "decorationId"?: string }; body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /shop-page-component/publish; admin; Java: Result<?> */
      componentActionShopPageComponentPublish<T = unknown>(args: { query?: { "decorationId"?: string }; body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /shop-page-component/disable; admin; Java: Result<?> */
      componentActionShopPageComponentDisable<T = unknown>(args: { query?: { "decorationId"?: string }; body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /shop-page-component/delete; admin; Java: Result<?> */
      componentActionShopPageComponentDelete<T = unknown>(args: { query?: { "decorationId"?: string }; body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /shop-page-config-v2/preview-token; admin; Java: ResponseEntity<Result<?>> */
      preview<T = unknown>(args: { query?: { "decorationId"?: string }; body: unknown }, options?: RequestOptions): Promise<T>;
    };
    StorefrontV2WorkspaceController: {
      /** POST /storefront-v2/editor-entry; serverOnly; Java: ResponseEntity<?> */
      entry<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /storefront-v2/workspace/open; serverOnly; Java: ResponseEntity<Void> */
      open<T = Response>(args: { query: { "exchangeTicket": string } }, options?: RequestOptions): Promise<T>;
      /** GET /; serverOnly; Java: ResponseEntity<?> */
      frontendWorkspace<T = unknown>(args?: { query?: { "token"?: string; "decorationId"?: string; "storeOrigin"?: string; "publicPath"?: string } }, options?: RequestOptions): Promise<T>;
      /** GET /storefront-v2/workspace; serverOnly; Java: ResponseEntity<?> */
      workspace<T = Response>(args?: { query?: { "token"?: string; "decorationId"?: string; "storeOrigin"?: string; "publicPath"?: string } }, options?: RequestOptions): Promise<T>;
      /** GET /storefront-v2/workspace/resume; serverOnly; Java: ResponseEntity<String> */
      resume<T = Response>(args: { query: { "storeOrigin": string; "publicPath": string; "decorationId"?: string } }, options?: RequestOptions): Promise<T>;
      /** POST /storefront-v2/workspace/api; serverOnly; Java: ResponseEntity<?> */
      call<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /storefront-v2/workspace/media; serverOnly; Java: ResponseEntity<?> */
      upload<T = unknown>(args: { query: { "file": string } }, options?: RequestOptions): Promise<T>;
    };
    CountryController: {
      /** GET /country/list; storefront; Java: Result<List<CountryOption>> */
      list<T = unknown>(args?: {  }, options?: RequestOptions): Promise<T>;
      /** GET /country/states; storefront; Java: Result<List<StateOption>> */
      states<T = unknown>(args: { query: { "country": string; "query"?: string; "limit"?: number } }, options?: RequestOptions): Promise<T>;
      /** GET /country/cities; storefront; Java: Result<List<CityOption>> */
      cities<T = unknown>(args: { query: { "country": string; "stateId"?: string; "query": string; "limit"?: number } }, options?: RequestOptions): Promise<T>;
    };
    StorefrontV2ProductConfigController: {
      /** GET /storefront-v2/product-config; storefront; Java: Result<Object> */
      get<T = unknown>(args: { query: { "decorationId"?: string; "productId"?: string; "routeName"?: string; "configKey": string; "schemaVersion": number } }, options?: RequestOptions): Promise<T>;
    };
    ReviewV2Controller: {
      /** GET /review/v2/order; storefront; Java: Result<Map<String,Object>> */
      order<T = unknown>(args: { query: { "orderId": string } }, options?: RequestOptions): Promise<T>;
      /** GET /review/v2/orders; storefront; Java: Result<Map<String,Object>> */
      orders<T = unknown>(args: { query: { "orderIds": string } }, options?: RequestOptions): Promise<T>;
      /** POST /review/v2/submit; storefront; Java: Result<Map<String,Object>> */
      submit<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /review/v2/remove; storefront; Rust: {reviewId: string, deleted: true} */
      remove<T = unknown>(args: { body: unknown }, options?: RequestOptions): Promise<T>;
      /** POST /review/v2/photos; storefront; Java: Result<Map<String,Object>> */
      photos<T = unknown>(args: { query: { "orderId": string } }, options?: RequestOptions): Promise<T>;
      /** GET /review/v2/page; storefront; Java: Result<Map<String,Object>> */
      page<T = unknown>(args: { query: { "productId": string; "page"?: number; "size"?: number; "rating"?: number; "photosOnly"?: boolean } }, options?: RequestOptions): Promise<T>;
      /** GET /review/v2/summary; storefront; Java: Result<Map<String,Object>> */
      summary<T = unknown>(args: { query: { "productId": string } }, options?: RequestOptions): Promise<T>;
    };
  }
  export function createApiControllers(call: ApiCaller): ApiControllers {
    return {
      ArticleController: {
        detail: <T = unknown>(args: { query: { "slug": string } }, options?: RequestOptions) => call<T>("ArticleController.detail", args, options),
        page: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("ArticleController.page", args, options),
        titles: <T = unknown>(args: {  } = {}, options?: RequestOptions) => call<T>("ArticleController.titles", args, options),
      },
      AuthController: {
        sendCode: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("AuthController.sendCode", args, options),
        verifyCode: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("AuthController.verifyCode", args, options),
        register: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("AuthController.register", args, options),
        me: <T = unknown>(args: {  } = {}, options?: RequestOptions) => call<T>("AuthController.me", args, options),
      },
      BDomainProxyController: {
        proxy: <T = Response>(args: { body?: unknown; query?: JsonObject } = {}, options?: RequestOptions) => call<T>("BDomainProxyController.proxy", args, options),
      },
      BlogController: {
        detail: <T = unknown>(args: { query: { "slug": string } }, options?: RequestOptions) => call<T>("BlogController.detail", args, options),
        page: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("BlogController.page", args, options),
        titles: <T = unknown>(args: {  } = {}, options?: RequestOptions) => call<T>("BlogController.titles", args, options),
      },
      BundleComboController: {
        detail: <T = unknown>(args: { query: { "routeName": string } }, options?: RequestOptions) => call<T>("BundleComboController.detail", args, options),
      },
      BundleController: {
        detail: <T = unknown>(args: { query: { "routeName": string } }, options?: RequestOptions) => call<T>("BundleController.detail", args, options),
      },
      CartController: {
        get: <T = unknown>(args: {  } = {}, options?: RequestOptions) => call<T>("CartController.get", args, options),
        add: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("CartController.add", args, options),
        update: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("CartController.update", args, options),
        remove: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("CartController.remove", args, options),
        clear: <T = unknown>(args: {  } = {}, options?: RequestOptions) => call<T>("CartController.clear", args, options),
        merge: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("CartController.merge", args, options),
      },
      CheckoutController: {
        getCheckoutUrl: <T = unknown>(args: { path: { "orderNo": string }; query?: { "recoveryKey"?: string } }, options?: RequestOptions) => call<T>("CheckoutController.getCheckoutUrl", args, options),
        getCheckoutUrlLegacy: <T = unknown>(args: { path: { "orderNo": string }; query?: { "recoveryKey"?: string } }, options?: RequestOptions) => call<T>("CheckoutController.getCheckoutUrlLegacy", args, options),
        getPaymentUrls: <T = unknown>(args: { path: { "paymentNo": string } }, options?: RequestOptions) => call<T>("CheckoutController.getPaymentUrls", args, options),
      },
      CollectionController: {
        list: <T = unknown>(args: {  } = {}, options?: RequestOptions) => call<T>("CollectionController.list", args, options),
        detail: <T = unknown>(args: { query: { "routeName": string; "page"?: number; "size"?: number; "sortBy"?: string } }, options?: RequestOptions) => call<T>("CollectionController.detail", args, options),
      },
      CurrencyController: {
        shopCurrencies: <T = unknown>(args: {  } = {}, options?: RequestOptions) => call<T>("CurrencyController.shopCurrencies", args, options),
      },
      CustomerController: {
        profile: <T = unknown>(args: {  } = {}, options?: RequestOptions) => call<T>("CustomerController.profile", args, options),
        updateProfile: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("CustomerController.updateProfile", args, options),
        addresses: <T = unknown>(args: {  } = {}, options?: RequestOptions) => call<T>("CustomerController.addresses", args, options),
      },
      DiscountController: {
        apply: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("DiscountController.apply", args, options),
        activity: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("DiscountController.activity", args, options),
        productActivities: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("DiscountController.productActivities", args, options),
        checkoutActivities: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("DiscountController.checkoutActivities", args, options),
      },
      DomainController: {
        bind: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("DomainController.bind", args, options),
        verify: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("DomainController.verify", args, options),
        unbind: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("DomainController.unbind", args, options),
        list: <T = unknown>(args: {  } = {}, options?: RequestOptions) => call<T>("DomainController.list", args, options),
      },
      DomainRoutingProofController: {
        proof: <T = unknown>(args: { path: { "token": string } }, options?: RequestOptions) => call<T>("DomainRoutingProofController.proof", args, options),
      },
      EmailController: {
        send: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("EmailController.send", args, options),
        settingList: <T = unknown>(args: {  } = {}, options?: RequestOptions) => call<T>("EmailController.settingList", args, options),
        settingToggle: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("EmailController.settingToggle", args, options),
        settingBatch: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("EmailController.settingBatch", args, options),
        recordList: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("EmailController.recordList", args, options),
      },
      EmailEntryController: {
        record: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("EmailEntryController.record", args, options),
      },
      EmailOpenController: {
        image: <T = Response>(args: { path: { "token": string }; headers?: { "User-Agent"?: string } }, options?: RequestOptions) => call<T>("EmailOpenController.image", args, options),
        head: <T = Response>(args: { path: { "token": string } }, options?: RequestOptions) => call<T>("EmailOpenController.head", args, options),
      },
      EmailTemplateController: {
        list: <T = unknown>(args: {  } = {}, options?: RequestOptions) => call<T>("EmailTemplateController.list", args, options),
        get: <T = unknown>(args: { query: { "code": string } }, options?: RequestOptions) => call<T>("EmailTemplateController.get", args, options),
        save: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("EmailTemplateController.save", args, options),
        delete: <T = unknown>(args: { query: { "id": string } }, options?: RequestOptions) => call<T>("EmailTemplateController.delete", args, options),
      },
      EventController: {
        track: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("EventController.track", args, options),
        trackBatch: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("EventController.trackBatch", args, options),
        realtime: <T = unknown>(args: { query?: { "domain"?: string; "minutes"?: number } } = {}, options?: RequestOptions) => call<T>("EventController.realtime", args, options),
        recentProducts: <T = unknown>(args: { query?: { "type"?: string; "domain"?: string; "limit"?: number } } = {}, options?: RequestOptions) => call<T>("EventController.recentProducts", args, options),
        recentPages: <T = unknown>(args: { query?: { "domain"?: string; "limit"?: number } } = {}, options?: RequestOptions) => call<T>("EventController.recentPages", args, options),
        recentCollections: <T = unknown>(args: { query?: { "domain"?: string; "limit"?: number } } = {}, options?: RequestOptions) => call<T>("EventController.recentCollections", args, options),
        todayFunnel: <T = unknown>(args: { query?: { "domain"?: string } } = {}, options?: RequestOptions) => call<T>("EventController.todayFunnel", args, options),
        funnelDetail: <T = unknown>(args: { query?: { "start"?: string; "end"?: string; "source"?: string; "domain"?: string } } = {}, options?: RequestOptions) => call<T>("EventController.funnelDetail", args, options),
        funnel: <T = unknown>(args: { query?: { "start"?: string; "end"?: string } } = {}, options?: RequestOptions) => call<T>("EventController.funnel", args, options),
      },
      FreePayProxyController: {
        proxy: <T = Response>(args: { path?: { "path"?: string }; body?: unknown; query?: JsonObject } = {}, options?: RequestOptions) => call<T>("FreePayProxyController.proxy", args, options),
      },
      GuestMessageController: {
        submit: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("GuestMessageController.submit", args, options),
        image: <T = unknown>(args: { body: FormData }, options?: RequestOptions) => call<T>("GuestMessageController.image", args, options),
      },
      InsuranceProxyController: {
        calcPrice: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("InsuranceProxyController.calcPrice", args, options),
      },
      MediaController: {
        upload: <T = unknown>(args: { query?: { "name"?: string }; body: FormData }, options?: RequestOptions) => call<T>("MediaController.upload", args, options),
        page: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("MediaController.page", args, options),
        serve: <T = Response>(args: { path: { "filePath": string } }, options?: RequestOptions) => call<T>("MediaController.serve", args, options),
      },
      MenuNavigationController: {
        list: <T = unknown>(args: {  } = {}, options?: RequestOptions) => call<T>("MenuNavigationController.list", args, options),
        get: <T = unknown>(args: { query: { "id": string } }, options?: RequestOptions) => call<T>("MenuNavigationController.get", args, options),
      },
      NewsletterController: {
        subscribe: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("NewsletterController.subscribe", args, options),
        templates: <T = unknown>(args: {  } = {}, options?: RequestOptions) => call<T>("NewsletterController.templates", args, options),
      },
      OrderController: {
        create: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("OrderController.create", args, options),
        createLead: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("OrderController.createLead", args, options),
        abandonLead: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("OrderController.abandonLead", args, options),
        createV2: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("OrderController.createV2", args, options),
        virtualCreate: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("OrderController.virtualCreate", args, options),
        detail: <T = unknown>(args: { query: { "id": string } }, options?: RequestOptions) => call<T>("OrderController.detail", args, options),
        list: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("OrderController.list", args, options),
        cancel: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("OrderController.cancel", args, options),
        paymentResult: <T = unknown>(args: { query: { "orderNo": string } }, options?: RequestOptions) => call<T>("OrderController.paymentResult", args, options),
        shipment: <T = unknown>(args: { query: { "orderId": string } }, options?: RequestOptions) => call<T>("OrderController.shipment", args, options),
      },
      OrderRecoveryController: {
        get: <T = unknown>(args: { path: { "orderNo": string }; query: { "key": string } }, options?: RequestOptions) => call<T>("OrderRecoveryController.get", args, options),
        continuePayment: <T = unknown>(args: { path: { "orderNo": string }; query: { "key": string } }, options?: RequestOptions) => call<T>("OrderRecoveryController.continuePayment", args, options),
      },
      PaymentController: {
        methods: <T = unknown>(args: {  } = {}, options?: RequestOptions) => call<T>("PaymentController.methods", args, options),
      },
      PaymentNotifyController: {
        notify: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("PaymentNotifyController.notify", args, options),
      },
      PaymentNotifyV2Controller: {
        notify: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("PaymentNotifyV2Controller.notify", args, options),
      },
      PixelController: {
        active: <T = unknown>(args: { query?: { "pixelCode"?: string; "inviteCode"?: string; "platform"?: string } } = {}, options?: RequestOptions) => call<T>("PixelController.active", args, options),
        list: <T = unknown>(args: {  } = {}, options?: RequestOptions) => call<T>("PixelController.list", args, options),
        get: <T = unknown>(args: { query: { "id": string } }, options?: RequestOptions) => call<T>("PixelController.get", args, options),
        save: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("PixelController.save", args, options),
        delete: <T = unknown>(args: { query: { "id": string } }, options?: RequestOptions) => call<T>("PixelController.delete", args, options),
      },
      PluginController: {
        getEnabled: <T = unknown>(args: {  } = {}, options?: RequestOptions) => call<T>("PluginController.getEnabled", args, options),
        list: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("PluginController.list", args, options),
        install: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("PluginController.install", args, options),
        upgrade: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("PluginController.upgrade", args, options),
        enable: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("PluginController.enable", args, options),
        disable: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("PluginController.disable", args, options),
        delete: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("PluginController.delete", args, options),
        saveConfig: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("PluginController.saveConfig", args, options),
        recentPurchasesPopupData: <T = unknown>(args: {  } = {}, options?: RequestOptions) => call<T>("PluginController.recentPurchasesPopupData", args, options),
      },
      ProductController: {
        listAll: <T = unknown>(args: {  } = {}, options?: RequestOptions) => call<T>("ProductController.listAll", args, options),
        page: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("ProductController.page", args, options),
        listPage: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("ProductController.listPage", args, options),
        detail: <T = unknown>(args: { query: { "routeName": string } }, options?: RequestOptions) => call<T>("ProductController.detail", args, options),
        skuBatch: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("ProductController.skuBatch", args, options),
        titles: <T = unknown>(args: {  } = {}, options?: RequestOptions) => call<T>("ProductController.titles", args, options),
        incrementCartCount: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("ProductController.incrementCartCount", args, options),
      },
      ProductReviewController: {
        page: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("ProductReviewController.page", args, options),
        allPage: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("ProductReviewController.allPage", args, options),
        summary: <T = unknown>(args: { query: { "productId": string } }, options?: RequestOptions) => call<T>("ProductReviewController.summary", args, options),
      },
      ProductTagController: {
        list: <T = unknown>(args: {  } = {}, options?: RequestOptions) => call<T>("ProductTagController.list", args, options),
      },
      SeoController: {
        robots: <T = Response>(args: {  } = {}, options?: RequestOptions) => call<T>("SeoController.robots", args, options),
        sitemap: <T = Response>(args: {  } = {}, options?: RequestOptions) => call<T>("SeoController.sitemap", args, options),
      },
      SeoHeadController: {
        headSeoHead: <T = Response>(args: {  } = {}, options?: RequestOptions) => call<T>("SeoHeadController.head.seo.head", args, options),
        headSeoHeadPath: <T = Response>(args: { path?: { "path"?: string } } = {}, options?: RequestOptions) => call<T>("SeoHeadController.head.seo.head.path", args, options),
      },
      ShippingController: {
        methods: <T = unknown>(args: {  } = {}, options?: RequestOptions) => call<T>("ShippingController.methods", args, options),
      },
      ShopBlockPresetController: {
        getById: <T = unknown>(args: { query: { "id": string; "decorationId"?: string; "type"?: number; "typeId"?: string } }, options?: RequestOptions) => call<T>("ShopBlockPresetController.getById", args, options),
        listByShop: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("ShopBlockPresetController.listByShop", args, options),
        save: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("ShopBlockPresetController.save", args, options),
        delete: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("ShopBlockPresetController.delete", args, options),
      },
      ShopController: {
        info: <T = unknown>(args: {  } = {}, options?: RequestOptions) => call<T>("ShopController.info", args, options),
      },
      ShopDomainManagementController: {
        call: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("ShopDomainManagementController.call", args, options),
      },
      ShopPageConfigController: {
        getAllRoute: <T = unknown>(args: { query?: { "templateId"?: string; "decorationId"?: string } } = {}, options?: RequestOptions) => call<T>("ShopPageConfigController.getAllRoute", args, options),
        getTheme: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("ShopPageConfigController.getTheme", args, options),
        saveTheme: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("ShopPageConfigController.saveTheme", args, options),
        create: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("ShopPageConfigController.create", args, options),
        createProductPage: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("ShopPageConfigController.createProductPage", args, options),
        restoreProductPage: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("ShopPageConfigController.restoreProductPage", args, options),
        createCollectionPage: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("ShopPageConfigController.createCollectionPage", args, options),
        restoreCollectionPage: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("ShopPageConfigController.restoreCollectionPage", args, options),
        delete: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("ShopPageConfigController.delete", args, options),
        validateEditToken: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("ShopPageConfigController.validateEditToken", args, options),
      },
      ShopSeoConfigController: {
        get: <T = unknown>(args: { query: { "targetType": string; "targetId"?: string } }, options?: RequestOptions) => call<T>("ShopSeoConfigController.get", args, options),
      },
      SysConfigController: {
        all: <T = unknown>(args: {  } = {}, options?: RequestOptions) => call<T>("SysConfigController.all", args, options),
        get: <T = unknown>(args: { query: { "key": string } }, options?: RequestOptions) => call<T>("SysConfigController.get", args, options),
      },
      SysPluginController: {
        list: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("SysPluginController.list", args, options),
        detail: <T = unknown>(args: { query: { "id": string } }, options?: RequestOptions) => call<T>("SysPluginController.detail", args, options),
        save: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("SysPluginController.save", args, options),
        delete: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("SysPluginController.delete", args, options),
      },
      SysTemplateController: {
        create: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("SysTemplateController.create", args, options),
        setStatus: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("SysTemplateController.setStatus", args, options),
        get: <T = unknown>(args: { query: { "id": string } }, options?: RequestOptions) => call<T>("SysTemplateController.get", args, options),
      },
      SysTextTemplateController: {
        list: <T = unknown>(args: {  } = {}, options?: RequestOptions) => call<T>("SysTextTemplateController.list", args, options),
        get: <T = unknown>(args: { query: { "code": string } }, options?: RequestOptions) => call<T>("SysTextTemplateController.get", args, options),
        save: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("SysTextTemplateController.save", args, options),
        delete: <T = unknown>(args: { query: { "id": string } }, options?: RequestOptions) => call<T>("SysTextTemplateController.delete", args, options),
      },
      TemplatePageController: {
        saveTheme: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("TemplatePageController.saveTheme", args, options),
        create: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("TemplatePageController.create", args, options),
        delete: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("TemplatePageController.delete", args, options),
      },
      VirtualOrderController: {
        create: <T = Response>(args: { body?: unknown; query?: JsonObject } = {}, options?: RequestOptions) => call<T>("VirtualOrderController.create", args, options),
        webhook: <T = Response>(args: { body?: unknown; query?: JsonObject } = {}, options?: RequestOptions) => call<T>("VirtualOrderController.webhook", args, options),
      },
      StorefrontV2Controller: {
        pagePageV2: <T = Response>(args: {  } = {}, options?: RequestOptions) => call<T>("StorefrontV2Controller.page.page-v2", args, options),
        pagePageV2Pathpath: <T = Response>(args: {  } = {}, options?: RequestOptions) => call<T>("StorefrontV2Controller.page.page-v2.pathpath", args, options),
      },
      StorefrontV2EditorController: {
        bridge: <T = Response>(args: {  } = {}, options?: RequestOptions) => call<T>("StorefrontV2EditorController.bridge", args, options),
        previewPageV2: <T = Response>(args: { query: { "previewTicket": string } }, options?: RequestOptions) => call<T>("StorefrontV2EditorController.preview.page-v2", args, options),
        previewPageV2Pathpath: <T = Response>(args: { query: { "previewTicket": string } }, options?: RequestOptions) => call<T>("StorefrontV2EditorController.preview.page-v2.pathpath", args, options),
      },
      StorefrontV2ManagementController: {
        listShopPageConfigV2List: <T = unknown>(args: { query?: { "decorationId"?: string } } = {}, options?: RequestOptions) => call<T>("StorefrontV2ManagementController.list.shop-page-config-v2.list", args, options),
        listShopPageComponentList: <T = unknown>(args: { query?: { "decorationId"?: string } } = {}, options?: RequestOptions) => call<T>("StorefrontV2ManagementController.list.shop-page-component.list", args, options),
        getShopPageConfigV2Get: <T = unknown>(args: { query: { "id": string; "decorationId"?: string; "componentSource"?: string } }, options?: RequestOptions) => call<T>("StorefrontV2ManagementController.get.shop-page-config-v2.get", args, options),
        getShopPageComponentGet: <T = unknown>(args: { query: { "id": string; "decorationId"?: string; "componentSource"?: string } }, options?: RequestOptions) => call<T>("StorefrontV2ManagementController.get.shop-page-component.get", args, options),
        savePage: <T = unknown>(args: { query?: { "decorationId"?: string }; body: unknown }, options?: RequestOptions) => call<T>("StorefrontV2ManagementController.savePage", args, options),
        saveComponent: <T = unknown>(args: { query?: { "decorationId"?: string }; body: unknown }, options?: RequestOptions) => call<T>("StorefrontV2ManagementController.saveComponent", args, options),
        publishBatch: <T = unknown>(args: { query?: { "decorationId"?: string }; body: unknown }, options?: RequestOptions) => call<T>("StorefrontV2ManagementController.publishBatch", args, options),
        pageActionShopPageConfigV2Publish: <T = unknown>(args: { query?: { "decorationId"?: string }; body: unknown }, options?: RequestOptions) => call<T>("StorefrontV2ManagementController.pageAction.shop-page-config-v2.publish", args, options),
        pageActionShopPageConfigV2Rollback: <T = unknown>(args: { query?: { "decorationId"?: string }; body: unknown }, options?: RequestOptions) => call<T>("StorefrontV2ManagementController.pageAction.shop-page-config-v2.rollback", args, options),
        pageActionShopPageConfigV2Disable: <T = unknown>(args: { query?: { "decorationId"?: string }; body: unknown }, options?: RequestOptions) => call<T>("StorefrontV2ManagementController.pageAction.shop-page-config-v2.disable", args, options),
        pageActionShopPageConfigV2Delete: <T = unknown>(args: { query?: { "decorationId"?: string }; body: unknown }, options?: RequestOptions) => call<T>("StorefrontV2ManagementController.pageAction.shop-page-config-v2.delete", args, options),
        componentActionShopPageComponentPublish: <T = unknown>(args: { query?: { "decorationId"?: string }; body: unknown }, options?: RequestOptions) => call<T>("StorefrontV2ManagementController.componentAction.shop-page-component.publish", args, options),
        componentActionShopPageComponentDisable: <T = unknown>(args: { query?: { "decorationId"?: string }; body: unknown }, options?: RequestOptions) => call<T>("StorefrontV2ManagementController.componentAction.shop-page-component.disable", args, options),
        componentActionShopPageComponentDelete: <T = unknown>(args: { query?: { "decorationId"?: string }; body: unknown }, options?: RequestOptions) => call<T>("StorefrontV2ManagementController.componentAction.shop-page-component.delete", args, options),
        preview: <T = unknown>(args: { query?: { "decorationId"?: string }; body: unknown }, options?: RequestOptions) => call<T>("StorefrontV2ManagementController.preview", args, options),
      },
      StorefrontV2WorkspaceController: {
        entry: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("StorefrontV2WorkspaceController.entry", args, options),
        open: <T = Response>(args: { query: { "exchangeTicket": string } }, options?: RequestOptions) => call<T>("StorefrontV2WorkspaceController.open", args, options),
        frontendWorkspace: <T = unknown>(args: { query?: { "token"?: string; "decorationId"?: string; "storeOrigin"?: string; "publicPath"?: string } } = {}, options?: RequestOptions) => call<T>("StorefrontV2WorkspaceController.frontendWorkspace", args, options),
        workspace: <T = Response>(args: { query?: { "token"?: string; "decorationId"?: string; "storeOrigin"?: string; "publicPath"?: string } } = {}, options?: RequestOptions) => call<T>("StorefrontV2WorkspaceController.workspace", args, options),
        resume: <T = Response>(args: { query: { "storeOrigin": string; "publicPath": string; "decorationId"?: string } }, options?: RequestOptions) => call<T>("StorefrontV2WorkspaceController.resume", args, options),
        call: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("StorefrontV2WorkspaceController.call", args, options),
        upload: <T = unknown>(args: { query: { "file": string } }, options?: RequestOptions) => call<T>("StorefrontV2WorkspaceController.upload", args, options),
      },
      CountryController: {
        list: <T = unknown>(args: {  } = {}, options?: RequestOptions) => call<T>("CountryController.list", args, options),
        states: <T = unknown>(args: { query: { "country": string; "query"?: string; "limit"?: number } }, options?: RequestOptions) => call<T>("CountryController.states", args, options),
        cities: <T = unknown>(args: { query: { "country": string; "stateId"?: string; "query": string; "limit"?: number } }, options?: RequestOptions) => call<T>("CountryController.cities", args, options),
      },
      StorefrontV2ProductConfigController: {
        get: <T = unknown>(args: { query: { "decorationId"?: string; "productId"?: string; "routeName"?: string; "configKey": string; "schemaVersion": number } }, options?: RequestOptions) => call<T>("StorefrontV2ProductConfigController.get", args, options),
      },
      ReviewV2Controller: {
        order: <T = unknown>(args: { query: { "orderId": string } }, options?: RequestOptions) => call<T>("ReviewV2Controller.order", args, options),
        orders: <T = unknown>(args: { query: { "orderIds": string } }, options?: RequestOptions) => call<T>("ReviewV2Controller.orders", args, options),
        submit: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("ReviewV2Controller.submit", args, options),
        remove: <T = unknown>(args: { body: unknown }, options?: RequestOptions) => call<T>("ReviewV2Controller.remove", args, options),
        photos: <T = unknown>(args: { query: { "orderId": string } }, options?: RequestOptions) => call<T>("ReviewV2Controller.photos", args, options),
        page: <T = unknown>(args: { query: { "productId": string; "page"?: number; "size"?: number; "rating"?: number; "photosOnly"?: boolean } }, options?: RequestOptions) => call<T>("ReviewV2Controller.page", args, options),
        summary: <T = unknown>(args: { query: { "productId": string } }, options?: RequestOptions) => call<T>("ReviewV2Controller.summary", args, options),
      },
    };
  }
}
