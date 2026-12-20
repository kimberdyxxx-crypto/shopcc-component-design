"use strict";
// Generated from Spring controller mappings by scripts/build.py.
var ShopccV2;
(function (ShopccV2) {
    ShopccV2.endpoints = {
        "ArticleController.detail": {
            "method": "GET",
            "path": "/article/detail",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [
                "slug"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "slug",
                    "type": "String",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "ArticleController",
            "wrapper": "detail",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ArticleController.java",
            "bodyKeys": []
        },
        "ArticleController.page": {
            "method": "POST",
            "path": "/article/page",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "PageReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "ArticleController",
            "wrapper": "page",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ArticleController.java",
            "bodyKeys": []
        },
        "ArticleController.titles": {
            "method": "GET",
            "path": "/article/titles",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [],
            "controller": "ArticleController",
            "wrapper": "titles",
            "responseType": "Result<List<Map<String, Object>>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ArticleController.java",
            "bodyKeys": []
        },
        "AuthController.sendCode": {
            "method": "POST",
            "path": "/auth/send-code",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "body",
                    "type": "Map<String, String>",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "AuthController",
            "wrapper": "sendCode",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/AuthController.java",
            "bodyKeys": [
                "email"
            ]
        },
        "AuthController.verifyCode": {
            "method": "POST",
            "path": "/auth/verify-code",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "body",
                    "type": "Map<String, String>",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "AuthController",
            "wrapper": "verifyCode",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/AuthController.java",
            "bodyKeys": [
                "code",
                "email"
            ]
        },
        "AuthController.register": {
            "method": "POST",
            "path": "/auth/register",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "body",
                    "type": "Map<String, String>",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "AuthController",
            "wrapper": "register",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/AuthController.java",
            "bodyKeys": [
                "code",
                "email",
                "name"
            ]
        },
        "AuthController.me": {
            "method": "GET",
            "path": "/auth/me",
            "scope": "storefront",
            "auth": true,
            "raw": false,
            "query": [],
            "parameters": [],
            "controller": "AuthController",
            "wrapper": "me",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/AuthController.java",
            "bodyKeys": []
        },
        "BDomainProxyController.proxy": {
            "method": "ANY",
            "path": "/payment-order/proxy-create",
            "scope": "serverOnly",
            "auth": false,
            "raw": true,
            "query": [],
            "parameters": [],
            "controller": "BDomainProxyController",
            "wrapper": "proxy",
            "responseType": "ResponseEntity<byte[]>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/BDomainProxyController.java",
            "bodyKeys": []
        },
        "BlogController.detail": {
            "method": "GET",
            "path": "/blog/detail",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [
                "slug"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "slug",
                    "type": "String",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "BlogController",
            "wrapper": "detail",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/BlogController.java",
            "bodyKeys": []
        },
        "BlogController.page": {
            "method": "POST",
            "path": "/blog/page",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "PageReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "BlogController",
            "wrapper": "page",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/BlogController.java",
            "bodyKeys": []
        },
        "BlogController.titles": {
            "method": "GET",
            "path": "/blog/titles",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [],
            "controller": "BlogController",
            "wrapper": "titles",
            "responseType": "Result<List<Map<String, Object>>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/BlogController.java",
            "bodyKeys": []
        },
        "BundleComboController.detail": {
            "method": "GET",
            "path": "/bundle-combo/detail",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [
                "routeName"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "routeName",
                    "type": "String",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "BundleComboController",
            "wrapper": "detail",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/BundleComboController.java",
            "bodyKeys": []
        },
        "BundleController.detail": {
            "method": "GET",
            "path": "/bundle/detail",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [
                "routeName"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "routeName",
                    "type": "String",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "BundleController",
            "wrapper": "detail",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/BundleController.java",
            "bodyKeys": []
        },
        "CartController.get": {
            "method": "GET",
            "path": "/cart/get",
            "scope": "storefront",
            "auth": true,
            "raw": false,
            "query": [],
            "parameters": [],
            "controller": "CartController",
            "wrapper": "get",
            "responseType": "Result<List<CartVO>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/CartController.java",
            "bodyKeys": []
        },
        "CartController.add": {
            "method": "POST",
            "path": "/cart/add",
            "scope": "storefront",
            "auth": true,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "body",
                    "type": "Map<String, Object>",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "CartController",
            "wrapper": "add",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/CartController.java",
            "bodyKeys": [
                "quantity",
                "skuId"
            ]
        },
        "CartController.update": {
            "method": "POST",
            "path": "/cart/update",
            "scope": "storefront",
            "auth": true,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "body",
                    "type": "Map<String, Object>",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "CartController",
            "wrapper": "update",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/CartController.java",
            "bodyKeys": [
                "quantity",
                "skuId"
            ]
        },
        "CartController.remove": {
            "method": "POST",
            "path": "/cart/remove",
            "scope": "storefront",
            "auth": true,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "body",
                    "type": "Map<String, Object>",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "CartController",
            "wrapper": "remove",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/CartController.java",
            "bodyKeys": [
                "skuId"
            ]
        },
        "CartController.clear": {
            "method": "POST",
            "path": "/cart/clear",
            "scope": "storefront",
            "auth": true,
            "raw": false,
            "query": [],
            "parameters": [],
            "controller": "CartController",
            "wrapper": "clear",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/CartController.java",
            "bodyKeys": []
        },
        "CartController.merge": {
            "method": "POST",
            "path": "/cart/merge",
            "scope": "storefront",
            "auth": true,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "body",
                    "type": "Map<String, Object>",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "CartController",
            "wrapper": "merge",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/CartController.java",
            "bodyKeys": [
                "items"
            ]
        },
        "CheckoutController.getCheckoutUrl": {
            "method": "GET",
            "path": "/pre-checkout/get-checkout-url/{orderNo}",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [
                "recoveryKey"
            ],
            "parameters": [
                {
                    "kind": "PathVariable",
                    "name": "orderNo",
                    "type": "String",
                    "required": true,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "recoveryKey",
                    "type": "String",
                    "required": false,
                    "default": null
                }
            ],
            "controller": "CheckoutController",
            "wrapper": "getCheckoutUrl",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/CheckoutController.java",
            "bodyKeys": []
        },
        "CheckoutController.getCheckoutUrlLegacy": {
            "method": "GET",
            "path": "/checkout/get-checkout-url/{orderNo}",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [
                "recoveryKey"
            ],
            "parameters": [
                {
                    "kind": "PathVariable",
                    "name": "orderNo",
                    "type": "String",
                    "required": true,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "recoveryKey",
                    "type": "String",
                    "required": false,
                    "default": null
                }
            ],
            "controller": "CheckoutController",
            "wrapper": "getCheckoutUrlLegacy",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/CheckoutController.java",
            "bodyKeys": []
        },
        "CheckoutController.getPaymentUrls": {
            "method": "GET",
            "path": "/pre-checkout/payment-urls/{paymentNo}",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "PathVariable",
                    "name": "paymentNo",
                    "type": "String",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "CheckoutController",
            "wrapper": "getPaymentUrls",
            "responseType": "Result<Map<String, String>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/CheckoutController.java",
            "bodyKeys": []
        },
        "CollectionController.list": {
            "method": "POST",
            "path": "/collection/list",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [],
            "controller": "CollectionController",
            "wrapper": "list",
            "responseType": "Result<List<CollectionVO>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/CollectionController.java",
            "bodyKeys": []
        },
        "CollectionController.detail": {
            "method": "GET",
            "path": "/collection/detail",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [
                "routeName",
                "page",
                "size",
                "sortBy"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "routeName",
                    "type": "String",
                    "required": true,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "page",
                    "type": "Integer",
                    "required": false,
                    "default": "1"
                },
                {
                    "kind": "RequestParam",
                    "name": "size",
                    "type": "Integer",
                    "required": false,
                    "default": "20"
                },
                {
                    "kind": "RequestParam",
                    "name": "sortBy",
                    "type": "String",
                    "required": false,
                    "default": null
                }
            ],
            "controller": "CollectionController",
            "wrapper": "detail",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/CollectionController.java",
            "bodyKeys": []
        },
        "CurrencyController.shopCurrencies": {
            "method": "GET",
            "path": "/currency/shop",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [],
            "controller": "CurrencyController",
            "wrapper": "shopCurrencies",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/CurrencyController.java",
            "bodyKeys": []
        },
        "CustomerController.profile": {
            "method": "GET",
            "path": "/customer/profile",
            "scope": "storefront",
            "auth": true,
            "raw": false,
            "query": [],
            "parameters": [],
            "controller": "CustomerController",
            "wrapper": "profile",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/CustomerController.java",
            "bodyKeys": []
        },
        "CustomerController.updateProfile": {
            "method": "PUT",
            "path": "/customer/profile",
            "scope": "storefront",
            "auth": true,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "body",
                    "type": "Map<String, Object>",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "CustomerController",
            "wrapper": "updateProfile",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/CustomerController.java",
            "bodyKeys": [
                "birthday",
                "gender",
                "name",
                "phone",
                "shippingAddress1",
                "shippingAddress2",
                "shippingCity",
                "shippingCountry",
                "shippingPostalCode",
                "shippingState"
            ]
        },
        "CustomerController.addresses": {
            "method": "GET",
            "path": "/customer/addresses",
            "scope": "storefront",
            "auth": true,
            "raw": false,
            "query": [],
            "parameters": [],
            "controller": "CustomerController",
            "wrapper": "addresses",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/CustomerController.java",
            "bodyKeys": []
        },
        "DiscountController.apply": {
            "method": "POST",
            "path": "/discount/apply",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "ApplyDiscountReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "DiscountController",
            "wrapper": "apply",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/DiscountController.java",
            "bodyKeys": []
        },
        "DiscountController.activity": {
            "method": "POST",
            "path": "/discount/activity",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "ActivityReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "DiscountController",
            "wrapper": "activity",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/DiscountController.java",
            "bodyKeys": []
        },
        "DiscountController.productActivities": {
            "method": "POST",
            "path": "/discount/product-activities",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "ProductActivitiesReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "DiscountController",
            "wrapper": "productActivities",
            "responseType": "Result<java.util.List<Map<String, Object>>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/DiscountController.java",
            "bodyKeys": []
        },
        "DiscountController.checkoutActivities": {
            "method": "POST",
            "path": "/discount/checkout-activities",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "ApplyDiscountReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "DiscountController",
            "wrapper": "checkoutActivities",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/DiscountController.java",
            "bodyKeys": []
        },
        "DomainController.bind": {
            "method": "POST",
            "path": "/domain/bind",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "BindReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "DomainController",
            "wrapper": "bind",
            "responseType": "Result<ShopDomain>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/DomainController.java",
            "bodyKeys": []
        },
        "DomainController.verify": {
            "method": "POST",
            "path": "/domain/verify",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "VerifyReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "DomainController",
            "wrapper": "verify",
            "responseType": "Result<ShopDomain>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/DomainController.java",
            "bodyKeys": []
        },
        "DomainController.unbind": {
            "method": "POST",
            "path": "/domain/unbind",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "UnbindReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "DomainController",
            "wrapper": "unbind",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/DomainController.java",
            "bodyKeys": []
        },
        "DomainController.list": {
            "method": "GET",
            "path": "/domain/list",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [],
            "controller": "DomainController",
            "wrapper": "list",
            "responseType": "Result<List<ShopDomain>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/DomainController.java",
            "bodyKeys": []
        },
        "DomainRoutingProofController.proof": {
            "method": "GET",
            "path": "/storefront-v2/domain-routing-proof/{token}",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "PathVariable",
                    "name": "token",
                    "type": "String",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "DomainRoutingProofController",
            "wrapper": "proof",
            "responseType": "ResponseEntity<String>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/DomainRoutingProofController.java",
            "bodyKeys": []
        },
        "EmailController.send": {
            "method": "POST",
            "path": "/email/send",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "SendReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "EmailController",
            "wrapper": "send",
            "responseType": "Result<Map<String, String>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/EmailController.java",
            "bodyKeys": []
        },
        "EmailController.settingList": {
            "method": "GET",
            "path": "/email/setting/list",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [],
            "controller": "EmailController",
            "wrapper": "settingList",
            "responseType": "Result<List<Map<String, Object>>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/EmailController.java",
            "bodyKeys": []
        },
        "EmailController.settingToggle": {
            "method": "POST",
            "path": "/email/setting/toggle",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "ToggleReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "EmailController",
            "wrapper": "settingToggle",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/EmailController.java",
            "bodyKeys": []
        },
        "EmailController.settingBatch": {
            "method": "POST",
            "path": "/email/setting/batch",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "BatchReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "EmailController",
            "wrapper": "settingBatch",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/EmailController.java",
            "bodyKeys": []
        },
        "EmailController.recordList": {
            "method": "POST",
            "path": "/email/record/list",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "RecordListReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "EmailController",
            "wrapper": "recordList",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/EmailController.java",
            "bodyKeys": []
        },
        "EmailEntryController.record": {
            "method": "POST",
            "path": "/event/email-entry",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "body",
                    "type": "EntryRequest",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "EmailEntryController",
            "wrapper": "record",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/EmailEntryController.java",
            "bodyKeys": []
        },
        "EmailOpenController.image": {
            "method": "GET",
            "path": "/event/email-open/{token}.gif",
            "scope": "storefront",
            "auth": false,
            "raw": true,
            "query": [],
            "parameters": [
                {
                    "kind": "PathVariable",
                    "name": "token",
                    "type": "String",
                    "required": true,
                    "default": null
                },
                {
                    "kind": "RequestHeader",
                    "name": "User-Agent",
                    "type": "String",
                    "required": false,
                    "default": null
                }
            ],
            "controller": "EmailOpenController",
            "wrapper": "image",
            "responseType": "ResponseEntity<byte[]>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/EmailOpenController.java",
            "bodyKeys": []
        },
        "EmailOpenController.head": {
            "method": "HEAD",
            "path": "/event/email-open/{token}.gif",
            "scope": "storefront",
            "auth": false,
            "raw": true,
            "query": [],
            "parameters": [
                {
                    "kind": "PathVariable",
                    "name": "token",
                    "type": "String",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "EmailOpenController",
            "wrapper": "head",
            "responseType": "ResponseEntity<byte[]>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/EmailOpenController.java",
            "bodyKeys": []
        },
        "EmailTemplateController.list": {
            "method": "GET",
            "path": "/email-template/list",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [],
            "controller": "EmailTemplateController",
            "wrapper": "list",
            "responseType": "Result<List<SysEmailTemplate>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/EmailTemplateController.java",
            "bodyKeys": []
        },
        "EmailTemplateController.get": {
            "method": "GET",
            "path": "/email-template/get",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "code"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "code",
                    "type": "String",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "EmailTemplateController",
            "wrapper": "get",
            "responseType": "Result<SysEmailTemplate>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/EmailTemplateController.java",
            "bodyKeys": []
        },
        "EmailTemplateController.save": {
            "method": "POST",
            "path": "/email-template/save",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "template",
                    "type": "SysEmailTemplate",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "EmailTemplateController",
            "wrapper": "save",
            "responseType": "Result<SysEmailTemplate>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/EmailTemplateController.java",
            "bodyKeys": []
        },
        "EmailTemplateController.delete": {
            "method": "POST",
            "path": "/email-template/delete",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "id"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "id",
                    "type": "Long",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "EmailTemplateController",
            "wrapper": "delete",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/EmailTemplateController.java",
            "bodyKeys": []
        },
        "EventController.track": {
            "method": "POST",
            "path": "/event/track",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "TrackReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "EventController",
            "wrapper": "track",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/EventController.java",
            "bodyKeys": []
        },
        "EventController.trackBatch": {
            "method": "POST",
            "path": "/event/track-batch",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "events",
                    "type": "List<TrackReq>",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "EventController",
            "wrapper": "trackBatch",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/EventController.java",
            "bodyKeys": []
        },
        "EventController.realtime": {
            "method": "GET",
            "path": "/event/realtime",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "domain",
                "minutes"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "domain",
                    "type": "String",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "minutes",
                    "type": "int",
                    "required": false,
                    "default": "30"
                }
            ],
            "controller": "EventController",
            "wrapper": "realtime",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/EventController.java",
            "bodyKeys": []
        },
        "EventController.recentProducts": {
            "method": "GET",
            "path": "/event/recent-products",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "type",
                "domain",
                "limit"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "type",
                    "type": "String",
                    "required": false,
                    "default": "view"
                },
                {
                    "kind": "RequestParam",
                    "name": "domain",
                    "type": "String",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "limit",
                    "type": "int",
                    "required": false,
                    "default": "20"
                }
            ],
            "controller": "EventController",
            "wrapper": "recentProducts",
            "responseType": "Result<List<String>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/EventController.java",
            "bodyKeys": []
        },
        "EventController.recentPages": {
            "method": "GET",
            "path": "/event/recent-pages",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "domain",
                "limit"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "domain",
                    "type": "String",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "limit",
                    "type": "int",
                    "required": false,
                    "default": "20"
                }
            ],
            "controller": "EventController",
            "wrapper": "recentPages",
            "responseType": "Result<java.util.List<Map<String, Object>>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/EventController.java",
            "bodyKeys": []
        },
        "EventController.recentCollections": {
            "method": "GET",
            "path": "/event/recent-collections",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "domain",
                "limit"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "domain",
                    "type": "String",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "limit",
                    "type": "int",
                    "required": false,
                    "default": "20"
                }
            ],
            "controller": "EventController",
            "wrapper": "recentCollections",
            "responseType": "Result<java.util.List<Map<String, Object>>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/EventController.java",
            "bodyKeys": []
        },
        "EventController.todayFunnel": {
            "method": "GET",
            "path": "/event/today-funnel",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "domain"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "domain",
                    "type": "String",
                    "required": false,
                    "default": null
                }
            ],
            "controller": "EventController",
            "wrapper": "todayFunnel",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/EventController.java",
            "bodyKeys": []
        },
        "EventController.funnelDetail": {
            "method": "GET",
            "path": "/event/funnel-detail",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "start",
                "end",
                "source",
                "domain"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "start",
                    "type": "String",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "end",
                    "type": "String",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "source",
                    "type": "String",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "domain",
                    "type": "String",
                    "required": false,
                    "default": null
                }
            ],
            "controller": "EventController",
            "wrapper": "funnelDetail",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/EventController.java",
            "bodyKeys": []
        },
        "EventController.funnel": {
            "method": "GET",
            "path": "/event/funnel",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "start",
                "end"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "start",
                    "type": "String",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "end",
                    "type": "String",
                    "required": false,
                    "default": null
                }
            ],
            "controller": "EventController",
            "wrapper": "funnel",
            "responseType": "Result<List<FunnelStage>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/EventController.java",
            "bodyKeys": []
        },
        "FreePayProxyController.proxy": {
            "method": "ANY",
            "path": "/f/**",
            "scope": "storefront",
            "auth": false,
            "raw": true,
            "query": [],
            "parameters": [],
            "controller": "FreePayProxyController",
            "wrapper": "proxy",
            "responseType": "ResponseEntity<byte[]>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/FreePayProxyController.java",
            "bodyKeys": []
        },
        "GuestMessageController.submit": {
            "method": "POST",
            "path": "/guest-message",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "request",
                    "type": "GuestMessageRequest",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "GuestMessageController",
            "wrapper": "submit",
            "responseType": "Result<Map<String, String>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/GuestMessageController.java",
            "bodyKeys": []
        },
        "GuestMessageController.image": {
            "method": "POST",
            "path": "/guest-message/images",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "file",
                    "type": "MultipartFile",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "GuestMessageController",
            "wrapper": "image",
            "responseType": "Result<Map<String, String>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/GuestMessageController.java",
            "bodyKeys": []
        },
        "InsuranceProxyController.calcPrice": {
            "method": "POST",
            "path": "/proxy/insurance/calc-price",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "InsuranceCalcReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "InsuranceProxyController",
            "wrapper": "calcPrice",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/InsuranceProxyController.java",
            "bodyKeys": []
        },
        "MediaController.upload": {
            "method": "POST",
            "path": "/media/upload",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "name"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "file",
                    "type": "MultipartFile",
                    "required": true,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "name",
                    "type": "String",
                    "required": false,
                    "default": null
                }
            ],
            "controller": "MediaController",
            "wrapper": "upload",
            "responseType": "Result<UploadVO>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/MediaController.java",
            "bodyKeys": []
        },
        "MediaController.page": {
            "method": "POST",
            "path": "/media/page",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "PageReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "MediaController",
            "wrapper": "page",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/MediaController.java",
            "bodyKeys": []
        },
        "MediaController.serve": {
            "method": "GET",
            "path": "/media/{*filePath}",
            "scope": "storefront",
            "auth": false,
            "raw": true,
            "query": [],
            "parameters": [
                {
                    "kind": "PathVariable",
                    "name": "filePath",
                    "type": "String",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "MediaController",
            "wrapper": "serve",
            "responseType": "ResponseEntity<Resource>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/MediaController.java",
            "bodyKeys": []
        },
        "MenuNavigationController.list": {
            "method": "GET",
            "path": "/shop-menu-navigation/list",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [],
            "controller": "MenuNavigationController",
            "wrapper": "list",
            "responseType": "Result<List<MenuNavItemVO>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/MenuNavigationController.java",
            "bodyKeys": []
        },
        "MenuNavigationController.get": {
            "method": "GET",
            "path": "/shop-menu-navigation/get",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [
                "id"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "id",
                    "type": "Long",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "MenuNavigationController",
            "wrapper": "get",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/MenuNavigationController.java",
            "bodyKeys": []
        },
        "NewsletterController.subscribe": {
            "method": "POST",
            "path": "/newsletter/subscribe",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "SubscribeReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "NewsletterController",
            "wrapper": "subscribe",
            "responseType": "Result<Map<String, String>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/NewsletterController.java",
            "bodyKeys": []
        },
        "NewsletterController.templates": {
            "method": "GET",
            "path": "/newsletter/templates",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [],
            "controller": "NewsletterController",
            "wrapper": "templates",
            "responseType": "Result<List<Map<String, Object>>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/NewsletterController.java",
            "bodyKeys": []
        },
        "OrderController.create": {
            "method": "POST",
            "path": "/order/create",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "CreateOrderReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "OrderController",
            "wrapper": "create",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/OrderController.java",
            "bodyKeys": []
        },
        "OrderController.createLead": {
            "method": "POST",
            "path": "/order/lead",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "CreateLeadReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "OrderController",
            "wrapper": "createLead",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/OrderController.java",
            "bodyKeys": []
        },
        "OrderController.abandonLead": {
            "method": "POST",
            "path": "/order/lead/abandon",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "CreateLeadReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "OrderController",
            "wrapper": "abandonLead",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/OrderController.java",
            "bodyKeys": []
        },
        "OrderController.createV2": {
            "method": "POST",
            "path": "/order/create-v2",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "CreateOrderReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "OrderController",
            "wrapper": "createV2",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/OrderController.java",
            "bodyKeys": []
        },
        "OrderController.virtualCreate": {
            "method": "POST",
            "path": "/order/virtual-create",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "CreateVirtualOrderReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "OrderController",
            "wrapper": "virtualCreate",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/OrderController.java",
            "bodyKeys": []
        },
        "OrderController.detail": {
            "method": "GET",
            "path": "/order/detail",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [
                "id"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "id",
                    "type": "Long",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "OrderController",
            "wrapper": "detail",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/OrderController.java",
            "bodyKeys": []
        },
        "OrderController.list": {
            "method": "POST",
            "path": "/order/list",
            "scope": "storefront",
            "auth": true,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "PageReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "OrderController",
            "wrapper": "list",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/OrderController.java",
            "bodyKeys": []
        },
        "OrderController.cancel": {
            "method": "POST",
            "path": "/order/cancel",
            "scope": "storefront",
            "auth": true,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "body",
                    "type": "Map<String, Object>",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "OrderController",
            "wrapper": "cancel",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/OrderController.java",
            "bodyKeys": [
                "id",
                "reason"
            ]
        },
        "OrderController.paymentResult": {
            "method": "GET",
            "path": "/order/payment-result",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [
                "orderNo"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "orderNo",
                    "type": "String",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "OrderController",
            "wrapper": "paymentResult",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/OrderController.java",
            "bodyKeys": []
        },
        "OrderController.shipment": {
            "method": "GET",
            "path": "/order/shipment",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [
                "orderId"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "orderId",
                    "type": "Long",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "OrderController",
            "wrapper": "shipment",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/OrderController.java",
            "bodyKeys": []
        },
        "OrderRecoveryController.get": {
            "method": "GET",
            "path": "/order-recovery/{orderNo}",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [
                "key"
            ],
            "parameters": [
                {
                    "kind": "PathVariable",
                    "name": "orderNo",
                    "type": "String",
                    "required": true,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "key",
                    "type": "String",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "OrderRecoveryController",
            "wrapper": "get",
            "responseType": "Result<OrderRecoveryService.RecoveryResult>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/OrderRecoveryController.java",
            "bodyKeys": []
        },
        "OrderRecoveryController.continuePayment": {
            "method": "POST",
            "path": "/order-recovery/{orderNo}/continue",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [
                "key"
            ],
            "parameters": [
                {
                    "kind": "PathVariable",
                    "name": "orderNo",
                    "type": "String",
                    "required": true,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "key",
                    "type": "String",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "OrderRecoveryController",
            "wrapper": "continuePayment",
            "responseType": "Result<OrderRecoveryService.RecoveryResult>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/OrderRecoveryController.java",
            "bodyKeys": []
        },
        "PaymentController.methods": {
            "method": "GET",
            "path": "/payment/methods",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [],
            "controller": "PaymentController",
            "wrapper": "methods",
            "responseType": "Result<List<Map<String, Object>>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/PaymentController.java",
            "bodyKeys": []
        },
        "PaymentNotifyController.notify": {
            "method": "POST",
            "path": "/payment/freepay/notify",
            "scope": "serverOnly",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "NotifyReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "PaymentNotifyController",
            "wrapper": "notify",
            "responseType": "Result<String>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/PaymentNotifyController.java",
            "bodyKeys": []
        },
        "PaymentNotifyV2Controller.notify": {
            "method": "POST",
            "path": "/payment/yourpay/notify",
            "scope": "serverOnly",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "NotifyReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "PaymentNotifyV2Controller",
            "wrapper": "notify",
            "responseType": "Result<String>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/PaymentNotifyV2Controller.java",
            "bodyKeys": []
        },
        "PixelController.active": {
            "method": "GET",
            "path": "/pixel/active",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [
                "pixelCode",
                "inviteCode",
                "platform"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "pixelCode",
                    "type": "String",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "inviteCode",
                    "type": "String",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "platform",
                    "type": "String",
                    "required": false,
                    "default": null
                }
            ],
            "controller": "PixelController",
            "wrapper": "active",
            "responseType": "Result<PixelConfigPublicVO>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/PixelController.java",
            "bodyKeys": []
        },
        "PixelController.list": {
            "method": "POST",
            "path": "/pixel/config/list",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [],
            "controller": "PixelController",
            "wrapper": "list",
            "responseType": "Result<List<ShopPixelConfig>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/PixelController.java",
            "bodyKeys": []
        },
        "PixelController.get": {
            "method": "GET",
            "path": "/pixel/config/get",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "id"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "id",
                    "type": "Long",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "PixelController",
            "wrapper": "get",
            "responseType": "Result<ShopPixelConfig>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/PixelController.java",
            "bodyKeys": []
        },
        "PixelController.save": {
            "method": "POST",
            "path": "/pixel/config/save",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "config",
                    "type": "ShopPixelConfig",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "PixelController",
            "wrapper": "save",
            "responseType": "Result<ShopPixelConfig>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/PixelController.java",
            "bodyKeys": []
        },
        "PixelController.delete": {
            "method": "POST",
            "path": "/pixel/config/delete",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "id"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "id",
                    "type": "Long",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "PixelController",
            "wrapper": "delete",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/PixelController.java",
            "bodyKeys": []
        },
        "PluginController.getEnabled": {
            "method": "GET",
            "path": "/plugin/enabled",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [],
            "controller": "PluginController",
            "wrapper": "getEnabled",
            "responseType": "Result<List<ShopPlugin>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/PluginController.java",
            "bodyKeys": []
        },
        "PluginController.list": {
            "method": "POST",
            "path": "/plugin/list",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "Map<String, Object>",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "PluginController",
            "wrapper": "list",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/PluginController.java",
            "bodyKeys": [
                "keyword",
                "page",
                "size"
            ]
        },
        "PluginController.install": {
            "method": "POST",
            "path": "/plugin/install",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "Map<String, Object>",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "PluginController",
            "wrapper": "install",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/PluginController.java",
            "bodyKeys": [
                "pluginId",
                "priority",
                "slot"
            ]
        },
        "PluginController.upgrade": {
            "method": "POST",
            "path": "/plugin/upgrade",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "Map<String, Object>",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "PluginController",
            "wrapper": "upgrade",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/PluginController.java",
            "bodyKeys": [
                "id"
            ]
        },
        "PluginController.enable": {
            "method": "POST",
            "path": "/plugin/enable",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "Map<String, Object>",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "PluginController",
            "wrapper": "enable",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/PluginController.java",
            "bodyKeys": [
                "id"
            ]
        },
        "PluginController.disable": {
            "method": "POST",
            "path": "/plugin/disable",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "Map<String, Object>",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "PluginController",
            "wrapper": "disable",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/PluginController.java",
            "bodyKeys": [
                "id"
            ]
        },
        "PluginController.delete": {
            "method": "POST",
            "path": "/plugin/delete",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "Map<String, Object>",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "PluginController",
            "wrapper": "delete",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/PluginController.java",
            "bodyKeys": [
                "id"
            ]
        },
        "PluginController.saveConfig": {
            "method": "POST",
            "path": "/plugin/save-config",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "Map<String, Object>",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "PluginController",
            "wrapper": "saveConfig",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/PluginController.java",
            "bodyKeys": [
                "configJson",
                "id"
            ]
        },
        "PluginController.recentPurchasesPopupData": {
            "method": "GET",
            "path": "/plugin/recent-purchases/popup-data",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [],
            "controller": "PluginController",
            "wrapper": "recentPurchasesPopupData",
            "responseType": "Result<List<Map<String, Object>>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/PluginController.java",
            "bodyKeys": []
        },
        "ProductController.listAll": {
            "method": "GET",
            "path": "/product/list-all",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [],
            "controller": "ProductController",
            "wrapper": "listAll",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ProductController.java",
            "bodyKeys": []
        },
        "ProductController.page": {
            "method": "POST",
            "path": "/product/page",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "PageReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "ProductController",
            "wrapper": "page",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ProductController.java",
            "bodyKeys": []
        },
        "ProductController.listPage": {
            "method": "POST",
            "path": "/product/list-page",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "PageReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "ProductController",
            "wrapper": "listPage",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ProductController.java",
            "bodyKeys": []
        },
        "ProductController.detail": {
            "method": "GET",
            "path": "/product/detail",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [
                "routeName"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "routeName",
                    "type": "String",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "ProductController",
            "wrapper": "detail",
            "responseType": "Result<ProductDetail>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ProductController.java",
            "bodyKeys": []
        },
        "ProductController.skuBatch": {
            "method": "POST",
            "path": "/product/sku-batch",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "SkuBatchReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "ProductController",
            "wrapper": "skuBatch",
            "responseType": "Result<List<Map<String, Object>>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ProductController.java",
            "bodyKeys": []
        },
        "ProductController.titles": {
            "method": "GET",
            "path": "/product/titles",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [],
            "controller": "ProductController",
            "wrapper": "titles",
            "responseType": "Result<List<Map<String, Object>>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ProductController.java",
            "bodyKeys": []
        },
        "ProductController.incrementCartCount": {
            "method": "POST",
            "path": "/product/increment-cart-count",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "body",
                    "type": "Map<String, Object>",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "ProductController",
            "wrapper": "incrementCartCount",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ProductController.java",
            "bodyKeys": [
                "productId"
            ]
        },
        "ProductReviewController.page": {
            "method": "POST",
            "path": "/review/page",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "PageReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "ProductReviewController",
            "wrapper": "page",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ProductReviewController.java",
            "bodyKeys": []
        },
        "ProductReviewController.allPage": {
            "method": "POST",
            "path": "/review/all-page",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "AllPageReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "ProductReviewController",
            "wrapper": "allPage",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ProductReviewController.java",
            "bodyKeys": []
        },
        "ProductReviewController.summary": {
            "method": "GET",
            "path": "/review/summary",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [
                "productId"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "productId",
                    "type": "Long",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "ProductReviewController",
            "wrapper": "summary",
            "responseType": "Result<ProductReviewService.Summary>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ProductReviewController.java",
            "bodyKeys": []
        },
        "ProductTagController.list": {
            "method": "GET",
            "path": "/tag/list",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [],
            "controller": "ProductTagController",
            "wrapper": "list",
            "responseType": "Result<List<TagVO>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ProductTagController.java",
            "bodyKeys": []
        },
        "SeoController.robots": {
            "method": "GET",
            "path": "/robots.txt",
            "scope": "storefront",
            "auth": false,
            "raw": true,
            "query": [],
            "parameters": [],
            "controller": "SeoController",
            "wrapper": "robots",
            "responseType": "String",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/SeoController.java",
            "bodyKeys": []
        },
        "SeoController.sitemap": {
            "method": "GET",
            "path": "/sitemap.xml",
            "scope": "storefront",
            "auth": false,
            "raw": true,
            "query": [],
            "parameters": [],
            "controller": "SeoController",
            "wrapper": "sitemap",
            "responseType": "String",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/SeoController.java",
            "bodyKeys": []
        },
        "SeoHeadController.head.seo.head": {
            "method": "GET",
            "path": "/seo/head",
            "scope": "storefront",
            "auth": false,
            "raw": true,
            "query": [],
            "parameters": [],
            "controller": "SeoHeadController",
            "wrapper": "headSeoHead",
            "responseType": "ResponseEntity<String>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/SeoHeadController.java",
            "bodyKeys": []
        },
        "SeoHeadController.head.seo.head.path": {
            "method": "GET",
            "path": "/seo/head/**",
            "scope": "storefront",
            "auth": false,
            "raw": true,
            "query": [],
            "parameters": [],
            "controller": "SeoHeadController",
            "wrapper": "headSeoHeadPath",
            "responseType": "ResponseEntity<String>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/SeoHeadController.java",
            "bodyKeys": []
        },
        "ShippingController.methods": {
            "method": "GET",
            "path": "/shipping/methods",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [],
            "controller": "ShippingController",
            "wrapper": "methods",
            "responseType": "Result<List<ShippingMethod>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ShippingController.java",
            "bodyKeys": []
        },
        "ShopBlockPresetController.getById": {
            "method": "GET",
            "path": "/shop-block-preset/getById",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "id",
                "decorationId",
                "type",
                "typeId"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "id",
                    "type": "Long",
                    "required": true,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "decorationId",
                    "type": "String",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "type",
                    "type": "Integer",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "typeId",
                    "type": "String",
                    "required": false,
                    "default": null
                }
            ],
            "controller": "ShopBlockPresetController",
            "wrapper": "getById",
            "responseType": "Result<ShopBlockPreset>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ShopBlockPresetController.java",
            "bodyKeys": []
        },
        "ShopBlockPresetController.listByShop": {
            "method": "POST",
            "path": "/shop-block-preset/listByShop",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "ListByShopReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "ShopBlockPresetController",
            "wrapper": "listByShop",
            "responseType": "Result<List<ShopBlockPreset>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ShopBlockPresetController.java",
            "bodyKeys": []
        },
        "ShopBlockPresetController.save": {
            "method": "POST",
            "path": "/shop-block-preset/save",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "SaveReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "ShopBlockPresetController",
            "wrapper": "save",
            "responseType": "Result<SaveResp>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ShopBlockPresetController.java",
            "bodyKeys": []
        },
        "ShopBlockPresetController.delete": {
            "method": "POST",
            "path": "/shop-block-preset/delete",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "DeleteReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "ShopBlockPresetController",
            "wrapper": "delete",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ShopBlockPresetController.java",
            "bodyKeys": []
        },
        "ShopController.info": {
            "method": "GET",
            "path": "/shop/info",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [],
            "controller": "ShopController",
            "wrapper": "info",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ShopController.java",
            "bodyKeys": []
        },
        "ShopDomainManagementController.call": {
            "method": "POST",
            "path": "/storefront-v2/workspace/domains/api",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "operation",
                    "type": "DomainManagementRequest",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "ShopDomainManagementController",
            "wrapper": "call",
            "responseType": "ResponseEntity<?>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ShopDomainManagementController.java",
            "bodyKeys": []
        },
        "ShopPageConfigController.getAllRoute": {
            "method": "GET",
            "path": "/shop-page-config/getAllRoute",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "templateId",
                "decorationId"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "templateId",
                    "type": "String",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "decorationId",
                    "type": "String",
                    "required": false,
                    "default": null
                }
            ],
            "controller": "ShopPageConfigController",
            "wrapper": "getAllRoute",
            "responseType": "Result<List<RouteVO>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ShopPageConfigController.java",
            "bodyKeys": []
        },
        "ShopPageConfigController.getTheme": {
            "method": "POST",
            "path": "/shop-page-config/getTheme",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "GetThemeReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "ShopPageConfigController",
            "wrapper": "getTheme",
            "responseType": "Result<ShopPageConfig>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ShopPageConfigController.java",
            "bodyKeys": []
        },
        "ShopPageConfigController.saveTheme": {
            "method": "POST",
            "path": "/shop-page-config/saveTheme",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "SaveThemeReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "ShopPageConfigController",
            "wrapper": "saveTheme",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ShopPageConfigController.java",
            "bodyKeys": []
        },
        "ShopPageConfigController.create": {
            "method": "POST",
            "path": "/shop-page-config/create",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "CreatePageReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "ShopPageConfigController",
            "wrapper": "create",
            "responseType": "Result<RouteVO>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ShopPageConfigController.java",
            "bodyKeys": []
        },
        "ShopPageConfigController.createProductPage": {
            "method": "POST",
            "path": "/shop-page-config/create-product-page",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "CreateProductPageReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "ShopPageConfigController",
            "wrapper": "createProductPage",
            "responseType": "Result<RouteVO>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ShopPageConfigController.java",
            "bodyKeys": []
        },
        "ShopPageConfigController.restoreProductPage": {
            "method": "POST",
            "path": "/shop-page-config/restore-product-page",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "RestoreProductPageReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "ShopPageConfigController",
            "wrapper": "restoreProductPage",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ShopPageConfigController.java",
            "bodyKeys": []
        },
        "ShopPageConfigController.createCollectionPage": {
            "method": "POST",
            "path": "/shop-page-config/create-collection-page",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "CreateCollectionPageReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "ShopPageConfigController",
            "wrapper": "createCollectionPage",
            "responseType": "Result<RouteVO>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ShopPageConfigController.java",
            "bodyKeys": []
        },
        "ShopPageConfigController.restoreCollectionPage": {
            "method": "POST",
            "path": "/shop-page-config/restore-collection-page",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "RestoreCollectionPageReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "ShopPageConfigController",
            "wrapper": "restoreCollectionPage",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ShopPageConfigController.java",
            "bodyKeys": []
        },
        "ShopPageConfigController.delete": {
            "method": "POST",
            "path": "/shop-page-config/delete",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "DeletePageReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "ShopPageConfigController",
            "wrapper": "delete",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ShopPageConfigController.java",
            "bodyKeys": []
        },
        "ShopPageConfigController.validateEditToken": {
            "method": "POST",
            "path": "/shop-page-config/validateEditToken",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "ValidateEditTokenReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "ShopPageConfigController",
            "wrapper": "validateEditToken",
            "responseType": "Result<TokenValidationVO>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ShopPageConfigController.java",
            "bodyKeys": []
        },
        "ShopSeoConfigController.get": {
            "method": "GET",
            "path": "/shop-seo-config/get",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [
                "targetType",
                "targetId"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "targetType",
                    "type": "String",
                    "required": true,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "targetId",
                    "type": "Long",
                    "required": false,
                    "default": null
                }
            ],
            "controller": "ShopSeoConfigController",
            "wrapper": "get",
            "responseType": "Result<ShopSeoConfig>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/ShopSeoConfigController.java",
            "bodyKeys": []
        },
        "SysConfigController.all": {
            "method": "GET",
            "path": "/sys-config/all",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [],
            "controller": "SysConfigController",
            "wrapper": "all",
            "responseType": "Result<Map<String, String>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/SysConfigController.java",
            "bodyKeys": []
        },
        "SysConfigController.get": {
            "method": "GET",
            "path": "/sys-config/get",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "key"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "key",
                    "type": "String",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "SysConfigController",
            "wrapper": "get",
            "responseType": "Result<String>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/SysConfigController.java",
            "bodyKeys": []
        },
        "SysPluginController.list": {
            "method": "POST",
            "path": "/sys-plugin/list",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "Map<String, Object>",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "SysPluginController",
            "wrapper": "list",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/SysPluginController.java",
            "bodyKeys": [
                "category",
                "keyword",
                "page",
                "size"
            ]
        },
        "SysPluginController.detail": {
            "method": "GET",
            "path": "/sys-plugin/detail",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "id"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "id",
                    "type": "Long",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "SysPluginController",
            "wrapper": "detail",
            "responseType": "Result<SysPlugin>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/SysPluginController.java",
            "bodyKeys": []
        },
        "SysPluginController.save": {
            "method": "POST",
            "path": "/sys-plugin/save",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "Map<String, Object>",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "SysPluginController",
            "wrapper": "save",
            "responseType": "Result<Map<String, Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/SysPluginController.java",
            "bodyKeys": [
                "author",
                "category",
                "description",
                "iconUrl",
                "id",
                "manifestJson",
                "name",
                "pluginId",
                "scriptUrl",
                "sriHash",
                "version"
            ]
        },
        "SysPluginController.delete": {
            "method": "POST",
            "path": "/sys-plugin/delete",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "Map<String, Object>",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "SysPluginController",
            "wrapper": "delete",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/SysPluginController.java",
            "bodyKeys": [
                "id"
            ]
        },
        "SysTemplateController.create": {
            "method": "POST",
            "path": "/sys-template/create",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "CreateTemplateReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "SysTemplateController",
            "wrapper": "create",
            "responseType": "Result<String>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/SysTemplateController.java",
            "bodyKeys": []
        },
        "SysTemplateController.setStatus": {
            "method": "POST",
            "path": "/sys-template/setStatus",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "SetStatusReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "SysTemplateController",
            "wrapper": "setStatus",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/SysTemplateController.java",
            "bodyKeys": []
        },
        "SysTemplateController.get": {
            "method": "GET",
            "path": "/sys-template/get",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "id"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "id",
                    "type": "Long",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "SysTemplateController",
            "wrapper": "get",
            "responseType": "Result<SysTemplate>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/SysTemplateController.java",
            "bodyKeys": []
        },
        "SysTextTemplateController.list": {
            "method": "GET",
            "path": "/sys-text-template/list",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [],
            "controller": "SysTextTemplateController",
            "wrapper": "list",
            "responseType": "Result<List<SysTextTemplate>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/SysTextTemplateController.java",
            "bodyKeys": []
        },
        "SysTextTemplateController.get": {
            "method": "GET",
            "path": "/sys-text-template/get",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "code"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "code",
                    "type": "String",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "SysTextTemplateController",
            "wrapper": "get",
            "responseType": "Result<SysTextTemplate>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/SysTextTemplateController.java",
            "bodyKeys": []
        },
        "SysTextTemplateController.save": {
            "method": "POST",
            "path": "/sys-text-template/save",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "template",
                    "type": "SysTextTemplate",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "SysTextTemplateController",
            "wrapper": "save",
            "responseType": "Result<SysTextTemplate>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/SysTextTemplateController.java",
            "bodyKeys": []
        },
        "SysTextTemplateController.delete": {
            "method": "POST",
            "path": "/sys-text-template/delete",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "id"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "id",
                    "type": "Long",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "SysTextTemplateController",
            "wrapper": "delete",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/SysTextTemplateController.java",
            "bodyKeys": []
        },
        "TemplatePageController.saveTheme": {
            "method": "POST",
            "path": "/template-page/saveTheme",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "SaveTemplatePageReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "TemplatePageController",
            "wrapper": "saveTheme",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/TemplatePageController.java",
            "bodyKeys": []
        },
        "TemplatePageController.create": {
            "method": "POST",
            "path": "/template-page/create",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "CreateTemplatePageReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "TemplatePageController",
            "wrapper": "create",
            "responseType": "Result<Long>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/TemplatePageController.java",
            "bodyKeys": []
        },
        "TemplatePageController.delete": {
            "method": "POST",
            "path": "/template-page/delete",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "req",
                    "type": "DeleteTemplatePageReq",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "TemplatePageController",
            "wrapper": "delete",
            "responseType": "Result<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/TemplatePageController.java",
            "bodyKeys": []
        },
        "VirtualOrderController.create": {
            "method": "ANY",
            "path": "/virtual_order",
            "scope": "serverOnly",
            "auth": false,
            "raw": true,
            "query": [],
            "parameters": [],
            "controller": "VirtualOrderController",
            "wrapper": "create",
            "responseType": "ResponseEntity<byte[]>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/VirtualOrderController.java",
            "bodyKeys": []
        },
        "VirtualOrderController.webhook": {
            "method": "ANY",
            "path": "/yourpay/webhook",
            "scope": "serverOnly",
            "auth": false,
            "raw": true,
            "query": [],
            "parameters": [],
            "controller": "VirtualOrderController",
            "wrapper": "webhook",
            "responseType": "ResponseEntity<byte[]>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/VirtualOrderController.java",
            "bodyKeys": []
        },
        "StorefrontV2Controller.page.page-v2": {
            "method": "GET",
            "path": "/page-v2",
            "scope": "serverOnly",
            "auth": false,
            "raw": true,
            "query": [],
            "parameters": [],
            "controller": "StorefrontV2Controller",
            "wrapper": "pagePageV2",
            "responseType": "ResponseEntity<String>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2Controller.java",
            "bodyKeys": []
        },
        "StorefrontV2Controller.page.page-v2.pathpath": {
            "method": "GET",
            "path": "/page-v2/{*path}",
            "scope": "serverOnly",
            "auth": false,
            "raw": true,
            "query": [],
            "parameters": [],
            "controller": "StorefrontV2Controller",
            "wrapper": "pagePageV2Pathpath",
            "responseType": "ResponseEntity<String>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2Controller.java",
            "bodyKeys": []
        },
        "StorefrontV2EditorController.bridge": {
            "method": "GET",
            "path": "/storefront-v2/editor-bridge",
            "scope": "serverOnly",
            "auth": false,
            "raw": true,
            "query": [],
            "parameters": [],
            "controller": "StorefrontV2EditorController",
            "wrapper": "bridge",
            "responseType": "ResponseEntity<String>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2EditorController.java",
            "bodyKeys": []
        },
        "StorefrontV2EditorController.preview.page-v2": {
            "method": "POST",
            "path": "/page-v2",
            "scope": "serverOnly",
            "auth": false,
            "raw": true,
            "query": [
                "previewTicket"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "previewTicket",
                    "type": "String",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "StorefrontV2EditorController",
            "wrapper": "previewPageV2",
            "responseType": "ResponseEntity<String>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2EditorController.java",
            "bodyKeys": []
        },
        "StorefrontV2EditorController.preview.page-v2.pathpath": {
            "method": "POST",
            "path": "/page-v2/{*path}",
            "scope": "serverOnly",
            "auth": false,
            "raw": true,
            "query": [
                "previewTicket"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "previewTicket",
                    "type": "String",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "StorefrontV2EditorController",
            "wrapper": "previewPageV2Pathpath",
            "responseType": "ResponseEntity<String>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2EditorController.java",
            "bodyKeys": []
        },
        "StorefrontV2ManagementController.list.shop-page-config-v2.list": {
            "method": "GET",
            "path": "/shop-page-config-v2/list",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "decorationId"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "decorationId",
                    "type": "Long",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestHeader",
                    "name": "X-Decoration-Token",
                    "type": "String",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "StorefrontV2ManagementController",
            "wrapper": "listShopPageConfigV2List",
            "responseType": "Result<?>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2ManagementController.java",
            "bodyKeys": []
        },
        "StorefrontV2ManagementController.list.shop-page-component.list": {
            "method": "GET",
            "path": "/shop-page-component/list",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "decorationId"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "decorationId",
                    "type": "Long",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestHeader",
                    "name": "X-Decoration-Token",
                    "type": "String",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "StorefrontV2ManagementController",
            "wrapper": "listShopPageComponentList",
            "responseType": "Result<?>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2ManagementController.java",
            "bodyKeys": []
        },
        "StorefrontV2ManagementController.get.shop-page-config-v2.get": {
            "method": "GET",
            "path": "/shop-page-config-v2/get",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "id",
                "decorationId",
                "componentSource"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "id",
                    "type": "String",
                    "required": true,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "decorationId",
                    "type": "Long",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "componentSource",
                    "type": "String",
                    "required": false,
                    "default": "shop"
                },
                {
                    "kind": "RequestHeader",
                    "name": "X-Decoration-Token",
                    "type": "String",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "StorefrontV2ManagementController",
            "wrapper": "getShopPageConfigV2Get",
            "responseType": "Result<?>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2ManagementController.java",
            "bodyKeys": []
        },
        "StorefrontV2ManagementController.get.shop-page-component.get": {
            "method": "GET",
            "path": "/shop-page-component/get",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "id",
                "decorationId",
                "componentSource"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "id",
                    "type": "String",
                    "required": true,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "decorationId",
                    "type": "Long",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "componentSource",
                    "type": "String",
                    "required": false,
                    "default": "shop"
                },
                {
                    "kind": "RequestHeader",
                    "name": "X-Decoration-Token",
                    "type": "String",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "StorefrontV2ManagementController",
            "wrapper": "getShopPageComponentGet",
            "responseType": "Result<?>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2ManagementController.java",
            "bodyKeys": []
        },
        "StorefrontV2ManagementController.savePage": {
            "method": "POST",
            "path": "/shop-page-config-v2/save",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "decorationId"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "decorationId",
                    "type": "Long",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestHeader",
                    "name": "X-Decoration-Token",
                    "type": "String",
                    "required": true,
                    "default": null
                },
                {
                    "kind": "RequestBody",
                    "name": "draft",
                    "type": "StorefrontV2ManagementService.PageDraft",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "StorefrontV2ManagementController",
            "wrapper": "savePage",
            "responseType": "Result<?>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2ManagementController.java",
            "bodyKeys": []
        },
        "StorefrontV2ManagementController.saveComponent": {
            "method": "POST",
            "path": "/shop-page-component/save",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "decorationId"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "decorationId",
                    "type": "Long",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestHeader",
                    "name": "X-Decoration-Token",
                    "type": "String",
                    "required": true,
                    "default": null
                },
                {
                    "kind": "RequestBody",
                    "name": "draft",
                    "type": "StorefrontV2ManagementService.ComponentDraft",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "StorefrontV2ManagementController",
            "wrapper": "saveComponent",
            "responseType": "Result<?>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2ManagementController.java",
            "bodyKeys": []
        },
        "StorefrontV2ManagementController.publishBatch": {
            "method": "POST",
            "path": "/shop-page-config-v2/publish-batch",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "decorationId"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "decorationId",
                    "type": "Long",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestHeader",
                    "name": "X-Decoration-Token",
                    "type": "String",
                    "required": true,
                    "default": null
                },
                {
                    "kind": "RequestBody",
                    "name": "batch",
                    "type": "PublishBatch",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "StorefrontV2ManagementController",
            "wrapper": "publishBatch",
            "responseType": "Result<?>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2ManagementController.java",
            "bodyKeys": []
        },
        "StorefrontV2ManagementController.pageAction.shop-page-config-v2.publish": {
            "method": "POST",
            "path": "/shop-page-config-v2/publish",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "decorationId"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "decorationId",
                    "type": "Long",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestHeader",
                    "name": "X-Decoration-Token",
                    "type": "String",
                    "required": true,
                    "default": null
                },
                {
                    "kind": "RequestBody",
                    "name": "action",
                    "type": "Action",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "StorefrontV2ManagementController",
            "wrapper": "pageActionShopPageConfigV2Publish",
            "responseType": "Result<?>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2ManagementController.java",
            "bodyKeys": []
        },
        "StorefrontV2ManagementController.pageAction.shop-page-config-v2.rollback": {
            "method": "POST",
            "path": "/shop-page-config-v2/rollback",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "decorationId"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "decorationId",
                    "type": "Long",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestHeader",
                    "name": "X-Decoration-Token",
                    "type": "String",
                    "required": true,
                    "default": null
                },
                {
                    "kind": "RequestBody",
                    "name": "action",
                    "type": "Action",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "StorefrontV2ManagementController",
            "wrapper": "pageActionShopPageConfigV2Rollback",
            "responseType": "Result<?>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2ManagementController.java",
            "bodyKeys": []
        },
        "StorefrontV2ManagementController.pageAction.shop-page-config-v2.disable": {
            "method": "POST",
            "path": "/shop-page-config-v2/disable",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "decorationId"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "decorationId",
                    "type": "Long",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestHeader",
                    "name": "X-Decoration-Token",
                    "type": "String",
                    "required": true,
                    "default": null
                },
                {
                    "kind": "RequestBody",
                    "name": "action",
                    "type": "Action",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "StorefrontV2ManagementController",
            "wrapper": "pageActionShopPageConfigV2Disable",
            "responseType": "Result<?>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2ManagementController.java",
            "bodyKeys": []
        },
        "StorefrontV2ManagementController.pageAction.shop-page-config-v2.delete": {
            "method": "POST",
            "path": "/shop-page-config-v2/delete",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "decorationId"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "decorationId",
                    "type": "Long",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestHeader",
                    "name": "X-Decoration-Token",
                    "type": "String",
                    "required": true,
                    "default": null
                },
                {
                    "kind": "RequestBody",
                    "name": "action",
                    "type": "Action",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "StorefrontV2ManagementController",
            "wrapper": "pageActionShopPageConfigV2Delete",
            "responseType": "Result<?>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2ManagementController.java",
            "bodyKeys": []
        },
        "StorefrontV2ManagementController.componentAction.shop-page-component.publish": {
            "method": "POST",
            "path": "/shop-page-component/publish",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "decorationId"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "decorationId",
                    "type": "Long",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestHeader",
                    "name": "X-Decoration-Token",
                    "type": "String",
                    "required": true,
                    "default": null
                },
                {
                    "kind": "RequestBody",
                    "name": "action",
                    "type": "Action",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "StorefrontV2ManagementController",
            "wrapper": "componentActionShopPageComponentPublish",
            "responseType": "Result<?>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2ManagementController.java",
            "bodyKeys": []
        },
        "StorefrontV2ManagementController.componentAction.shop-page-component.disable": {
            "method": "POST",
            "path": "/shop-page-component/disable",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "decorationId"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "decorationId",
                    "type": "Long",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestHeader",
                    "name": "X-Decoration-Token",
                    "type": "String",
                    "required": true,
                    "default": null
                },
                {
                    "kind": "RequestBody",
                    "name": "action",
                    "type": "Action",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "StorefrontV2ManagementController",
            "wrapper": "componentActionShopPageComponentDisable",
            "responseType": "Result<?>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2ManagementController.java",
            "bodyKeys": []
        },
        "StorefrontV2ManagementController.componentAction.shop-page-component.delete": {
            "method": "POST",
            "path": "/shop-page-component/delete",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "decorationId"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "decorationId",
                    "type": "Long",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestHeader",
                    "name": "X-Decoration-Token",
                    "type": "String",
                    "required": true,
                    "default": null
                },
                {
                    "kind": "RequestBody",
                    "name": "action",
                    "type": "Action",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "StorefrontV2ManagementController",
            "wrapper": "componentActionShopPageComponentDelete",
            "responseType": "Result<?>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2ManagementController.java",
            "bodyKeys": []
        },
        "StorefrontV2ManagementController.preview": {
            "method": "POST",
            "path": "/shop-page-config-v2/preview-token",
            "scope": "admin",
            "auth": false,
            "raw": false,
            "query": [
                "decorationId"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "decorationId",
                    "type": "Long",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestHeader",
                    "name": "X-Decoration-Token",
                    "type": "String",
                    "required": true,
                    "default": null
                },
                {
                    "kind": "RequestBody",
                    "name": "preview",
                    "type": "Preview",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "StorefrontV2ManagementController",
            "wrapper": "preview",
            "responseType": "ResponseEntity<Result<?>>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2ManagementController.java",
            "bodyKeys": []
        },
        "StorefrontV2WorkspaceController.entry": {
            "method": "POST",
            "path": "/storefront-v2/editor-entry",
            "scope": "serverOnly",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestHeader",
                    "name": "X-Decoration-Token",
                    "type": "String",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestBody",
                    "name": "entry",
                    "type": "Entry",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "StorefrontV2WorkspaceController",
            "wrapper": "entry",
            "responseType": "ResponseEntity<?>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2WorkspaceController.java",
            "bodyKeys": []
        },
        "StorefrontV2WorkspaceController.open": {
            "method": "POST",
            "path": "/storefront-v2/workspace/open",
            "scope": "serverOnly",
            "auth": false,
            "raw": true,
            "query": [
                "exchangeTicket"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "exchangeTicket",
                    "type": "String",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "StorefrontV2WorkspaceController",
            "wrapper": "open",
            "responseType": "ResponseEntity<Void>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2WorkspaceController.java",
            "bodyKeys": []
        },
        "StorefrontV2WorkspaceController.frontendWorkspace": {
            "method": "GET",
            "path": "/",
            "scope": "serverOnly",
            "auth": false,
            "raw": false,
            "query": [
                "token",
                "decorationId",
                "storeOrigin",
                "publicPath"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "token",
                    "type": "String",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "decorationId",
                    "type": "Long",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "storeOrigin",
                    "type": "String",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "publicPath",
                    "type": "String",
                    "required": false,
                    "default": null
                }
            ],
            "controller": "StorefrontV2WorkspaceController",
            "wrapper": "frontendWorkspace",
            "responseType": "ResponseEntity<?>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2WorkspaceController.java",
            "bodyKeys": []
        },
        "StorefrontV2WorkspaceController.workspace": {
            "method": "GET",
            "path": "/storefront-v2/workspace",
            "scope": "serverOnly",
            "auth": false,
            "raw": true,
            "query": [
                "token",
                "decorationId",
                "storeOrigin",
                "publicPath"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "token",
                    "type": "String",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "decorationId",
                    "type": "Long",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "storeOrigin",
                    "type": "String",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "publicPath",
                    "type": "String",
                    "required": false,
                    "default": null
                }
            ],
            "controller": "StorefrontV2WorkspaceController",
            "wrapper": "workspace",
            "responseType": "ResponseEntity<?>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2WorkspaceController.java",
            "bodyKeys": []
        },
        "StorefrontV2WorkspaceController.resume": {
            "method": "GET",
            "path": "/storefront-v2/workspace/resume",
            "scope": "serverOnly",
            "auth": false,
            "raw": true,
            "query": [
                "storeOrigin",
                "publicPath",
                "decorationId"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "storeOrigin",
                    "type": "String",
                    "required": true,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "publicPath",
                    "type": "String",
                    "required": true,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "decorationId",
                    "type": "Long",
                    "required": false,
                    "default": null
                }
            ],
            "controller": "StorefrontV2WorkspaceController",
            "wrapper": "resume",
            "responseType": "ResponseEntity<String>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2WorkspaceController.java",
            "bodyKeys": []
        },
        "StorefrontV2WorkspaceController.call": {
            "method": "POST",
            "path": "/storefront-v2/workspace/api",
            "scope": "serverOnly",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "operation",
                    "type": "Operation",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "StorefrontV2WorkspaceController",
            "wrapper": "call",
            "responseType": "ResponseEntity<?>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2WorkspaceController.java",
            "bodyKeys": []
        },
        "StorefrontV2WorkspaceController.upload": {
            "method": "POST",
            "path": "/storefront-v2/workspace/media",
            "scope": "serverOnly",
            "auth": false,
            "raw": false,
            "query": [
                "file"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "file",
                    "type": "org.springframework.web.multipart.MultipartFile",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "StorefrontV2WorkspaceController",
            "wrapper": "upload",
            "responseType": "ResponseEntity<?>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2WorkspaceController.java",
            "bodyKeys": []
        },
        "CountryController.list": {
            "method": "GET",
            "path": "/country/list",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [],
            "controller": "CountryController",
            "wrapper": "list",
            "responseType": "Result<List<CountryOption>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/CountryController.java",
            "bodyKeys": []
        },
        "CountryController.states": {
            "method": "GET",
            "path": "/country/states",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [
                "country",
                "query",
                "limit"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "country",
                    "type": "String",
                    "required": true,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "query",
                    "type": "String",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "limit",
                    "type": "Integer",
                    "required": false,
                    "default": null
                }
            ],
            "controller": "CountryController",
            "wrapper": "states",
            "responseType": "Result<List<StateOption>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/CountryController.java",
            "bodyKeys": []
        },
        "CountryController.cities": {
            "method": "GET",
            "path": "/country/cities",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [
                "country",
                "stateId",
                "query",
                "limit"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "country",
                    "type": "String",
                    "required": true,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "stateId",
                    "type": "String",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "query",
                    "type": "String",
                    "required": true,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "limit",
                    "type": "Integer",
                    "required": false,
                    "default": null
                }
            ],
            "controller": "CountryController",
            "wrapper": "cities",
            "responseType": "Result<List<CityOption>>",
            "source": "backend/src/main/java/com/hxj/shopcc/controller/CountryController.java",
            "bodyKeys": []
        },
        "StorefrontV2ProductConfigController.get": {
            "method": "GET",
            "path": "/storefront-v2/product-config",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [
                "decorationId",
                "productId",
                "routeName",
                "configKey",
                "schemaVersion"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "decorationId",
                    "type": "Long",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "productId",
                    "type": "String",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "routeName",
                    "type": "String",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "configKey",
                    "type": "String",
                    "required": true,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "schemaVersion",
                    "type": "int",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "StorefrontV2ProductConfigController",
            "wrapper": "get",
            "responseType": "Result<Object>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2ProductConfigController.java",
            "bodyKeys": []
        },
        "ReviewV2Controller.order": {
            "method": "GET",
            "path": "/review/v2/order",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [
                "orderId"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "orderId",
                    "type": "long",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "ReviewV2Controller",
            "wrapper": "order",
            "responseType": "Result<Map<String,Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/ReviewV2Controller.java",
            "bodyKeys": []
        },
        "ReviewV2Controller.orders": {
            "method": "GET",
            "path": "/review/v2/orders",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [
                "orderIds"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "orderIds",
                    "type": "String",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "ReviewV2Controller",
            "wrapper": "orders",
            "responseType": "Result<Map<String,Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/ReviewV2Controller.java",
            "bodyKeys": []
        },
        "ReviewV2Controller.submit": {
            "method": "POST",
            "path": "/review/v2/submit",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "body",
                    "type": "StorefrontReviewService.Submit",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "ReviewV2Controller",
            "wrapper": "submit",
            "responseType": "Result<Map<String,Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/ReviewV2Controller.java",
            "bodyKeys": []
        },
        "ReviewV2Controller.remove": {
            "method": "POST",
            "path": "/review/v2/remove",
            "scope": "storefront",
            "auth": true,
            "raw": false,
            "query": [],
            "parameters": [
                {
                    "kind": "RequestBody",
                    "name": "body",
                    "type": "RemoveReview",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "ReviewV2Controller",
            "wrapper": "remove",
            "responseType": "{reviewId: string, deleted: true}",
            "source": "rust-backend/src/reviews_v2/buyer.rs",
            "bodyKeys": [
                "reviewId"
            ]
        },
        "ReviewV2Controller.photos": {
            "method": "POST",
            "path": "/review/v2/photos",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [
                "orderId"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "orderId",
                    "type": "long",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "ReviewV2Controller",
            "wrapper": "photos",
            "responseType": "Result<Map<String,Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/ReviewV2Controller.java",
            "bodyKeys": []
        },
        "ReviewV2Controller.page": {
            "method": "GET",
            "path": "/review/v2/page",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [
                "productId",
                "page",
                "size",
                "rating",
                "photosOnly"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "productId",
                    "type": "long",
                    "required": true,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "page",
                    "type": "int",
                    "required": false,
                    "default": "1"
                },
                {
                    "kind": "RequestParam",
                    "name": "size",
                    "type": "int",
                    "required": false,
                    "default": "8"
                },
                {
                    "kind": "RequestParam",
                    "name": "rating",
                    "type": "Integer",
                    "required": false,
                    "default": null
                },
                {
                    "kind": "RequestParam",
                    "name": "photosOnly",
                    "type": "boolean",
                    "required": false,
                    "default": "false"
                }
            ],
            "controller": "ReviewV2Controller",
            "wrapper": "page",
            "responseType": "Result<Map<String,Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/ReviewV2Controller.java",
            "bodyKeys": []
        },
        "ReviewV2Controller.summary": {
            "method": "GET",
            "path": "/review/v2/summary",
            "scope": "storefront",
            "auth": false,
            "raw": false,
            "query": [
                "productId"
            ],
            "parameters": [
                {
                    "kind": "RequestParam",
                    "name": "productId",
                    "type": "long",
                    "required": true,
                    "default": null
                }
            ],
            "controller": "ReviewV2Controller",
            "wrapper": "summary",
            "responseType": "Result<Map<String,Object>>",
            "source": "backend/src/main/java/com/hxj/shopcc/storefront/controller/ReviewV2Controller.java",
            "bodyKeys": []
        }
    };
})(ShopccV2 || (ShopccV2 = {}));
// Generated from Java controllers by scripts/build.py. Do not edit.
var ShopccV2;
(function (ShopccV2) {
    function createApiControllers(call) {
        return {
            ArticleController: {
                detail: (args, options) => call("ArticleController.detail", args, options),
                page: (args, options) => call("ArticleController.page", args, options),
                titles: (args = {}, options) => call("ArticleController.titles", args, options),
            },
            AuthController: {
                sendCode: (args, options) => call("AuthController.sendCode", args, options),
                verifyCode: (args, options) => call("AuthController.verifyCode", args, options),
                register: (args, options) => call("AuthController.register", args, options),
                me: (args = {}, options) => call("AuthController.me", args, options),
            },
            BDomainProxyController: {
                proxy: (args = {}, options) => call("BDomainProxyController.proxy", args, options),
            },
            BlogController: {
                detail: (args, options) => call("BlogController.detail", args, options),
                page: (args, options) => call("BlogController.page", args, options),
                titles: (args = {}, options) => call("BlogController.titles", args, options),
            },
            BundleComboController: {
                detail: (args, options) => call("BundleComboController.detail", args, options),
            },
            BundleController: {
                detail: (args, options) => call("BundleController.detail", args, options),
            },
            CartController: {
                get: (args = {}, options) => call("CartController.get", args, options),
                add: (args, options) => call("CartController.add", args, options),
                update: (args, options) => call("CartController.update", args, options),
                remove: (args, options) => call("CartController.remove", args, options),
                clear: (args = {}, options) => call("CartController.clear", args, options),
                merge: (args, options) => call("CartController.merge", args, options),
            },
            CheckoutController: {
                getCheckoutUrl: (args, options) => call("CheckoutController.getCheckoutUrl", args, options),
                getCheckoutUrlLegacy: (args, options) => call("CheckoutController.getCheckoutUrlLegacy", args, options),
                getPaymentUrls: (args, options) => call("CheckoutController.getPaymentUrls", args, options),
            },
            CollectionController: {
                list: (args = {}, options) => call("CollectionController.list", args, options),
                detail: (args, options) => call("CollectionController.detail", args, options),
            },
            CurrencyController: {
                shopCurrencies: (args = {}, options) => call("CurrencyController.shopCurrencies", args, options),
            },
            CustomerController: {
                profile: (args = {}, options) => call("CustomerController.profile", args, options),
                updateProfile: (args, options) => call("CustomerController.updateProfile", args, options),
                addresses: (args = {}, options) => call("CustomerController.addresses", args, options),
            },
            DiscountController: {
                apply: (args, options) => call("DiscountController.apply", args, options),
                activity: (args, options) => call("DiscountController.activity", args, options),
                productActivities: (args, options) => call("DiscountController.productActivities", args, options),
                checkoutActivities: (args, options) => call("DiscountController.checkoutActivities", args, options),
            },
            DomainController: {
                bind: (args, options) => call("DomainController.bind", args, options),
                verify: (args, options) => call("DomainController.verify", args, options),
                unbind: (args, options) => call("DomainController.unbind", args, options),
                list: (args = {}, options) => call("DomainController.list", args, options),
            },
            DomainRoutingProofController: {
                proof: (args, options) => call("DomainRoutingProofController.proof", args, options),
            },
            EmailController: {
                send: (args, options) => call("EmailController.send", args, options),
                settingList: (args = {}, options) => call("EmailController.settingList", args, options),
                settingToggle: (args, options) => call("EmailController.settingToggle", args, options),
                settingBatch: (args, options) => call("EmailController.settingBatch", args, options),
                recordList: (args, options) => call("EmailController.recordList", args, options),
            },
            EmailEntryController: {
                record: (args, options) => call("EmailEntryController.record", args, options),
            },
            EmailOpenController: {
                image: (args, options) => call("EmailOpenController.image", args, options),
                head: (args, options) => call("EmailOpenController.head", args, options),
            },
            EmailTemplateController: {
                list: (args = {}, options) => call("EmailTemplateController.list", args, options),
                get: (args, options) => call("EmailTemplateController.get", args, options),
                save: (args, options) => call("EmailTemplateController.save", args, options),
                delete: (args, options) => call("EmailTemplateController.delete", args, options),
            },
            EventController: {
                track: (args, options) => call("EventController.track", args, options),
                trackBatch: (args, options) => call("EventController.trackBatch", args, options),
                realtime: (args = {}, options) => call("EventController.realtime", args, options),
                recentProducts: (args = {}, options) => call("EventController.recentProducts", args, options),
                recentPages: (args = {}, options) => call("EventController.recentPages", args, options),
                recentCollections: (args = {}, options) => call("EventController.recentCollections", args, options),
                todayFunnel: (args = {}, options) => call("EventController.todayFunnel", args, options),
                funnelDetail: (args = {}, options) => call("EventController.funnelDetail", args, options),
                funnel: (args = {}, options) => call("EventController.funnel", args, options),
            },
            FreePayProxyController: {
                proxy: (args = {}, options) => call("FreePayProxyController.proxy", args, options),
            },
            GuestMessageController: {
                submit: (args, options) => call("GuestMessageController.submit", args, options),
                image: (args, options) => call("GuestMessageController.image", args, options),
            },
            InsuranceProxyController: {
                calcPrice: (args, options) => call("InsuranceProxyController.calcPrice", args, options),
            },
            MediaController: {
                upload: (args, options) => call("MediaController.upload", args, options),
                page: (args, options) => call("MediaController.page", args, options),
                serve: (args, options) => call("MediaController.serve", args, options),
            },
            MenuNavigationController: {
                list: (args = {}, options) => call("MenuNavigationController.list", args, options),
                get: (args, options) => call("MenuNavigationController.get", args, options),
            },
            NewsletterController: {
                subscribe: (args, options) => call("NewsletterController.subscribe", args, options),
                templates: (args = {}, options) => call("NewsletterController.templates", args, options),
            },
            OrderController: {
                create: (args, options) => call("OrderController.create", args, options),
                createLead: (args, options) => call("OrderController.createLead", args, options),
                abandonLead: (args, options) => call("OrderController.abandonLead", args, options),
                createV2: (args, options) => call("OrderController.createV2", args, options),
                virtualCreate: (args, options) => call("OrderController.virtualCreate", args, options),
                detail: (args, options) => call("OrderController.detail", args, options),
                list: (args, options) => call("OrderController.list", args, options),
                cancel: (args, options) => call("OrderController.cancel", args, options),
                paymentResult: (args, options) => call("OrderController.paymentResult", args, options),
                shipment: (args, options) => call("OrderController.shipment", args, options),
            },
            OrderRecoveryController: {
                get: (args, options) => call("OrderRecoveryController.get", args, options),
                continuePayment: (args, options) => call("OrderRecoveryController.continuePayment", args, options),
            },
            PaymentController: {
                methods: (args = {}, options) => call("PaymentController.methods", args, options),
            },
            PaymentNotifyController: {
                notify: (args, options) => call("PaymentNotifyController.notify", args, options),
            },
            PaymentNotifyV2Controller: {
                notify: (args, options) => call("PaymentNotifyV2Controller.notify", args, options),
            },
            PixelController: {
                active: (args = {}, options) => call("PixelController.active", args, options),
                list: (args = {}, options) => call("PixelController.list", args, options),
                get: (args, options) => call("PixelController.get", args, options),
                save: (args, options) => call("PixelController.save", args, options),
                delete: (args, options) => call("PixelController.delete", args, options),
            },
            PluginController: {
                getEnabled: (args = {}, options) => call("PluginController.getEnabled", args, options),
                list: (args, options) => call("PluginController.list", args, options),
                install: (args, options) => call("PluginController.install", args, options),
                upgrade: (args, options) => call("PluginController.upgrade", args, options),
                enable: (args, options) => call("PluginController.enable", args, options),
                disable: (args, options) => call("PluginController.disable", args, options),
                delete: (args, options) => call("PluginController.delete", args, options),
                saveConfig: (args, options) => call("PluginController.saveConfig", args, options),
                recentPurchasesPopupData: (args = {}, options) => call("PluginController.recentPurchasesPopupData", args, options),
            },
            ProductController: {
                listAll: (args = {}, options) => call("ProductController.listAll", args, options),
                page: (args, options) => call("ProductController.page", args, options),
                listPage: (args, options) => call("ProductController.listPage", args, options),
                detail: (args, options) => call("ProductController.detail", args, options),
                skuBatch: (args, options) => call("ProductController.skuBatch", args, options),
                titles: (args = {}, options) => call("ProductController.titles", args, options),
                incrementCartCount: (args, options) => call("ProductController.incrementCartCount", args, options),
            },
            ProductReviewController: {
                page: (args, options) => call("ProductReviewController.page", args, options),
                allPage: (args, options) => call("ProductReviewController.allPage", args, options),
                summary: (args, options) => call("ProductReviewController.summary", args, options),
            },
            ProductTagController: {
                list: (args = {}, options) => call("ProductTagController.list", args, options),
            },
            SeoController: {
                robots: (args = {}, options) => call("SeoController.robots", args, options),
                sitemap: (args = {}, options) => call("SeoController.sitemap", args, options),
            },
            SeoHeadController: {
                headSeoHead: (args = {}, options) => call("SeoHeadController.head.seo.head", args, options),
                headSeoHeadPath: (args = {}, options) => call("SeoHeadController.head.seo.head.path", args, options),
            },
            ShippingController: {
                methods: (args = {}, options) => call("ShippingController.methods", args, options),
            },
            ShopBlockPresetController: {
                getById: (args, options) => call("ShopBlockPresetController.getById", args, options),
                listByShop: (args, options) => call("ShopBlockPresetController.listByShop", args, options),
                save: (args, options) => call("ShopBlockPresetController.save", args, options),
                delete: (args, options) => call("ShopBlockPresetController.delete", args, options),
            },
            ShopController: {
                info: (args = {}, options) => call("ShopController.info", args, options),
            },
            ShopDomainManagementController: {
                call: (args, options) => call("ShopDomainManagementController.call", args, options),
            },
            ShopPageConfigController: {
                getAllRoute: (args = {}, options) => call("ShopPageConfigController.getAllRoute", args, options),
                getTheme: (args, options) => call("ShopPageConfigController.getTheme", args, options),
                saveTheme: (args, options) => call("ShopPageConfigController.saveTheme", args, options),
                create: (args, options) => call("ShopPageConfigController.create", args, options),
                createProductPage: (args, options) => call("ShopPageConfigController.createProductPage", args, options),
                restoreProductPage: (args, options) => call("ShopPageConfigController.restoreProductPage", args, options),
                createCollectionPage: (args, options) => call("ShopPageConfigController.createCollectionPage", args, options),
                restoreCollectionPage: (args, options) => call("ShopPageConfigController.restoreCollectionPage", args, options),
                delete: (args, options) => call("ShopPageConfigController.delete", args, options),
                validateEditToken: (args, options) => call("ShopPageConfigController.validateEditToken", args, options),
            },
            ShopSeoConfigController: {
                get: (args, options) => call("ShopSeoConfigController.get", args, options),
            },
            SysConfigController: {
                all: (args = {}, options) => call("SysConfigController.all", args, options),
                get: (args, options) => call("SysConfigController.get", args, options),
            },
            SysPluginController: {
                list: (args, options) => call("SysPluginController.list", args, options),
                detail: (args, options) => call("SysPluginController.detail", args, options),
                save: (args, options) => call("SysPluginController.save", args, options),
                delete: (args, options) => call("SysPluginController.delete", args, options),
            },
            SysTemplateController: {
                create: (args, options) => call("SysTemplateController.create", args, options),
                setStatus: (args, options) => call("SysTemplateController.setStatus", args, options),
                get: (args, options) => call("SysTemplateController.get", args, options),
            },
            SysTextTemplateController: {
                list: (args = {}, options) => call("SysTextTemplateController.list", args, options),
                get: (args, options) => call("SysTextTemplateController.get", args, options),
                save: (args, options) => call("SysTextTemplateController.save", args, options),
                delete: (args, options) => call("SysTextTemplateController.delete", args, options),
            },
            TemplatePageController: {
                saveTheme: (args, options) => call("TemplatePageController.saveTheme", args, options),
                create: (args, options) => call("TemplatePageController.create", args, options),
                delete: (args, options) => call("TemplatePageController.delete", args, options),
            },
            VirtualOrderController: {
                create: (args = {}, options) => call("VirtualOrderController.create", args, options),
                webhook: (args = {}, options) => call("VirtualOrderController.webhook", args, options),
            },
            StorefrontV2Controller: {
                pagePageV2: (args = {}, options) => call("StorefrontV2Controller.page.page-v2", args, options),
                pagePageV2Pathpath: (args = {}, options) => call("StorefrontV2Controller.page.page-v2.pathpath", args, options),
            },
            StorefrontV2EditorController: {
                bridge: (args = {}, options) => call("StorefrontV2EditorController.bridge", args, options),
                previewPageV2: (args, options) => call("StorefrontV2EditorController.preview.page-v2", args, options),
                previewPageV2Pathpath: (args, options) => call("StorefrontV2EditorController.preview.page-v2.pathpath", args, options),
            },
            StorefrontV2ManagementController: {
                listShopPageConfigV2List: (args = {}, options) => call("StorefrontV2ManagementController.list.shop-page-config-v2.list", args, options),
                listShopPageComponentList: (args = {}, options) => call("StorefrontV2ManagementController.list.shop-page-component.list", args, options),
                getShopPageConfigV2Get: (args, options) => call("StorefrontV2ManagementController.get.shop-page-config-v2.get", args, options),
                getShopPageComponentGet: (args, options) => call("StorefrontV2ManagementController.get.shop-page-component.get", args, options),
                savePage: (args, options) => call("StorefrontV2ManagementController.savePage", args, options),
                saveComponent: (args, options) => call("StorefrontV2ManagementController.saveComponent", args, options),
                publishBatch: (args, options) => call("StorefrontV2ManagementController.publishBatch", args, options),
                pageActionShopPageConfigV2Publish: (args, options) => call("StorefrontV2ManagementController.pageAction.shop-page-config-v2.publish", args, options),
                pageActionShopPageConfigV2Rollback: (args, options) => call("StorefrontV2ManagementController.pageAction.shop-page-config-v2.rollback", args, options),
                pageActionShopPageConfigV2Disable: (args, options) => call("StorefrontV2ManagementController.pageAction.shop-page-config-v2.disable", args, options),
                pageActionShopPageConfigV2Delete: (args, options) => call("StorefrontV2ManagementController.pageAction.shop-page-config-v2.delete", args, options),
                componentActionShopPageComponentPublish: (args, options) => call("StorefrontV2ManagementController.componentAction.shop-page-component.publish", args, options),
                componentActionShopPageComponentDisable: (args, options) => call("StorefrontV2ManagementController.componentAction.shop-page-component.disable", args, options),
                componentActionShopPageComponentDelete: (args, options) => call("StorefrontV2ManagementController.componentAction.shop-page-component.delete", args, options),
                preview: (args, options) => call("StorefrontV2ManagementController.preview", args, options),
            },
            StorefrontV2WorkspaceController: {
                entry: (args, options) => call("StorefrontV2WorkspaceController.entry", args, options),
                open: (args, options) => call("StorefrontV2WorkspaceController.open", args, options),
                frontendWorkspace: (args = {}, options) => call("StorefrontV2WorkspaceController.frontendWorkspace", args, options),
                workspace: (args = {}, options) => call("StorefrontV2WorkspaceController.workspace", args, options),
                resume: (args, options) => call("StorefrontV2WorkspaceController.resume", args, options),
                call: (args, options) => call("StorefrontV2WorkspaceController.call", args, options),
                upload: (args, options) => call("StorefrontV2WorkspaceController.upload", args, options),
            },
            CountryController: {
                list: (args = {}, options) => call("CountryController.list", args, options),
                states: (args, options) => call("CountryController.states", args, options),
                cities: (args, options) => call("CountryController.cities", args, options),
            },
            StorefrontV2ProductConfigController: {
                get: (args, options) => call("StorefrontV2ProductConfigController.get", args, options),
            },
            ReviewV2Controller: {
                order: (args, options) => call("ReviewV2Controller.order", args, options),
                orders: (args, options) => call("ReviewV2Controller.orders", args, options),
                submit: (args, options) => call("ReviewV2Controller.submit", args, options),
                remove: (args, options) => call("ReviewV2Controller.remove", args, options),
                photos: (args, options) => call("ReviewV2Controller.photos", args, options),
                page: (args, options) => call("ReviewV2Controller.page", args, options),
                summary: (args, options) => call("ReviewV2Controller.summary", args, options),
            },
        };
    }
    ShopccV2.createApiControllers = createApiControllers;
})(ShopccV2 || (ShopccV2 = {}));
var ShopccV2;
(function (ShopccV2) {
    const pixelWindow = window;
    const pixelNonce = document.currentScript?.nonce || '';
    const vendorInstances = new Map();
    let metaScript;
    let ownsTikTokStub = false;
    let newsbreakQueue = Promise.resolve();
    // 标准事件名以各平台官网为准；地址/物流三端均无标准事件，沿用电商业界自定义英文名便于事件管理识别。
    // Meta：https://developers.facebook.com/documentation/meta-pixel/reference （无 AddShippingInfo，须 trackCustom）
    // TikTok：https://business-api.tiktok.com/portal/docs/supported-pixel-events/v1.3 （无地址/物流标准事件）
    // NewsBreak：官方漏斗无地址/物流，nbNames 不映射这两步。
    const fbNames = { page_view: 'PageView', product_view: 'ViewContent', add_to_cart: 'AddToCart',
        checkout_start: 'InitiateCheckout', address_add: 'AddShippingInfo', shipping_select: 'SelectShippingMethod', payment_select: 'AddPaymentInfo' };
    const tkNames = { page_view: 'PageView', product_view: 'ViewContent', add_to_cart: 'AddToCart', checkout_start: 'InitiateCheckout',
        address_add: 'AddShippingInfo', shipping_select: 'SelectShippingMethod', payment_select: 'AddPaymentInfo' };
    // order_success→place_an_order 仅 NewsBreak 浏览器打点；Meta Purchase / TK PlaceAnOrder 仍走服务端。
    const nbNames = { page_view: 'pageload', product_view: 'view_content', add_to_cart: 'add_to_cart',
        checkout_start: 'initiate_checkout', payment_select: 'add_payment_info', order_success: 'place_an_order' };
    const moneyEvents = new Set(['product_view', 'add_to_cart', 'checkout_start', 'payment_select', 'order_success']);
    const browserPixelEvents = new Set([...Object.keys(fbNames), ...Object.keys(tkNames), ...Object.keys(nbNames)]);
    function normalizePixelCode(value) {
        const normalized = value?.trim().toLowerCase();
        return normalized && /^[a-z0-9][a-z0-9_-]{0,63}$/.test(normalized) ? normalized : undefined;
    }
    ShopccV2.normalizePixelCode = normalizePixelCode;
    function readPixelLanding(search, referrer) {
        // 旧广告链接偶尔用第二个 ? 拼接点击参数；编码后的 %3F 仍作为参数值。
        const query = new URLSearchParams(search.replace(/^\?/, '').replace(/\?/g, '&'));
        const last = (key) => {
            const values = query.getAll(key);
            return values[values.length - 1];
        };
        const code = normalizePixelCode(last('pixel_code') ?? last('pixelCode') ?? null);
        const fbclid = last('fbclid'), ttclid = last('ttclid'), gclid = last('gclid');
        const newsbreakCid = last('newsbreak_cid') || last('nb_cid');
        const utmSource = last('utm_source')?.trim().toLowerCase();
        let referrerHost = '';
        try {
            referrerHost = new URL(referrer).hostname;
        }
        catch { /* 直接访问没有来源域名。 */ }
        const from = (host) => referrerHost === host || referrerHost.endsWith('.' + host);
        const instagram = utmSource === 'instagram' || utmSource === 'ig' || from('instagram.com');
        let source = 'direct', platform;
        // 沿用 V1 的判断顺序：点击标识优先，Newsbreak 点击优先于 Google，最后才看 UTM 和来源站。
        if (fbclid) {
            source = instagram ? 'instagram' : 'facebook';
            platform = 'FACEBOOK';
        }
        else if (ttclid) {
            source = 'tiktok';
            platform = 'TIKTOK';
        }
        else if (newsbreakCid) {
            source = 'newsbreak';
            platform = 'NEWSBREAK';
        }
        else if (gclid)
            source = 'google';
        else if (instagram) {
            source = 'instagram';
            platform = 'FACEBOOK';
        }
        else if (['facebook', 'fb', 'meta'].includes(utmSource ?? '') || from('facebook.com')) {
            source = 'facebook';
            platform = 'FACEBOOK';
        }
        else if (utmSource === 'tiktok' || from('tiktok.com')) {
            source = 'tiktok';
            platform = 'TIKTOK';
        }
        else if (utmSource === 'newsbreak' || from('newsbreak.com')) {
            source = 'newsbreak';
            platform = 'NEWSBREAK';
        }
        else if (utmSource === 'google' || from('google.com'))
            source = 'google';
        else if (utmSource === 'pinterest' || from('pinterest.com'))
            source = 'pinterest';
        else if (last('utm_medium') === 'email')
            source = 'email';
        else if (referrer)
            source = 'organic';
        return { code, source, platform, fbclid, ttclid, gclid, newsbreakCid };
    }
    ShopccV2.readPixelLanding = readPixelLanding;
    function loadPixelScript(src) {
        return new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.async = true;
            script.src = src;
            if (pixelNonce)
                script.nonce = pixelNonce;
            const finish = (error) => {
                clearTimeout(timer);
                script.onload = script.onerror = null;
                if (error) {
                    script.remove();
                    reject(error);
                }
                else
                    resolve();
            };
            const timer = setTimeout(() => finish(new Error('Pixel script timed out')), 10000);
            script.onload = () => finish();
            script.onerror = () => finish(new Error('Pixel script unavailable'));
            document.head.appendChild(script);
        });
    }
    function queuedCall() {
        const fn = Object.assign((...args) => {
            if (fn.callMethod)
                fn.callMethod(...args);
            else if (fn.process)
                fn.process(...args);
            else
                fn.queue.push(args);
        }, { queue: [] });
        return fn;
    }
    function vendor(config) {
        const key = config.platform + ':' + config.pixelId;
        const existing = vendorInstances.get(key);
        if (existing)
            return existing;
        const initialize = async () => {
            if (config.platform === 'FACEBOOK') {
                if (!pixelWindow.fbq) {
                    const fb = queuedCall();
                    fb.loaded = true;
                    fb.version = '2.0';
                    fb.push = fb;
                    pixelWindow.fbq = fb;
                    pixelWindow._fbq ?? (pixelWindow._fbq = fb);
                    metaScript = loadPixelScript('https://connect.facebook.net/en_US/fbevents.js');
                }
                if (metaScript)
                    await metaScript;
                pixelWindow.fbq('init', config.pixelId);
                return (type, data) => pixelWindow.fbq?.(['address_add', 'shipping_select'].includes(type) ? 'trackSingleCustom' : 'trackSingle', config.pixelId, fbNames[type], data, { eventID: data.eventId });
            }
            if (config.platform === 'TIKTOK') {
                if (!pixelWindow.ttq) {
                    const tt = [];
                    tt.methods = ['page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once', 'ready', 'alias',
                        'group', 'enableCookie', 'disableCookie', 'holdConsent', 'revokeConsent', 'grantConsent'];
                    tt._i = {};
                    tt._t = {};
                    tt._o = {};
                    tt.setAndDefer = (queue, method) => {
                        queue[method] = (...args) => queue.push([method, ...args]);
                    };
                    for (const method of tt.methods)
                        tt.setAndDefer(tt, method);
                    tt.instance = id => tt._i[id];
                    tt.load = id => {
                        const queue = [];
                        queue._u = 'https://analytics.tiktok.com/i18n/pixel/events.js';
                        for (const method of tt.methods)
                            tt.setAndDefer(queue, method);
                        tt._i[id] = queue;
                        tt._t[id] = Date.now();
                        tt._o[id] = {};
                    };
                    pixelWindow.ttq = tt;
                    pixelWindow.TiktokAnalyticsObject = 'ttq';
                    ownsTikTokStub = true;
                }
                // The scoped queue must exist before the downloaded SDK executes.
                if (!pixelWindow.ttq._i?.[config.pixelId]) {
                    pixelWindow.ttq.load(config.pixelId);
                    if (ownsTikTokStub)
                        await loadPixelScript('https://analytics.tiktok.com/i18n/pixel/events.js?sdkid=' + encodeURIComponent(config.pixelId) + '&lib=ttq');
                }
                return (type, data) => {
                    const instance = pixelWindow.ttq?.instance(config.pixelId);
                    if (type === 'page_view')
                        instance?.page();
                    else
                        instance?.track(tkNames[type], data, { event_id: data.eventId });
                };
            }
            // NewsBreak binds the current global handle at script execution; serialize that handoff.
            const result = newsbreakQueue.then(async () => {
                const handle = queuedCall();
                handle.t = Date.now();
                pixelWindow.nbpix = handle;
                await loadPixelScript('https://static.newsbreak.com/business/tracking/nbpixel.js');
                handle('init', 'ID-' + config.pixelId);
                return (type, data) => handle('event', nbNames[type], data);
            });
            newsbreakQueue = result.catch(() => undefined);
            return result;
        };
        const result = initialize().catch(error => { vendorInstances.delete(key); throw error; });
        vendorInstances.set(key, result);
        return result;
    }
    function pixelAttribution(data) {
        const cookie = (name) => {
            const value = document.cookie.split(';').map(s => s.trim()).find(s => s.startsWith(name + '='));
            try {
                return value ? decodeURIComponent(value.slice(name.length + 1)) : undefined;
            }
            catch {
                return undefined;
            }
        };
        const source = String(data.source || '').toLowerCase();
        if (!['facebook', 'instagram'].includes(source))
            return data;
        let fbc = cookie('_fbc');
        const click = data.fbclid;
        if (click && !fbc?.endsWith('.' + click)) {
            fbc = `fb.1.${Date.now()}.${click}`;
            try {
                document.cookie = `_fbc=${encodeURIComponent(fbc)}; Path=/; Max-Age=7776000; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`;
            }
            catch { /* Keep this click's attribution usable when cookies are unavailable. */ }
        }
        return { ...data, platform: 'FACEBOOK', fbc, fbp: cookie('_fbp') };
    }
    ShopccV2.pixelAttribution = pixelAttribution;
    function createPixelRuntime(options) {
        let disposed = false, pending = 0;
        let resolution, ready;
        let actives = [];
        const platforms = { facebook: 'FACEBOOK', instagram: 'FACEBOOK', tiktok: 'TIKTOK', newsbreak: 'NEWSBREAK' };
        // 点击来源只用于会话主码偏好与 CAPI，不再用来过滤其他平台像素。
        const preferredPlatform = () => platforms[options.source().trim().toLowerCase()];
        const namesFor = (platform) => platform === 'FACEBOOK' ? fbNames : platform === 'TIKTOK' ? tkNames : nbNames;
        function asConfigList(raw) {
            // 兼容旧单对象响应；正式契约为数组，同入口可含多平台。
            if (Array.isArray(raw))
                return raw;
            if (raw && typeof raw === 'object')
                return [raw];
            return [];
        }
        function parseRules(eventsConfig) {
            // 空字符串与 null 都表示平台默认事件；空数组表示全部关闭。
            const parsed = typeof eventsConfig === 'string'
                ? (eventsConfig.trim() ? JSON.parse(eventsConfig) : null) : eventsConfig;
            if (parsed != null && !Array.isArray(parsed))
                throw new Error('Invalid pixel event configuration');
            return parsed ?? null;
        }
        function resolve() {
            // 先解析回传路由，不加载厂商脚本；脚本失败时订单和 CAPI 仍可用主码。
            if (disposed || options.disabled)
                return Promise.resolve(undefined);
            return resolution ?? (resolution = (async () => {
                const query = {};
                if (options.code)
                    query.pixelCode = options.code;
                if (options.inviteCode)
                    query.inviteCode = options.inviteCode;
                const preferred = preferredPlatform();
                // platform 只传给服务端作排序偏好，客户端保留列表中的其他平台。
                if (preferred)
                    query.platform = preferred;
                const list = asConfigList(await options.call(query));
                const valid = [];
                for (const result of list) {
                    if (!result || String(result.shopId) !== options.shopId || result.status !== 1
                        || !['FACEBOOK', 'TIKTOK', 'NEWSBREAK'].includes(result.platform)
                        || !/^[a-zA-Z0-9_-]{1,128}$/.test(result.pixelId))
                        continue;
                    if (options.code && result.pixelCode === options.code)
                        valid.unshift(result);
                    else
                        valid.push(result);
                }
                // 带广告码时必须包含该码；无码时接受全部匹配项。
                if (disposed || !valid.length || (options.code && !valid.some(item => item.pixelCode === options.code))) {
                    actives = [];
                    return undefined;
                }
                // 去重：同平台同 pixelId 只保留一条。
                const seen = new Set();
                const unique = valid.filter(item => {
                    const key = item.platform + ':' + item.pixelId;
                    if (seen.has(key))
                        return false;
                    seen.add(key);
                    return true;
                });
                actives = unique.map(result => ({ config: result, rules: parseRules(result.eventsConfig) }));
                const primary = (options.code ? unique.find(item => item.pixelCode === options.code) : undefined)
                    || (preferred ? unique.find(item => item.platform === preferred) : undefined)
                    || unique[0];
                options.onResolved?.(primary.pixelCode);
                return primary;
            })().catch(error => {
                resolution = undefined;
                actives = [];
                options.report(error);
                return undefined;
            }));
        }
        function init() {
            // 无 pixel_code 时仍可按会话运营码 + 当前域名解析全部启用像素，再并行准备各厂商脚本。
            if (disposed || options.disabled)
                return Promise.resolve(false);
            return ready ?? (ready = (async () => {
                const primary = await resolve();
                if (!primary || disposed || !actives.length) {
                    ready = undefined;
                    return false;
                }
                for (const active of actives) {
                    if (disposed)
                        return false;
                    if (!active.fire)
                        active.fire = await vendor(active.config);
                }
                return !disposed;
            })().catch(error => { options.report(error); return false; }));
        }
        async function mapPayload(config, rules, type, data, currencyCode) {
            const names = namesFor(config.platform);
            const rule = rules?.find(item => item.eventType === type);
            // null 表示采用平台默认事件，空数组表示全部关闭。
            if ((rules !== null && rule?.enabled !== true) || !names[type])
                return undefined;
            // 统一从顶层 skuId/skuIds 或结账 items[].skuId 取商品标识；三端共用，仅输出字段名按平台区分。
            const itemIds = Array.isArray(data.items)
                ? data.items.flatMap((item) => item && item.skuId != null && item.skuId !== '' ? [String(item.skuId)] : [])
                : [];
            const ids = type === 'product_view' && config.platform === 'FACEBOOK' && data.productId ? [String(data.productId)]
                : Array.isArray(data.skuIds) && data.skuIds.length ? data.skuIds.map(String)
                    : data.skuId || data.productId ? [String(data.skuId || data.productId)]
                        : itemIds;
            const mapped = { eventId: data.eventId };
            if (ids.length) {
                mapped.content_type = 'product';
                if (config.platform === 'TIKTOK') {
                    mapped.content_id = ids[0];
                    mapped.contents = ids.map(id => {
                        const row = Array.isArray(data.items) ? data.items.find((item) => String(item?.skuId) === id) : undefined;
                        const quantity = row && Number.isFinite(Number(row.quantity))
                            ? Number(row.quantity) : undefined;
                        return quantity != null && quantity > 0
                            ? { content_id: id, content_type: 'product', quantity }
                            : { content_id: id, content_type: 'product' };
                    });
                }
                else {
                    mapped.content_ids = ids;
                }
            }
            if (data.routeName)
                mapped.content_name = data.routeName;
            if (data.quantity || data.itemCount)
                mapped[config.platform === 'TIKTOK' ? 'quantity' : 'num_items'] = data.itemCount || data.quantity;
            if (config.platform === 'NEWSBREAK' && (type === 'order_success' || type === 'complete_payment')) {
                const orderId = data.orderNo || data.orderId;
                if (orderId != null && orderId !== '')
                    mapped.order_id = String(orderId);
            }
            const customCheckoutStep = type === 'address_add' || type === 'shipping_select';
            if (!customCheckoutStep) {
                const rawValue = data.payAmount != null ? Number(data.payAmount) / 100 : data.value != null ? Number(data.value) : undefined;
                const currency = data.currency || currencyCode;
                if (currency)
                    mapped.currency = String(currency).toUpperCase();
                if (rawValue !== undefined && Number.isFinite(rawValue) && rawValue > 0 && currency)
                    mapped.value = rawValue;
                if (config.platform === 'NEWSBREAK' && rule?.roas) {
                    const roas = rawValue ?? Number(data.itemPrice) * Number(data.quantity) / 100;
                    if (Number.isFinite(roas) && roas > 0)
                        mapped.nb_value = roas;
                }
            }
            return mapped;
        }
        async function track(type, data = {}) {
            // complete_payment/Purchase 仍仅服务端；order_success 只在 nbNames 中，故仅 NB 像素会发出 place_an_order。
            if (!browserPixelEvents.has(type) || disposed || options.disabled || pending >= 100)
                return;
            pending++;
            try {
                if (!await init() || disposed || !actives.length)
                    return;
                const currencyCode = !data.currency && moneyEvents.has(type) && type !== 'address_add' && type !== 'shipping_select'
                    ? (await options.currency().catch(() => undefined))?.code : undefined;
                for (const active of actives) {
                    if (disposed || !active.fire)
                        return;
                    const mapped = await mapPayload(active.config, active.rules, type, data, currencyCode);
                    if (mapped)
                        active.fire(type, mapped);
                }
            }
            catch (error) {
                options.report(error);
            }
            finally {
                pending--;
            }
        }
        async function identify(info) {
            try {
                if (!await init() || disposed)
                    return;
                const params = {};
                for (const [key, value] of Object.entries({ email: info.email, phone_number: info.phone, external_id: info.externalId })) {
                    if (!value)
                        continue;
                    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value.trim().toLowerCase()));
                    params[key] = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
                }
                if (!Object.keys(params).length)
                    return;
                for (const active of actives) {
                    if (disposed || active.config.platform !== 'TIKTOK')
                        continue;
                    pixelWindow.ttq?.instance(active.config.pixelId)?.identify(params);
                }
            }
            catch (error) {
                options.report(error);
            }
        }
        return { resolve, init, track, identify, dispose() { disposed = true; } };
    }
    ShopccV2.createPixelRuntime = createPixelRuntime;
})(ShopccV2 || (ShopccV2 = {}));
var ShopccV2;
(function (ShopccV2) {
    const pluginScripts = new Map();
    const builtinPlugins = { 'age-verification': 'body-top', 'sale-chat': 'floating-right',
        'salesmartly-chat': 'body-top', 'gtranslate': 'body-top', 'recent-purchases': 'body-top' };
    function createPluginHost(sdk, options = {}) {
        // 别名只属于首屏文档，切换路径后不能沿用旧订单或旧结账页。
        const entryPath = location.pathname;
        const actions = new Map(), filters = new Map();
        const events = new Map();
        const mounted = new Map();
        const scriptOwner = Symbol(), claimedScripts = new Set();
        const failed = new Set(), lifetime = new AbortController();
        const ownedSlots = new Set();
        let slotStyle, shopName = '', customer = { isLoggedIn: false, id: null };
        const removers = [];
        function ensureSlots() {
            const page = document.getElementById('shopcc-page') || document.body;
            const header = page.querySelector('[data-component-key="classic-header"],header[data-storefront-header]');
            const footer = page.querySelector('[data-component-key="v2-default-footer"],[data-component-key="classic-footer"],footer[data-storefront-footer]');
            for (const name of ['body-top', 'page-top', 'page-bottom', 'header-after', 'footer-before', 'floating-left', 'floating-right']) {
                let node = target(name);
                if (!node) {
                    node = document.createElement('div');
                    node.dataset.pluginSlot = name;
                    ownedSlots.add(node);
                }
                if (!ownedSlots.has(node))
                    continue;
                // Semantic anchors may appear after lazy initialization. Never synthesize checkout business slots.
                if (name === 'header-after' && header) {
                    if (header.nextElementSibling !== node)
                        header.after(node);
                }
                else if (name === 'footer-before' && footer) {
                    if (footer.previousElementSibling !== node)
                        footer.before(node);
                }
                else if (!node.isConnected) {
                    if (name === 'body-top' || name === 'page-top')
                        page.prepend(node);
                    else
                        page.append(node);
                }
            }
            if (!slotStyle) {
                slotStyle = document.createElement('style');
                if (options.nonce)
                    slotStyle.nonce = options.nonce;
                // 客服弹窗与 sale-chat 同占右下浮动层，移动端抬高 recent-purchases 以免遮挡。
                slotStyle.textContent = `[data-plugin-slot="floating-left"],[data-plugin-slot="floating-right"]{position:fixed;bottom:calc(80px + env(safe-area-inset-bottom));z-index:999;display:flex;flex-direction:column;gap:12px;max-width:calc(100vw - 32px)}[data-plugin-slot="floating-left"]{left:16px}[data-plugin-slot="floating-right"]{right:16px}[data-plugin-slot]:empty{display:none}body:has(plugin-gtranslate) .rp-popup[style*="bottom:"]{bottom:calc(72px + env(safe-area-inset-bottom))!important}body.gt-on .rp-popup{visibility:hidden!important}@media(max-width:600px){body:has(plugin-sale-chat) .rp-popup[style*="bottom:"],body:has(plugin-cs-popup) .rp-popup[style*="bottom:"]{bottom:calc(150px + env(safe-area-inset-bottom))!important}}`;
                document.head.appendChild(slotStyle);
            }
        }
        const timeoutMs = options.timeoutMs && options.timeoutMs > 0 ? options.timeoutMs : 10000;
        let disposed = false, started, list = [], running = false, rerun = false;
        let observer, removeRoute;
        const globals = window;
        const previous = globals.shopcc, previousManifests = globals.__pluginManifests;
        let globalContext;
        const publicPath = () => location.pathname.replace(/^\/page-v2(?=\/|$)/, '') || '/';
        const parse = (value) => {
            if (!value)
                return {};
            const parsed = JSON.parse(value);
            if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed))
                throw new Error('Plugin configuration must be an object');
            return parsed;
        };
        const error = (pluginId, cause) => {
            const detail = { pluginId, message: cause instanceof Error ? cause.message : String(cause) };
            host.emit('plugin.error', detail);
            sdk.events.emit('plugin:error', detail);
        };
        function add(map, name, callback, priority = 10) {
            if (disposed)
                return () => undefined;
            const entries = map.get(name) || [];
            entries.push({ callback, priority });
            entries.sort((a, b) => a.priority - b.priority);
            map.set(name, entries);
            return () => remove(map, name, callback);
        }
        function remove(map, name, callback) {
            if (!callback) {
                map.delete(name);
                return;
            }
            const entries = (map.get(name) || []).filter(entry => entry.callback !== callback);
            if (entries.length)
                map.set(name, entries);
            else
                map.delete(name);
        }
        function makeContext(cleanup = []) {
            const scoped = (addHook) => (name, callback, priority) => { const off = addHook(name, callback, priority); cleanup.push(off); return off; };
            return { sdk, nonce: options.nonce, signal: lifetime.signal, preview: sdk.runtime.preview, shop: { id: sdk.runtime.shopId, name: shopName, domain: location.hostname }, currency: { code: 'USD', symbol: '$' },
                locale: document.documentElement.lang || 'en', get route() { return publicPath(); },
                get logicalPath() { return location.pathname === entryPath && options.logicalPath || publicPath(); },
                customer, ...host,
                addAction: scoped(host.addAction), addFilter: scoped(host.addFilter), on: scoped(host.on) };
        }
        function allowed(plugin) {
            const manifest = parse(plugin.manifestJson);
            const routes = manifest.routes ?? manifest.routeScope;
            if (routes === undefined)
                return true;
            if (!Array.isArray(routes))
                throw new Error('Plugin routes must be an array');
            return routes.some(route => typeof route === 'string' && (route === publicPath() || (route.endsWith('/*') && publicPath().startsWith(route.slice(0, -1)))));
        }
        function target(slot) {
            if (slot === 'head')
                return document.head;
            return Array.from(document.querySelectorAll('[data-plugin-slot]')).find(node => node.dataset.pluginSlot === slot)
                || document.getElementById('slot-' + slot);
        }
        function destroy(id) {
            const current = mounted.get(id);
            if (!current)
                return;
            mounted.delete(id);
            try {
                current.element.beforeDestroy?.();
            }
            catch (cause) {
                error(id, cause);
            }
            for (const off of current.cleanup.reverse())
                off();
            current.element.remove();
        }
        function bounded(promise) {
            return new Promise((resolve, reject) => {
                const timer = setTimeout(() => finish(new Error('Plugin load timed out')), timeoutMs);
                const abort = () => finish(new Error('Plugin host disposed'));
                function finish(cause, value) {
                    clearTimeout(timer);
                    lifetime.signal.removeEventListener('abort', abort);
                    if (cause)
                        reject(cause);
                    else
                        resolve(value);
                }
                lifetime.signal.addEventListener('abort', abort, { once: true });
                if (lifetime.signal.aborted) {
                    abort();
                    return;
                }
                promise.then(value => finish(undefined, value), finish);
            });
        }
        async function script(plugin) {
            if (Object.hasOwnProperty.call(builtinPlugins, plugin.pluginId))
                plugin = { ...plugin, scriptUrl: '/storefront-v2/plugins/compat/' + (plugin.pluginId === 'gtranslate' ? '2' : '1') + '/' + plugin.pluginId + '.js', sriHash: undefined };
            if (typeof plugin.scriptUrl !== 'string' || !plugin.scriptUrl.trim())
                throw new Error('Plugin script URL is required');
            const url = new URL(plugin.scriptUrl, location.origin);
            if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password || (url.protocol === 'http:' && location.protocol === 'https:'))
                throw new Error('Invalid plugin script URL');
            const integrity = plugin.sriHash || '';
            let entry = pluginScripts.get(url.href);
            if (entry && entry.integrity !== integrity)
                throw new Error('Conflicting plugin script integrity');
            if (!entry) {
                const node = document.createElement('script');
                node.src = url.href;
                node.async = true;
                if (integrity) {
                    node.integrity = integrity;
                    node.crossOrigin = 'anonymous';
                }
                if (options.nonce)
                    node.nonce = options.nonce;
                const created = { integrity, promise: Promise.resolve(), owners: new Set() };
                created.promise = new Promise((resolve, reject) => {
                    const timer = setTimeout(() => finish(new Error('Plugin script timed out')), timeoutMs);
                    function finish(cause) {
                        clearTimeout(timer);
                        node.onload = node.onerror = null;
                        created.cancel = undefined;
                        if (cause) {
                            node.remove();
                            pluginScripts.delete(url.href);
                            reject(cause);
                        }
                        else
                            resolve();
                    }
                    created.cancel = () => finish(new Error('Plugin host disposed'));
                    node.onload = () => finish();
                    node.onerror = () => finish(new Error('Failed to load plugin script'));
                    document.head.appendChild(node);
                });
                entry = created;
                pluginScripts.set(url.href, entry);
            }
            entry.owners.add(scriptOwner);
            claimedScripts.add(entry);
            await bounded(entry.promise);
            await bounded(customElements.whenDefined('plugin-' + plugin.pluginId));
        }
        function sorted(plugins) {
            const result = [], state = new Map(), byId = new Map();
            for (const plugin of plugins) {
                if (!plugin || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(plugin.pluginId) || byId.has(plugin.pluginId)) {
                    error(plugin?.pluginId || '', 'Invalid or duplicate plugin ID');
                    continue;
                }
                byId.set(plugin.pluginId, plugin);
            }
            function visit(plugin) {
                if (state.get(plugin.pluginId) === 2)
                    return !failed.has(plugin.pluginId);
                if (state.get(plugin.pluginId) === 1) {
                    failed.add(plugin.pluginId);
                    error(plugin.pluginId, 'Plugin dependency cycle');
                    return false;
                }
                state.set(plugin.pluginId, 1);
                try {
                    const dependencies = parse(plugin.manifestJson).dependencies ?? [];
                    if (!Array.isArray(dependencies))
                        throw new Error('Invalid plugin dependencies');
                    for (const id of dependencies) {
                        const dependency = byId.get(String(id));
                        if (!dependency || !visit(dependency))
                            throw new Error('Missing or invalid plugin dependency: ' + id);
                    }
                    if (!failed.has(plugin.pluginId))
                        result.push(plugin);
                }
                catch (cause) {
                    failed.add(plugin.pluginId);
                    error(plugin.pluginId, cause);
                }
                state.set(plugin.pluginId, 2);
                return !failed.has(plugin.pluginId);
            }
            for (const plugin of [...byId.values()].sort((a, b) => (a.priority || 0) - (b.priority || 0)))
                visit(plugin);
            return result;
        }
        // 年龄检查和业务插件照常启动。翻译和聊天等首轮核价完成，慢页最多等待五秒。
        let deferExtras = !sdk.runtime.preview && /^\/checkout\/?$/.test(options.logicalPath || publicPath())
            && Boolean(document.querySelector('[data-component-key="classic-checkout-one"],[data-component-key="classic-checkout"]'));
        if (deferExtras) {
            const resume = () => {
                if (!deferExtras || disposed)
                    return;
                deferExtras = false;
                void sync();
            };
            const timer = setTimeout(resume, 5000);
            removers.push(() => clearTimeout(timer), sdk.events.on('checkout:initial-ready', resume));
        }
        async function sync() {
            if (disposed)
                return;
            if (running) {
                rerun = true;
                return;
            }
            running = true;
            try {
                do {
                    rerun = false;
                    ensureSlots();
                    for (const plugin of list) {
                        if (disposed)
                            return;
                        try {
                            if (sdk.runtime.preview && (!Object.hasOwnProperty.call(builtinPlugins, plugin.pluginId) || plugin.pluginId === 'salesmartly-chat'))
                                continue;
                            if (!allowed(plugin)) {
                                destroy(plugin.pluginId);
                                continue;
                            }
                            if (plugin.pluginId === 'shipping-insurance' || failed.has(plugin.pluginId))
                                continue;
                            if (deferExtras && ['translate-v2', 'gtranslate', 'salesmartly-chat'].includes(plugin.pluginId))
                                continue;
                            const gate = mounted.get('age-verification')?.element;
                            if (plugin.pluginId !== 'age-verification' && gate && gate.childElementCount > 0)
                                continue;
                            const dependencies = (parse(plugin.manifestJson).dependencies || []);
                            if (dependencies.some(id => failed.has(id)))
                                throw new Error('Plugin dependency failed to load');
                            const slot = plugin.slot || String(parse(plugin.manifestJson).slot || builtinPlugins[plugin.pluginId] || 'page-bottom');
                            const container = target(slot), current = mounted.get(plugin.pluginId);
                            if (current && (!current.element.isConnected || !container || current.element.parentNode !== container))
                                destroy(plugin.pluginId);
                            if (mounted.has(plugin.pluginId))
                                continue;
                            await script(plugin);
                            if (disposed || !container || !allowed(plugin) || target(slot) !== container || !container.isConnected)
                                continue;
                            const element = document.createElement('plugin-' + plugin.pluginId), cleanup = [];
                            try {
                                const ctx = makeContext(cleanup);
                                ctx.currency = await sdk.currency.getCurrent();
                                await bounded(Promise.resolve(element.beforeMount?.(parse(plugin.configJson), ctx)));
                                if (disposed || !allowed(plugin) || target(slot) !== container || !container.isConnected) {
                                    try {
                                        element.beforeDestroy?.();
                                    }
                                    finally {
                                        for (const off of cleanup.reverse())
                                            off();
                                    }
                                    continue;
                                }
                                mounted.set(plugin.pluginId, { element, cleanup, slot });
                                container.appendChild(element);
                                await bounded(Promise.resolve(element.mounted?.()));
                            }
                            catch (cause) {
                                if (mounted.has(plugin.pluginId))
                                    destroy(plugin.pluginId);
                                else {
                                    try {
                                        element.beforeDestroy?.();
                                    }
                                    finally {
                                        for (const off of cleanup.reverse())
                                            off();
                                    }
                                }
                                throw cause;
                            }
                        }
                        catch (cause) {
                            if (!disposed) {
                                failed.add(plugin.pluginId);
                                error(plugin.pluginId, cause);
                            }
                        }
                    }
                } while (rerun && !disposed);
            }
            finally {
                running = false;
            }
        }
        const host = {
            addAction: (name, callback, priority) => add(actions, name, callback, priority), removeAction: (name, callback) => remove(actions, name, callback),
            async doAction(name, ...args) { for (const { callback } of [...(actions.get(name) || [])]) {
                try {
                    await callback(...args);
                }
                catch (cause) {
                    error('', cause);
                }
            } },
            addFilter: (name, callback, priority) => add(filters, name, callback, priority), removeFilter: (name, callback) => remove(filters, name, callback),
            applyFilter(name, value, ...args) {
                for (const { callback } of [...(filters.get(name) || [])]) {
                    try {
                        value = callback(value, ...args);
                    }
                    catch (cause) {
                        error('', cause);
                    }
                }
                return value;
            },
            on(name, callback) { if (disposed)
                return () => undefined; const set = events.get(name) || new Set(); set.add(callback); events.set(name, set); return () => host.off(name, callback); },
            off(name, callback) { events.get(name)?.delete(callback); },
            emit(name, value) { for (const callback of [...(events.get(name) || [])]) {
                try {
                    callback(value);
                }
                catch { /* A plugin cannot break another subscriber. */ }
            } },
            start() {
                if (started)
                    return started;
                started = (async () => {
                    if (disposed)
                        return;
                    globalContext = makeContext();
                    globals.shopcc = globalContext;
                    const plugins = await sdk.plugin.enabled();
                    if (disposed)
                        return;
                    if (!Array.isArray(plugins))
                        throw new Error('Invalid enabled plugins response');
                    globalContext.currency = await sdk.currency.getCurrent();
                    try {
                        const info = await sdk.api.call('ShopController.info');
                        shopName = String(info?.name || '');
                    }
                    catch { /* Optional context cannot block plugins. */ }
                    if (disposed)
                        return;
                    if (sdk.auth.isLoggedIn())
                        try {
                            const me = await sdk.auth.me();
                            customer = { ...(me && typeof me === 'object' ? me : {}), isLoggedIn: true };
                        }
                        catch {
                            customer = { isLoggedIn: false, id: null };
                        }
                    globalContext.shop = { id: sdk.runtime.shopId, name: shopName, domain: location.hostname };
                    globalContext.customer = customer;
                    if (disposed)
                        return;
                    list = sorted(plugins);
                    const gateIndex = list.findIndex(plugin => plugin.pluginId === 'age-verification');
                    if (gateIndex > 0)
                        list.unshift(...list.splice(gateIndex, 1));
                    ensureSlots();
                    globals.__pluginManifests = list.map(plugin => plugin.manifestJson).filter(Boolean);
                    const route = () => {
                        if (globalContext)
                            globalContext.customer = customer;
                        // Route-scoped legacy widgets may have their own timers; remount on route changes.
                        for (const id of ['recent-purchases'])
                            destroy(id);
                        void host.doAction('page.changed', publicPath());
                        void sync();
                    };
                    removeRoute = sdk.events.on('navigation:changed', route);
                    for (const event of ['auth:changed', 'auth:expired', 'currency:changed'])
                        removers.push(sdk.events.on(event, async () => {
                            if (disposed)
                                return;
                            customer = { isLoggedIn: false, id: null };
                            if (sdk.auth.isLoggedIn())
                                try {
                                    const me = await sdk.auth.me();
                                    customer = { ...(me && typeof me === 'object' ? me : {}), isLoggedIn: true };
                                }
                                catch { /* Session remains anonymous. */ }
                            if (disposed)
                                return;
                            const currentCurrency = await sdk.currency.getCurrent();
                            if (disposed)
                                return;
                            if (globalContext) {
                                globalContext.customer = customer;
                                globalContext.currency = currentCurrency;
                            }
                            for (const [id, current] of mounted) {
                                try {
                                    const ctx = makeContext();
                                    ctx.currency = currentCurrency;
                                    await current.element.updated?.(parse(list.find(p => p.pluginId === id)?.configJson), ctx);
                                }
                                catch (cause) {
                                    error(id, cause);
                                }
                            }
                        }));
                    window.addEventListener('popstate', route, { signal: lifetime.signal });
                    observer = new MutationObserver(() => { void sync(); });
                    observer.observe(document.body, { childList: true, subtree: true });
                    await sync();
                })().catch(cause => { if (!disposed)
                    error('', cause); throw cause; });
                return started;
            },
            dispose() {
                if (disposed)
                    return;
                disposed = true;
                lifetime.abort();
                observer?.disconnect();
                removeRoute?.();
                sdk.runtime.signal.removeEventListener('abort', onSdkAbort);
                for (const off of removers)
                    off();
                for (const entry of claimedScripts) {
                    entry.owners.delete(scriptOwner);
                    if (!entry.owners.size)
                        entry.cancel?.();
                }
                claimedScripts.clear();
                for (const id of [...mounted.keys()].reverse())
                    destroy(id);
                for (const node of ownedSlots)
                    node.remove();
                ownedSlots.clear();
                slotStyle?.remove();
                actions.clear();
                filters.clear();
                events.clear();
                if (globalContext && globals.shopcc === globalContext) {
                    if (previous === undefined)
                        delete globals.shopcc;
                    else
                        globals.shopcc = previous;
                }
                if (started) {
                    if (previousManifests === undefined)
                        delete globals.__pluginManifests;
                    else
                        globals.__pluginManifests = previousManifests;
                }
            }
        };
        const onSdkAbort = () => host.dispose();
        if (sdk.runtime.signal.aborted)
            host.dispose();
        else
            sdk.runtime.signal.addEventListener('abort', onSdkAbort, { once: true });
        return host;
    }
    ShopccV2.createPluginHost = createPluginHost;
})(ShopccV2 || (ShopccV2 = {}));
/** 优惠展示的页面上下文；仅内存交换结账输入，价格与资格仍由原服务端计算。 */
var ShopccDiscountDisplay;
(function (ShopccDiscountDisplay) {
    function create(getSdk, win) {
        const listeners = new Set(), sources = new Set();
        let latest = null, owner = '', installed = false, disposed = false, inputRevision = 0;
        const copy = (v) => JSON.parse(JSON.stringify(v));
        const notify = () => { for (const listener of [...listeners]) {
            try {
                listener();
            }
            catch { /* 单个组件订阅异常不能阻塞其他实例。 */ }
        } };
        function install() {
            if (installed)
                return;
            installed = true;
            win.addEventListener('popstate', navigate);
            // 同页组件共享一个SDK实例；输入只留在本实例内，不再通过DOM事件跨SDK广播或回放。
            const sdk = getSdk(), offNav = sdk.events.on('navigation:changed', navigate), offCurrency = sdk.events.on('currency:changed', navigate), offCart = sdk.events.on('cart:changed', navigate);
            sdk.runtime.signal.addEventListener('abort', () => { for (const source of sources)
                source.dispose(); disposed = true; sources.clear(); latest = null; listeners.clear(); win.removeEventListener('popstate', navigate); offNav(); offCurrency(); offCart(); }, { once: true });
        }
        function navigate() { latest = null; owner = ''; inputRevision++; notify(); }
        const api = { checkout: { createActivitySource(options = {}) {
                    install();
                    const sdk = getSdk(), id = crypto.randomUUID();
                    let value = null, alive = true;
                    const emit = () => { if (!alive || disposed)
                        return; if (value === null) {
                        if (owner !== id)
                            return;
                        owner = '';
                        latest = null;
                    }
                    else {
                        owner = id;
                        latest = copy(value);
                    } inputRevision++; notify(); };
                    const check = () => { if (!alive || disposed || sdk.runtime.signal.aborted || options.signal?.aborted)
                        throw new DOMException('Checkout activity source disposed', 'AbortError'); };
                    const source = { update(input) { check(); value = input === null ? null : copy(input); emit(); }, dispose() { if (!alive)
                            return; value = null; emit(); alive = false; sources.delete(source); options.signal?.removeEventListener('abort', source.dispose); } };
                    sources.add(source);
                    options.signal?.addEventListener('abort', source.dispose, { once: true });
                    if (options.signal?.aborted)
                        source.dispose();
                    return source;
                } }, discount: { onPageActivitiesChange(listener) { install(); listeners.add(listener); return () => listeners.delete(listener); }, async pageActivities(body = {}, request = {}) {
                    install();
                    const sdk = getSdk(), check = () => { if (disposed || sdk.runtime.signal.aborted || request.signal?.aborted)
                        throw new DOMException('Activity request cancelled', 'AbortError'); };
                    check();
                    if (sdk.runtime.readOnly) {
                        const error = Error('Activity queries require a visitor storefront; use labelled fixtures in editor previews.');
                        error.reasonCode = 'PREVIEW_ACTIVITY_QUERY_UNAVAILABLE';
                        throw error;
                    }
                    const path = win.location.pathname, product = path.match(/^\/products\/([^/]+)\/?$/), collection = path.match(/^\/collections\/([^/]+)\/?$/);
                    if (product) {
                        const row = await sdk.product.detail({ routeName: sdk.navigation.segment('/products') }, request);
                        check();
                        const skuId = sdk.navigation.query().get('variant') || undefined;
                        const activities = await sdk.discount.productActivities({ productId: String(row.id), ...(skuId ? { skuId } : {}) }, request);
                        check();
                        return { activities, notice: 'Related offers only. Final eligibility is checked at checkout.' };
                    }
                    if (collection) {
                        const limit = body.collectionLimit ?? 500;
                        if (!Number.isSafeInteger(limit) || limit < 1 || limit > 500)
                            throw Error('Collection activity limit must be between 1 and 500');
                        const routeName = sdk.navigation.segment('/collections'), found = new Map(), seen = new Set();
                        let page = 1, total = Infinity;
                        // 全部分页合并；两路并发和显式上限避免大专辑产生无界请求，截断必须返回partial。
                        while (seen.size < total && seen.size < limit) {
                            check();
                            const data = routeName === 'all' ? { products: await sdk.product.page({ page, size: 50 }, request) } : await sdk.collection.detail({ routeName, page, size: 50 }, request);
                            check();
                            const records = data.products?.records;
                            total = Number(data.products?.total);
                            if (!Array.isArray(records) || !Number.isSafeInteger(total) || total < 0)
                                throw Error('Invalid collection products response');
                            const ids = [...new Set(records.map((row) => String(row.id)))].filter(id => !seen.has(id)).slice(0, limit - seen.size);
                            if (!ids.length && seen.size < total)
                                throw Error('Collection paging did not advance');
                            for (let i = 0; i < ids.length; i += 2) {
                                check();
                                const batch = ids.slice(i, i + 2), rows = await Promise.all(batch.map(productId => sdk.discount.productActivities({ productId }, request)));
                                check();
                                rows.flat().forEach((row) => found.set(String(row.discountId), row));
                                batch.forEach(id => seen.add(id));
                            }
                            page++;
                        }
                        return { activities: [...found.values()], partial: seen.size < total, notice: seen.size < total ? `Showing offers related to the first ${seen.size} of ${total} products.` : 'Offers related to products in this collection. Not every product qualifies.' };
                    }
                    if (/^\/checkout\/?$/.test(path)) {
                        if (sdk.checkout.assisted?.enabled())
                            return { activities: [], notice: 'Assisted checkout offers are fixed by its order snapshot.' };
                        if (!latest)
                            return { activities: [], notice: 'Waiting for the checkout component to share its current selection.' };
                        const revision = inputRevision, snapshot = copy(latest), result = await sdk.discount.checkoutActivities(snapshot, request);
                        check();
                        if (revision !== inputRevision)
                            throw new DOMException('Checkout activity input changed', 'AbortError');
                        return result;
                    }
                    return { activities: [], notice: 'Use manual selection on this page, or automatic mode on a product, collection or checkout page.' };
                } } };
        return api;
    }
    ShopccDiscountDisplay.create = create;
})(ShopccDiscountDisplay || (ShopccDiscountDisplay = {}));
var ShopccV2;
(function (ShopccV2) {
    // 只接收声明式文本和本站政策路径，不把 SDK、支付状态或 DOM 回调交给作者。
    function mountExtensions(actions, value) {
        if (value === undefined)
            return { setVisible(_visible) { }, accepted: () => true };
        const doc = actions.ownerDocument;
        const box = doc.createElement('section');
        box.className = 'ck-extensions';
        function mount(accepted) {
            if (box.childElementCount)
                actions.before(box);
            return { setVisible(visible) { box.hidden = !visible; }, accepted };
        }
        const invalid = () => { throw new Error('Invalid checkout extension'); };
        function record(raw, keys) {
            if (!raw || typeof raw !== 'object' || Array.isArray(raw) ||
                Object.keys(raw).some(k => !keys.includes(k)))
                return invalid();
            return raw;
        }
        function text(raw, max) {
            if (typeof raw !== 'string' || !raw.trim() || raw.length > max || /[\x00-\x1f<>]/.test(raw))
                return invalid();
            return raw.trim();
        }
        const config = record(value, ['security', 'service', 'policy']);
        for (const key of ['security', 'service']) {
            if (config[key] === undefined)
                continue;
            const item = record(config[key], ['title', 'description']);
            const line = doc.createElement('p');
            const title = doc.createElement('strong');
            title.textContent = text(item.title, 60);
            line.append(title, doc.createTextNode(text(item.description, 240)));
            box.append(line);
        }
        if (config.policy === undefined)
            return mount(() => true);
        const policy = record(config.policy, ['prefix', 'links', 'error']);
        if (!Array.isArray(policy.links) || !policy.links.length || policy.links.length > 4)
            return invalid();
        const label = doc.createElement('label');
        const input = doc.createElement('input');
        input.type = 'checkbox';
        input.autocomplete = 'off';
        input.checked = false;
        const copy = doc.createElement('span');
        copy.textContent = text(policy.prefix, 120) + ' ';
        const paths = new Set();
        for (const raw of policy.links) {
            const link = record(raw, ['label', 'path']);
            const path = text(link.path, 160);
            if (path !== link.path)
                return invalid();
            if (!/^\/article\/[a-z0-9][a-z0-9_-]*$/.test(path) || paths.has(path))
                return invalid();
            if (paths.size)
                copy.append(', ');
            paths.add(path);
            const a = doc.createElement('a');
            a.href = path;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.textContent = text(link.label, 64);
            copy.append(a);
        }
        const error = doc.createElement('div');
        error.setAttribute('role', 'alert');
        error.hidden = true;
        error.textContent = text(policy.error, 180);
        label.append(input, copy);
        box.append(label, error);
        // 政策选择不改变报价，避免触发表单重算后立即提交被忽略。
        input.addEventListener('input', event => event.stopPropagation());
        input.addEventListener('change', event => {
            event.stopPropagation();
            error.hidden = true;
            input.removeAttribute('aria-invalid');
        });
        // 所有提交入口共用同一个判断，勾选状态仅在本次挂载期间有效。
        return mount(() => {
            if (input.checked)
                return true;
            error.hidden = false;
            input.setAttribute('aria-invalid', 'true');
            input.focus();
            return false;
        });
    }
    ShopccV2.mountExtensions = mountExtensions;
    // 普通与召回结账共用报价、线索、提交锁及支付状态。宿主绑定实际 SDK，不接受组件替换创单服务。
    function createCheckoutSession(sdk, { signal, insuranceEnabled, insuranceService, reviewServices, recovery }) {
        let disposed = false;
        if (recovery && (typeof recovery.orderNo !== 'string' || !recovery.orderNo || !recovery.key))
            throw Error('Invalid recovery session');
        const preview = sdk.runtime.readOnly;
        const services = preview && reviewServices ? reviewServices : {
            quote: (body) => sdk.checkout.quote(body, { signal }),
            insurance: (body) => insuranceService ? insuranceService(body) : sdk.insurance.calcPrice(body, { signal })
        };
        let revision = 0, current, insuranceCache, submitting = false, uncertain = false;
        let activeAttempt = 0;
        let lead, leadRequest, leadKey = '', release;
        // 已成功建过支付会话的本单号；关弹窗后可换支付再提交，跳过购物车复核。
        let placedOrderNo = '';
        // A pending flag belongs only to this server-created initialization order.
        const ownPending = () => {
            const orderNo = recovery?.orderNo || lead;
            if (typeof orderNo !== 'string' || !orderNo)
                return null;
            const saved = sdk.checkout.getPending(orderNo);
            return saved?.orderNo === orderNo ? saved : null;
        };
        // 关闭支付弹窗后允许同单换支付：清本地 pending 与 uncertain。
        const allowPaymentReplace = () => {
            // 仅已收到支付目标的会话可以主动换支付，超时未知时不能解锁。
            if (!placedOrderNo || submitting || disposed || signal.aborted || !uncertain)
                return;
            activeAttempt++;
            const orderNo = placedOrderNo;
            if (orderNo)
                sdk.checkout.clearPending(orderNo);
            uncertain = false;
            submitting = false;
            release?.();
            release = undefined;
        };
        async function refreshPending() {
            alive();
            if (submitting)
                return;
            const attempt = activeAttempt;
            const pending = ownPending();
            if (!pending || !sdk.checkout.refreshPending)
                return;
            const order = await sdk.checkout.refreshPending(pending.orderNo, { signal });
            alive();
            if (attempt !== activeAttempt || submitting)
                return;
            if (order?.checkoutRetryable === true || ['payment_failed', 'expired', 'cancelled'].includes(order?.status)) {
                uncertain = false;
                submitting = false;
                release?.();
                release = undefined;
            }
        }
        const copy = (value) => JSON.parse(JSON.stringify(value));
        const cents = (value) => Number.isSafeInteger(value) && value >= 0;
        // 金额区间筛选依赖报价，付款方式可能在报价返回后才选中。它不参与试算；
        // 创单使用当前选择，服务端仍按最终金额与收货国家校验渠道。
        const fingerprint = (input) => JSON.stringify({ ...input, paymentMethodId: undefined });
        const acceptedCodes = (quote) => [...new Set((Array.isArray(quote.discountCodes) ? quote.discountCodes :
                (quote.applications || []).filter((row) => row.method === 'CODE' && row.code).map((row) => row.code))
                .map((code) => String(code).trim().toUpperCase()).filter(Boolean))];
        const alive = () => {
            if (disposed || signal.aborted)
                throw Error('Checkout cancelled');
        };
        const track = (name, value) => {
            if (!preview)
                void sdk.tracking.track(name, value).catch(() => { });
        };
        function request(input, insuranceFee = 0) {
            // 已有线索/未付单号时带上 leadOrderNo，试算排除本单 RESERVED，与 create-v2 同单换支付对齐。
            const leadOrderNo = !recovery ? (lead || placedOrderNo || undefined) : undefined;
            return {
                currency: input.currency, contactEmail: input.email, items: input.items.filter((item) => !item.isGift).map(({ skuId, quantity }) => ({ skuId, quantity })),
                shippingMethodId: input.shippingMethodId || undefined, shippingCountry: input.shippingAddress.country || undefined,
                discountCodes: input.discountCodes?.length ? input.discountCodes : undefined, insuranceFee,
                ...(recovery ? { recoveryOrderNo: recovery.orderNo, recoveryKey: recovery.key } : {}),
                ...(leadOrderNo ? { leadOrderNo } : {})
            };
        }
        function validateQuote(quote, input, fee) {
            if (!cents(quote?.taxAmount ?? 0) || !quote || quote.currency !== input.currency || !['subtotalAmount', 'originalShippingFee', 'payAmount'].every((name) => cents(quote[name]))
                || !cents(quote.discountAmount ?? 0) || quote.payAmount !== quote.subtotalAmount + quote.originalShippingFee - (quote.discountAmount || 0) + fee + (quote.taxInclusive === true ? 0 : (quote.taxAmount ?? 0))) {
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
            alive();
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
                quoteInput.shippingAddress.country, base.subtotalAmount, base.originalShippingFee, base.discountAmount, base.taxAmount, base.taxInclusive, base.payAmount]);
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
                            preferentialPrice: ((base.discountAmount || 0) / 100).toFixed(2), taxPrice: ((base.taxAmount ?? 0) / 100).toFixed(2), shipPrice: (base.originalShippingFee / 100).toFixed(2)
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
                        if (disposed || signal.aborted || version !== revision)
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
            alive();
            if (preview || recovery || uncertain || (submitting && !duringSubmit) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email))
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
            alive();
            if (preview)
                return { preview: true };
            // 提交中不并发查单。请求异常不能当成服务端已拒绝，保留原单锁。
            if (submitting)
                throw Error('Check your pending payment before placing another order.');
            try {
                await refreshPending();
            }
            catch (error) {
                alive();
                if (uncertain || ownPending())
                    throw Error('Check your pending payment before placing another order.');
                throw error;
            }
            alive();
            // 传输结果未知时禁止盲重试；已关弹窗清掉的 pending 不拦同单换支付。
            if (submitting || uncertain || ownPending())
                throw Error('Check your pending payment before placing another order.');
            if (!current || current.key !== fingerprint(input) || current.selected !== Boolean(selected))
                throw Error('Update totals before placing your order.');
            submitting = true;
            const displayed = copy(current);
            let creating = false, orderNoForRetry = '';
            const replacingPayment = Boolean(placedOrderNo && (recovery?.orderNo || lead) === placedOrderNo);
            try {
                // Recheck live prices and stock immediately before submitting, including guest carts.
                // 同单换支付时购物车可能已扣减，改核服务端订单而非本地购物车。
                if (!recovery && !replacingPayment) {
                    const snapshot = await sdk.checkout.snapshot({ signal });
                    alive();
                    if (snapshot.currency.code !== input.currency || JSON.stringify(snapshot.items.map((i) => [i.skuId, i.quantity, i.basePrice, i.available, i.isGift === true]))
                        !== JSON.stringify(input.items.map((i) => [i.skuId, i.quantity, i.basePrice, true, i.isGift === true]))) {
                        throw Error('Your cart or prices changed. Review your cart before ordering.');
                    }
                }
                else if (recovery) {
                    const confirmed = await sdk.controllers.OrderRecoveryController.continuePayment({ path: { orderNo: recovery.orderNo }, query: { key: recovery.key } }, { signal });
                    if (confirmed.state !== 'READY')
                        throw Error(confirmed.message || 'Recovery state changed. Check payment status.');
                }
                // 购物车复核后仅复用同一份短时报价；创单仍传期望金额，由服务端核价、验库存。
                const age = Date.now() - displayed.at;
                const reuseQuote = !recovery && !replacingPayment && !selected && !input.discountCodes.length
                    && !displayed.quote.discountAmount && age >= 0 && age < 30000;
                if (!current || current.key !== displayed.key || current.selected !== displayed.selected || current.at !== displayed.at)
                    throw Error('Update totals before placing your order.');
                const latest = reuseQuote ? displayed : await calculate(input, selected);
                alive();
                if (!latest || latest.quote.payAmount !== displayed.quote.payAmount
                    || latest.quote.taxAmount !== displayed.quote.taxAmount || latest.quote.taxInclusive !== displayed.quote.taxInclusive || (selected && latest.insurance.premium !== displayed.insurance.premium)
                    || latest.quote.subtotalAmount !== displayed.quote.subtotalAmount || latest.quote.originalShippingFee !== displayed.quote.originalShippingFee) {
                    throw Error('Prices changed. Review the updated totals before placing your order.');
                }
                const submittedCodes = acceptedCodes(latest.quote);
                if (input.discountCodes.some((code) => !submittedCodes.includes(code.trim().toUpperCase()))) {
                    throw Error('A discount code is no longer available. Review the updated discounts before ordering.');
                }
                let orderNo = typeof recovery?.orderNo === 'string' ? recovery.orderNo : undefined;
                if (!orderNo) {
                    // captureLead shares requests and identity with the debounced email capture.
                    orderNo = (await captureLead(input, true)) ?? undefined;
                }
                if (!orderNo)
                    throw Error('Unable to initialize checkout.');
                if (!current || current.key !== latest.key || current.at !== latest.at)
                    throw Error('Update totals before placing your order.');
                alive();
                orderNoForRetry = orderNo;
                // Different orders may submit together; only this order shares a lock.
                release = ShopccV2.classicSubmissionLock(sdk.runtime.shopId + ":" + orderNo);
                if (!release)
                    throw Error('This order is already submitting. Check its payment status.');
                if (ownPending())
                    throw Error('Check this order payment status before submitting it again.');
                activeAttempt++;
                sdk.checkout.setPending(orderNo);
                placedOrderNo = '';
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
                if (!result?.orderNo || String(result.orderNo) !== String(orderNo))
                    throw Error('Order response is incomplete.');
                // NewsBreak 官方下单转化 place_an_order；仅 NB 浏览器映射，不进 Meta/TK。
                void sdk.pixel.track('order_success', {
                    orderNo: result.orderNo, payAmount: latest.quote.payAmount, currency: input.currency,
                    skuIds: items.map((item) => String(item.skuId)),
                    itemCount: items.reduce((sum, item) => sum + Number(item.quantity || 0), 0)
                }).catch(() => { });
                sdk.checkout.setPending(String(result.orderNo));
                const target = sdk.checkout.paymentTarget(result);
                placedOrderNo = String(result.orderNo);
                // 换支付再提交时购物车已在首单扣过，勿重复扣减。
                if (!recovery && !replacingPayment) {
                    try {
                        // 创单成功后按实扣数量清购物车：游客写本地，登录走 CartController。
                        // 不依赖后端 finishCheckout（V2 订单归属邮箱，登录购物车扣减可能被默认密钥跳过）。
                        const rows = await sdk.cart.get();
                        for (const item of input.items) {
                            const remaining = rows.find((row) => String(row.skuId) === String(item.skuId)
                                && (row.isGift === true) === (item.isGift === true));
                            if (remaining) {
                                await sdk.cart.update(String(item.skuId), Math.max(0, Number(remaining.quantity) - Number(item.quantity)));
                            }
                        }
                        sdk.events.emit('cart:changed');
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
            calculate, invalidate, captureLead: (input) => captureLead(input), submit, refreshPending, allowPaymentReplace,
            get pending() { return ownPending(); }, get current() { return current; }, get busy() { return submitting; }, get uncertain() { return uncertain; }, dispose() {
                disposed = true;
                invalidate();
                if (!uncertain)
                    release?.();
            }
        };
    }
    ShopccV2.createCheckoutSession = createCheckoutSession;
    // 代客场景只使用专用报价和支付通道。保留两种布局原有的结果展示方式。
    function createAssistedSession(sdk, signal, onStatus, previewApi) {
        const api = sdk.runtime.readOnly && previewApi ? previewApi : sdk.checkout.assisted;
        let current, revision = 0, busy = false, uncertain = false, disposed = false;
        function invalidate() { revision++; current = undefined; }
        function alive() {
            if (disposed || signal.aborted)
                throw new DOMException('Checkout disposed', 'AbortError');
        }
        return {
            get current() { return current; }, get busy() { return busy; }, get uncertain() { return uncertain; },
            invalidate, dispose() { disposed = true; invalidate(); },
            async calculate(input, selected) {
                alive();
                const request = ++revision;
                const result = await api.quote(input.shippingMethodId, selected);
                if (request !== revision || signal.aborted)
                    return null;
                return current = { ...result, input: { ...input }, selected, protection: { selected, premium: result.insurance.premium } };
            },
            async submit(input, selected) {
                alive();
                if (busy || uncertain || !current || current.input.shippingMethodId !== input.shippingMethodId || current.selected !== selected)
                    throw Error('Update totals before placing your order.');
                busy = true;
                try {
                    const result = await api.submit(input.paymentMethodId, {
                        shippingMethodId: input.shippingMethodId, insured: selected,
                        expectedPremium: selected ? current.insurance.premium : 0, expectedPayAmount: current.quote.payAmount
                    });
                    alive();
                    uncertain = result.phase === 'processing';
                    onStatus?.(result);
                    if (sdk.runtime.readOnly)
                        return { preview: true };
                    if (result.phase !== 'pending' || !result.paymentUrl) {
                        invalidate();
                        if (result.phase === 'ready')
                            throw Object.assign(Error('Review the delivery quote and try again.'), { status: 409 });
                        if (onStatus)
                            return { assistedStatus: true };
                        throw Object.assign(Error(result.phase === 'paid' ? 'Payment received.' : 'Check the payment status before trying again.'), { status: 409, uncertain });
                    }
                    return { result, target: sdk.checkout.paymentTarget(result) };
                }
                catch (error) {
                    if (!error.status || error.status >= 500)
                        uncertain = true;
                    throw error;
                }
                finally {
                    busy = false;
                }
            }
        };
    }
    ShopccV2.createAssistedSession = createAssistedSession;
})(ShopccV2 || (ShopccV2 = {}));
var ShopccV2;
(function (ShopccV2) {
    // 未识别的状态不能当作失败。线索和草稿可结束结果页展示，但不足以解锁未知的创单请求。
    function paymentState(status) {
        switch (status) {
            case 'paid':
            case 'shipped':
            case 'delivered':
            case 'completed': return 'success';
            case 'refunded': return 'refunded';
            case 'cancelled':
            case 'canceled':
            case 'voided':
            case 'abandoned': return 'cancelled';
            case 'payment_failed':
            case 'expired': return 'failure';
            case 'lead':
            case 'draft': return 'incomplete';
            default: return 'pending';
        }
    }
    ShopccV2.paymentState = paymentState;
    // 只在可见页面串行轮询。手动刷新重新计时，卸载后迟到的结果不能重绘或启动新计时器。
    function watchPayment(read, lifetime, options) {
        const { signal, onState, onBusy } = options;
        const interval = Math.max(1000, Math.min(30000, options.intervalMs || 3000));
        const duration = Math.max(10000, Math.min(300000, options.maxWaitMs || 120000));
        const controller = new AbortController();
        let timer;
        let deadline = Date.now() + duration, busy = false, terminal = false;
        const stopped = () => controller.signal.aborted;
        function dispose() {
            clearTimeout(timer);
            controller.abort();
            document.removeEventListener('visibilitychange', visibility);
            signal.removeEventListener('abort', dispose);
            lifetime.removeEventListener('abort', dispose);
        }
        function visibility() {
            clearTimeout(timer);
            if (stopped() || busy || terminal || document.visibilityState === 'hidden')
                return;
            if (Date.now() >= deadline)
                onState('timeout');
            else
                void poll();
        }
        async function poll() {
            if (stopped() || busy || terminal)
                return;
            clearTimeout(timer);
            busy = true;
            try {
                onBusy?.(true);
                await read(result => {
                    if (stopped())
                        return;
                    const state = paymentState(result.status);
                    terminal = state !== 'pending';
                    onState(!terminal && Date.now() >= deadline ? 'timeout' : state, result);
                }, { signal: controller.signal });
            }
            catch {
                if (!stopped())
                    onState(Date.now() >= deadline ? 'timeout' : 'error');
            }
            finally {
                busy = false;
                if (!stopped())
                    onBusy?.(false);
                if (!stopped() && !terminal && document.visibilityState !== 'hidden' && Date.now() < deadline)
                    timer = setTimeout(visibility, Math.min(interval, deadline - Date.now()));
            }
        }
        if (lifetime.aborted || signal.aborted)
            dispose();
        else {
            signal.addEventListener('abort', dispose, { once: true });
            lifetime.addEventListener('abort', dispose, { once: true });
            document.addEventListener('visibilitychange', visibility);
        }
        return { ready: poll(), dispose, refresh() {
                if (busy || stopped())
                    return;
                terminal = false;
                deadline = Date.now() + duration;
                return poll();
            } };
    }
    ShopccV2.watchPayment = watchPayment;
})(ShopccV2 || (ShopccV2 = {}));
/// <reference path="./checkout-session.ts" />
/// <reference path="./payment-state.ts" />
var ShopccV2;
(function (ShopccV2) {
    class ShopccApiError extends Error {
        constructor(message, status, code, endpoint, requestId = null) {
            super(message);
            this.status = status;
            this.code = code;
            this.endpoint = endpoint;
            this.requestId = requestId;
            this.name = 'ShopccApiError';
        }
    }
    ShopccV2.ShopccApiError = ShopccApiError;
    function safeStorage() {
        try {
            return window.localStorage;
        }
        catch {
            return undefined;
        }
    }
    function exposeMinimumOriginalPrice(operation, data) {
        if (!data || typeof data !== 'object')
            return;
        const result = data;
        let page;
        if (operation === 'ProductController.page' || operation === 'ProductController.listPage')
            page = result;
        else if (operation === 'CollectionController.detail')
            page = result.products;
        if (!page || typeof page !== 'object')
            return;
        const records = page.records;
        if (!Array.isArray(records))
            return;
        for (const value of records) {
            if (!value || typeof value !== 'object')
                continue;
            const row = value;
            // 旧接口名为 maxOriginalPrice，服务端实际取与最低售价相同的排序第一条 SKU。
            const original = row.minOriginalPrice === undefined ? row.maxOriginalPrice : row.minOriginalPrice;
            const price = row.minPrice;
            row.minOriginalPrice = typeof price === 'number' && Number.isSafeInteger(price) && price > 0
                && typeof original === 'number' && Number.isSafeInteger(original) && original > price ? original : null;
        }
    }
    function createAssistedCheckout(blocked, lifetime) {
        const operation = 'checkout.assisted';
        let session;
        function enabled() {
            if (blocked || lifetime.aborted || window.parent !== window)
                return false;
            const { pathname, search, hash } = window.location;
            const markers = new URLSearchParams(search).getAll('checkoutLink');
            const path = pathname.replace(/\/$/, '');
            if (path === '/api/assisted-checkout' && !markers.length)
                return Boolean(hash); // 已发出的旧链接继续可用。
            return (path === '/checkout' || path === '/api/assisted-checkout') && markers.length === 1 && markers[0] === '1';
        }
        function reset() { session?.abort.abort(); session = undefined; }
        function unavailable() {
            return new ShopccApiError('This checkout link is invalid or has expired.', 404, 'CHECKOUT_LINK_UNAVAILABLE', operation);
        }
        function current() {
            if (!enabled()) {
                reset();
                return;
            }
            const fragment = window.location.hash;
            if (session?.fragment === fragment)
                return session;
            reset();
            const match = /^#(M[0-9a-f]{31})\.([A-Za-z0-9_-]{43})$/.exec(fragment);
            if (!match)
                throw unavailable();
            return session = { fragment, orderNo: match[1], key: match[2], abort: new AbortController() };
        }
        async function request(active, action, body) {
            const abort = new AbortController();
            const cancel = () => abort.abort();
            active.abort.signal.addEventListener('abort', cancel, { once: true });
            if (active.abort.signal.aborted)
                cancel();
            const timer = setTimeout(cancel, 25000);
            try {
                // 只走当前店铺的专用 POST，凭据与私有响应不进入通用接口缓存。
                const response = await fetch(new URL('/api/assisted-checkout/' + action, window.location.origin), {
                    method: 'POST', headers: { 'Content-Type': 'application/json' }, cache: 'no-store',
                    credentials: 'omit', referrerPolicy: 'no-referrer', redirect: 'error', signal: abort.signal,
                    body: JSON.stringify({ ...body, orderNo: active.orderNo, key: active.key }),
                });
                const payload = await response.json().catch(() => null);
                if (session !== active || active.fragment !== window.location.hash || !enabled())
                    throw new DOMException('Checkout changed', 'AbortError');
                if (!response.ok || payload?.code !== 200)
                    throw new ShopccApiError(payload?.msg || 'Unable to load your checkout. Try again.', response.status, payload?.code ?? response.status, operation);
                if (action === 'delivery-options' || action === 'quote')
                    return payload.data;
                const data = payload.data;
                if (!data || data.orderNo !== active.orderNo || !Number.isSafeInteger(data.expiresAt) || data.expiresAt * 1000 <= Date.now()) {
                    throw unavailable();
                }
                active.data = data;
                return data;
            }
            finally {
                clearTimeout(timer);
                active.abort.signal.removeEventListener('abort', cancel);
            }
        }
        function copy(data) { return JSON.parse(JSON.stringify(data)); }
        async function get(refresh = false) {
            const active = current();
            if (!active)
                return null;
            if (active.submitting)
                return copy(await active.submitting);
            if (!refresh && active.data && active.data.expiresAt * 1000 > Date.now())
                return copy(active.data);
            active.data = undefined;
            active.pending ?? (active.pending = request(active, 'details').finally(() => { active.pending = undefined; }));
            return copy(await active.pending);
        }
        const preload = () => void get().catch(() => undefined);
        if (enabled()) {
            const changed = () => preload();
            window.addEventListener('hashchange', changed);
            window.addEventListener('popstate', changed);
            lifetime.addEventListener('abort', () => {
                reset();
                window.removeEventListener('hashchange', changed);
                window.removeEventListener('popstate', changed);
            }, { once: true });
            preload();
        }
        return {
            enabled,
            get: () => get(),
            refresh: () => get(true),
            async deliveryOptions() {
                const active = current();
                if (!active)
                    throw unavailable();
                return request(active, 'delivery-options');
            },
            async quote(shippingMethodId, insured) {
                const active = current();
                if (!active)
                    throw unavailable();
                return request(active, 'quote', { shippingMethodId, insured });
            },
            async submit(paymentId, selection) {
                const active = current();
                if (!active)
                    throw unavailable();
                active.submitting ?? (active.submitting = (async () => {
                    if (active.pending)
                        await active.pending;
                    active.data = undefined;
                    return request(active, 'pay', { paymentId, selection });
                })().finally(() => { active.submitting = undefined; }));
                return copy(await active.submitting);
            },
        };
    }
    function createSdk(options) {
        if (!/^\d{1,19}$/.test(options.shopId))
            throw new Error('Invalid shop ID');
        // 只消费 Java 已解析的启动作用域，地址上的 shopId 本身不能开启临时模式。
        const validScopeId = (id) => typeof id === 'string' && /^[1-9]\d{0,18}$/.test(id)
            && (id.length < 19 || id <= '9223372036854775807');
        const suppliedScope = options.temporaryScope;
        if (suppliedScope && (suppliedScope.mode !== 'temporary' || suppliedScope.storefrontVersion !== 2
            || suppliedScope.platformHost !== window.location.host.toLowerCase() || !validScopeId(suppliedScope.shopId)
            || suppliedScope.shopId !== options.shopId || (suppliedScope.decorationId !== undefined && !validScopeId(suppliedScope.decorationId))))
            throw new Error('Invalid temporary storefront scope');
        const temporaryScope = suppliedScope ? Object.freeze({ ...suppliedScope }) : undefined;
        // 共享Host的真实访客按商店隔离身份和购物车；装修预览使用独立内存。
        let accountBoot = {};
        try {
            accountBoot = JSON.parse(document.getElementById('shopcc-editor-preview-data')?.textContent || '{}');
        }
        catch { /* No authenticated preview bootstrap. */ }
        const accountPreview = Boolean(!temporaryScope && options.preview && accountBoot.accountPreview === true && window.parent !== window
            && typeof accountBoot.channel === 'string' && /^[A-Za-z0-9-]{36}$/.test(accountBoot.channel) && typeof accountBoot.parentOrigin === 'string');
        // 只读取已验票沙盒画布的私有启动数据；令牌不经过组件参数、链接或存储。
        let sandboxReadGrant = '';
        if (temporaryScope && options.preview && window.parent !== window) {
            try {
                const value = JSON.parse(document.getElementById('shopcc-sandbox-preview-read')?.textContent || 'null');
                if (typeof value === 'string' && /^[A-Za-z0-9_-]{43}$/.test(value))
                    sandboxReadGrant = value;
            }
            catch { /* 没有有效授权时沿用普通读取限制。 */ }
        }
        const mode = new URLSearchParams(window.location.search);
        const preview = Boolean(options.preview) || mode.get('edit') === '1' || mode.get('preview') === '1';
        // 服务端仅在消费同店、同装修、同版本的 MCP 结账票据后输出标记。
        const mcpCheckoutDemo = options.preview === true && Boolean(temporaryScope)
            && document.getElementById('shopcc-mcp-checkout-demo') !== null;
        // 平台域名共享时按商店使用独立命名空间，避免继承旧共享域名的身份和购物车。
        const storage = accountPreview || temporaryScope && preview ? undefined : options.storage ?? safeStorage();
        const prefix = temporaryScope ? `shopcc:v2:temporary:${options.shopId}:` : `shopcc:v2:${options.shopId}:`;
        const lifetime = new AbortController();
        const assisted = createAssistedCheckout(preview || Boolean(temporaryScope || options.adminToken)
            || mode.get('edit-v2') === '1', lifetime.signal);
        const privateCheckout = assisted.enabled();
        const analyticsDisabled = Boolean(temporaryScope || options.skipAnalytics || preview || privateCheckout);
        // 商品详情与加购要在 tracking 定义前挂上上层打点；运行时接到同一 track 入口，再按 FB/TikTok/NewsBreak 分流。
        let trackBrowserEvent = async () => undefined;
        const assertWritable = () => { if (preview)
            throw new Error('Preview is read-only'); };
        const read = (key) => { try {
            return storage?.getItem(prefix + key) ?? null;
        }
        catch {
            return null;
        } };
        const write = (key, value) => {
            try {
                if (value === null)
                    storage?.removeItem(prefix + key);
                else
                    storage?.setItem(prefix + key, value);
            }
            catch { /* Memory state remains usable when storage is unavailable. */ }
        };
        let token = read('token');
        const bus = new EventTarget();
        const events = {
            on(name, listener) {
                const handler = (event) => listener(event.detail);
                bus.addEventListener(name, handler);
                return () => bus.removeEventListener(name, handler);
            },
            emit(name, value) { bus.dispatchEvent(new CustomEvent(name, { detail: value })); }
        };
        // 访客偏好按商店保存。预览用实例内存，避免修改同一浏览器里的正式商城设置。
        const preferenceStorage = preview || accountPreview ? undefined : storage;
        const preferencePrefix = prefix + 'preferences:';
        const preferenceFallback = new Map();
        const preferenceKeyPattern = /^[a-z][a-z0-9.-]{0,63}$/;
        const validatePreferenceKey = (key) => {
            if (typeof key !== 'string' || !preferenceKeyPattern.test(key))
                throw new Error('Invalid storefront preference key');
        };
        const preferences = {
            get(key) {
                validatePreferenceKey(key);
                if (preferenceFallback.has(key))
                    return preferenceFallback.get(key) ?? null;
                try {
                    const value = preferenceStorage?.getItem(preferencePrefix + key);
                    return value != null && value.length <= 1024 ? value : null;
                }
                catch {
                    return null;
                }
            },
            set(key, value) {
                validatePreferenceKey(key);
                if (value !== null && (typeof value !== 'string' || value.length > 1024))
                    throw new Error('Invalid storefront preference value');
                const previous = preferences.get(key);
                if (preferenceStorage) {
                    try {
                        if (value === null)
                            preferenceStorage.removeItem(preferencePrefix + key);
                        else
                            preferenceStorage.setItem(preferencePrefix + key, value);
                        preferenceFallback.delete(key);
                    }
                    catch {
                        preferenceFallback.set(key, value);
                    }
                }
                else {
                    preferenceFallback.set(key, value);
                }
                if (previous !== value)
                    events.emit(preferencePrefix + key, value);
            },
            onChange(key, listener) {
                validatePreferenceKey(key);
                return events.on(preferencePrefix + key, (value) => listener(value));
            }
        };
        // 显式操作白名单包括公共查询 POST；不按 GET/POST 猜测接口是否有副作用。
        const temporaryReads = new Set(['StorefrontV2ProductConfigController.get', 'CountryController.list', 'CountryController.states', 'CountryController.cities', 'ShopController.info', 'ProductController.listAll', 'ProductController.page',
            'ProductController.listPage', 'ProductController.detail', 'ProductController.skuBatch', 'ProductController.titles',
            'CollectionController.list', 'CollectionController.detail', 'CurrencyController.shopCurrencies', 'ProductTagController.list',
            'ProductReviewController.page', 'ProductReviewController.allPage', 'ProductReviewController.summary',
            'ArticleController.detail', 'ArticleController.page', 'ArticleController.titles', 'BlogController.detail', 'BlogController.page',
            'BlogController.titles', 'BundleController.detail', 'BundleComboController.detail', 'MenuNavigationController.list',
            'MenuNavigationController.get', 'ShippingController.methods', 'ShopSeoConfigController.get']);
        const applyTemporaryScope = (url) => {
            if (!temporaryScope)
                return;
            url.searchParams.set('shopId', temporaryScope.shopId);
            url.searchParams.delete('decorationId');
            if (temporaryScope.decorationId)
                url.searchParams.set('decorationId', temporaryScope.decorationId);
        };
        // Private checkout reads use the parent workbench's HttpOnly session, never an
        // opaque iframe's cookies or a credential exposed to component code.
        const checkoutPreviewReads = new Set(['ShippingController.methods', 'PaymentController.methods',
            'PluginController.getEnabled', 'DiscountController.apply', 'InsuranceProxyController.calcPrice']);
        const demoSku = { id: '11', productName: 'Sample Cotton Shirt', name: 'Sage / M', price: 3200, stock: 10, weight: 200,
            image: '/storefront-v2/assets/template-demo/product.svg' };
        const demoCountries = [{ code: 'US', name: 'United States' }, { code: 'GB', name: 'United Kingdom' }];
        const demoShippingFee = 500;
        // 演示计算只接受本地样例商品，响应中始终没有真实渠道、优惠或保险配置。
        function demoCheckoutRead(operation, args) {
            const body = args.body;
            switch (operation) {
                case 'ShippingController.methods':
                    return [{ id: '20', name: 'Demo standard shipping', countries: JSON.stringify(demoCountries.map(({ code, name }) => ({ id: code, title: name, value: code }))),
                            pricingRules: JSON.stringify({ type: 'ORDER_PRICE', rules: [{ min: 0, price: demoShippingFee }] }) }];
                case 'PaymentController.methods': return [{ id: '30', name: 'Demo card', checkoutType: 'redirect', icon: 'visa,mastercard' }];
                case 'PluginController.getEnabled': return [];
                case 'CountryController.list': return demoCountries.map(row => ({ ...row }));
                case 'CountryController.states':
                case 'CountryController.cities': return [];
                case 'CurrencyController.shopCurrencies':
                    return { defaultCurrencyCode: 'USD', currencies: [{ code: 'USD', name: 'US Dollar', symbol: '$', exchangeRate: 1, isPrimary: true }] };
                case 'ProductController.skuBatch':
                    return Array.isArray(body?.skuIds) && body.skuIds.includes(demoSku.id) ? [{ ...demoSku }] : [];
                case 'DiscountController.apply': {
                    const item = Array.isArray(body?.items) && body.items.length === 1 ? body.items[0] : undefined;
                    const quantity = item?.quantity;
                    if (body?.currency !== 'USD' || String(item?.skuId) !== demoSku.id || typeof quantity !== 'number' || !Number.isInteger(quantity)
                        || quantity < 1 || quantity > demoSku.stock || body.recoveryOrderNo || body.recoveryKey
                        || (Array.isArray(body.bundles) && body.bundles.length > 0)) {
                        throw new ShopccApiError('Only sample items can be quoted in this checkout preview', 400, 'PREVIEW_DEMO_CART', operation);
                    }
                    const subtotalAmount = demoSku.price * quantity;
                    const originalShippingFee = String(body.shippingMethodId) === '20' ? demoShippingFee : 0;
                    const codes = Array.isArray(body.discountCodes) ? body.discountCodes : body.discountCode ? [body.discountCode] : [];
                    return { currency: 'USD', applied: codes.length === 0, message: codes.length ? 'Coupons are unavailable in this preview.' : undefined,
                        subtotalAmount, originalShippingFee, discountAmount: 0, payAmount: subtotalAmount + originalShippingFee,
                        discountCodes: [], applications: [], rejectedCodes: codes.map((code) => ({ code, message: 'Coupons are unavailable in this preview.' })) };
                }
                default: return undefined;
            }
        }
        const accountPreviewOperations = new Set(['AuthController.sendCode', 'AuthController.verifyCode', 'AuthController.register', 'AuthController.me',
            'CustomerController.profile', 'CustomerController.updateProfile', 'OrderController.list', 'NewsletterController.subscribe']);
        async function checkoutPreviewRead(operation, args, request, account = false, productConfig = false) {
            const node = document.getElementById('shopcc-editor-preview-data');
            const boot = JSON.parse(node?.textContent || '{}');
            if (window.parent === window || !/^[A-Za-z0-9-]{36}$/.test(boot.channel)
                || typeof boot.parentOrigin !== 'string' || Object.entries(args).some(([key, value]) => !((account || productConfig) ? ['body', 'query'] : ['body']).includes(key)
                && !(['path', 'query', 'headers'].includes(key) && value && typeof value === 'object' && Object.keys(value).length === 0))) {
                throw new ShopccApiError('Checkout preview requires an authenticated workbench', 403, 'PREVIEW_SESSION_REQUIRED', operation);
            }
            const requestId = crypto.randomUUID(), requestSignal = request.signal ?? lifetime.signal;
            return new Promise((resolve, reject) => {
                const finish = (error, data) => {
                    clearTimeout(timer);
                    window.removeEventListener('message', receive);
                    requestSignal.removeEventListener('abort', cancel);
                    lifetime.signal.removeEventListener('abort', cancel);
                    error ? reject(error) : resolve(data);
                };
                const cancel = () => finish(new DOMException('Preview request aborted', 'AbortError'));
                const receive = (event) => {
                    const message = event.data;
                    if (event.source !== window.parent || event.origin !== boot.parentOrigin
                        || message?.type !== (productConfig ? 'shopcc:editor:product-config-result' : account ? 'shopcc:editor:account-result' : 'shopcc:editor:checkout-result') || message.channel !== boot.channel
                        || message.requestId !== requestId)
                        return;
                    if (account && message.code === 401) {
                        token = null;
                        events.emit('auth:expired', null);
                    }
                    if (account && !message.error && operation === 'AuthController.me')
                        token = 'preview-session';
                    if (message.error)
                        finish(new ShopccApiError(String(message.error).slice(0, 400), Number(message.code) || 403, 'PREVIEW_READ_FAILED', operation));
                    else
                        finish(undefined, message.data);
                };
                const timer = setTimeout(() => finish(new Error('Checkout preview request timed out')), Math.min(request.timeoutMs || 20000, 30000));
                window.addEventListener('message', receive);
                requestSignal.addEventListener('abort', cancel, { once: true });
                lifetime.signal.addEventListener('abort', cancel, { once: true });
                if (requestSignal.aborted || lifetime.signal.aborted) {
                    cancel();
                    return;
                }
                window.parent.postMessage({ type: productConfig ? 'shopcc:editor:product-config-request' : account ? 'shopcc:editor:account-request' : 'shopcc:editor:checkout-read', channel: boot.channel,
                    requestId, operation, ...((account || productConfig) ? { args: { ...(args.body !== undefined ? { body: args.body } : {}), ...(args.query !== undefined ? { query: args.query } : {}) } } : { body: args.body }) }, boot.parentOrigin);
            });
        }
        let quoteActivitySource, quoteActivityRevision = 0;
        /** 试算输入由同一SDK原生提供给优惠展示，只保留必要业务字段，避免传出地址或设备信息。 */
        function shareQuoteActivity(body) {
            if (preview || !body || typeof body !== 'object')
                return;
            const input = body;
            if (typeof input.currency !== 'string' || (!Array.isArray(input.items) && !Array.isArray(input.bundles)))
                return;
            const safe = {};
            for (const key of ['currency', 'items', 'bundles', 'discountCode', 'discountCodes', 'contactEmail', 'shippingCountry', 'shippingMethodId', 'insuranceFee', 'recoveryOrderNo', 'recoveryKey'])
                if (input[key] !== undefined)
                    safe[key] = input[key];
            quoteActivitySource ?? (quoteActivitySource = activityDisplay.checkout.createActivitySource());
            quoteActivitySource.update(safe);
            return ++quoteActivityRevision;
        }
        // 结果页、客服插件和待支付检查共享相同订单的进行中请求；不缓存已结束的支付状态。
        const paymentReads = new Map();
        // 同单重新创付后，前一次查单即使晚到也不能清掉新支付的 pending。
        const paymentAttempts = new Map();
        let renderingOrder;
        async function call(operation, args = {}, request = {}) {
            const orderNo = args.query?.orderNo;
            if (operation !== 'OrderController.paymentResult' || !orderNo || typeof orderNo !== 'string'
                || request.raw || request.method || args.headers || args.body !== undefined || Object.keys(args.query).length !== 1)
                return executeCall(operation, args, request);
            const signal = request.signal ?? lifetime.signal;
            if (signal.aborted || lifetime.signal.aborted)
                throw new DOMException('Payment read aborted', 'AbortError');
            if (renderingOrder?.orderNo === orderNo)
                return JSON.parse(JSON.stringify(renderingOrder));
            const account = token;
            const attempt = paymentAttempts.get(orderNo);
            const key = JSON.stringify([orderNo, request.timeoutMs, attempt]);
            let entry = paymentReads.get(key);
            if (!entry || entry.account !== account || entry.controller.signal.aborted) {
                const controller = new AbortController();
                const promise = executeCall(operation, args, { ...request, signal: controller.signal });
                entry = { controller, promise, users: 0, account };
                paymentReads.set(key, entry);
                const forget = () => { if (paymentReads.get(key) === entry)
                    paymentReads.delete(key); };
                promise.then(forget, forget);
            }
            entry.users++;
            let cancel;
            const aborted = new Promise((_, reject) => {
                cancel = () => reject(new DOMException('Payment read aborted', 'AbortError'));
                signal.addEventListener('abort', cancel, { once: true });
            });
            try {
                const data = await Promise.race([entry.promise, aborted]);
                if (signal.aborted || lifetime.signal.aborted || account !== token || attempt !== paymentAttempts.get(orderNo))
                    throw new DOMException('Payment read aborted', 'AbortError');
                return JSON.parse(JSON.stringify(data));
            }
            finally {
                signal.removeEventListener('abort', cancel);
                if (--entry.users === 0) {
                    if (paymentReads.get(key) === entry)
                        paymentReads.delete(key);
                    entry.controller.abort();
                }
            }
        }
        async function executeCall(operation, args, request) {
            const endpoint = Object.hasOwnProperty.call(ShopccV2.endpoints, operation) ? ShopccV2.endpoints[operation] : undefined;
            if (!endpoint)
                throw new ShopccApiError('Unknown API operation', 0, 'UNKNOWN_OPERATION', operation);
            // 新查询包含资格判断，未实现会话桥前不退回公共域名读取。
            if (preview && ['DiscountController.activity', 'DiscountController.productActivities', 'DiscountController.checkoutActivities'].includes(operation))
                throw new ShopccApiError('Discount activity queries require a visitor storefront; use fixture data in preview', 403, 'PREVIEW_ACTIVITY_QUERY_UNAVAILABLE', operation);
            if (mcpCheckoutDemo) {
                if (request.signal?.aborted || lifetime.signal.aborted)
                    throw new DOMException('Preview request aborted', 'AbortError');
                const demo = demoCheckoutRead(operation, args);
                if (demo !== undefined)
                    return demo;
            }
            if (accountPreview && accountPreviewOperations.has(operation))
                return checkoutPreviewRead(operation, args, request, true);
            if (preview && checkoutPreviewReads.has(operation))
                return checkoutPreviewRead(operation, args, request);
            // Only the exact order embedded by the authenticated preview renderer is readable here.
            if (preview && operation === 'OrderController.detail') {
                if (options.previewOrder?.id !== String(args.query?.id))
                    throw new ShopccApiError('Order unavailable in this preview', 403, 'PREVIEW_ORDER_SCOPE', operation);
                return JSON.parse(JSON.stringify(options.previewOrder.data));
            }
            if (temporaryScope && (preview ? !temporaryReads.has(operation) : endpoint.scope !== 'storefront'))
                throw new ShopccApiError('Temporary storefront is read-only', 403, 'TEMPORARY_READ_ONLY', operation);
            const previewReads = ['ProductController.page', 'ProductController.listPage', 'ProductController.skuBatch',
                'CollectionController.list', 'OrderController.list', 'ArticleController.page', 'BlogController.page', 'DiscountController.apply',
                'ProductReviewController.page', 'ProductReviewController.allPage'];
            if (preview && !temporaryScope && !['GET', 'HEAD'].includes(endpoint.method) && !previewReads.includes(operation))
                assertWritable();
            if (endpoint.scope === 'serverOnly')
                throw new ShopccApiError('Server-only operation', 403, 'SERVER_ONLY', operation);
            if (endpoint.scope === 'admin' && !options.adminToken)
                throw new ShopccApiError('Admin credential required', 403, 'ADMIN_REQUIRED', operation);
            if (endpoint.auth && !token)
                throw new ShopccApiError('Login required', 401, 'LOGIN_REQUIRED', operation);
            let path = endpoint.path.replace(/\{(\*?)([^}]+)\}/g, (_match, wildcard, name) => {
                const value = args.path?.[name];
                if (value === undefined)
                    throw new Error(`Missing path parameter: ${name}`);
                if (value.split('/').some(segment => segment === '.' || segment === '..'))
                    throw new Error('Invalid path parameter');
                return wildcard ? value.replace(/^\/+/, '').split('/').map(encodeURIComponent).join('/') : encodeURIComponent(value);
            });
            if (path.endsWith('/**')) {
                const value = args.path?.path ?? '';
                if (value.split('/').some(segment => segment === '.' || segment === '..'))
                    throw new Error('Invalid gateway path');
                path = path.slice(0, -2) + value.split('/').map(encodeURIComponent).join('/');
            }
            const url = new URL(`/api${path}`, window.location.origin);
            for (const [key, value] of Object.entries(args.query ?? {})) {
                if (value !== undefined && value !== null) {
                    if (key === 'shopId' || (temporaryScope && key === 'decorationId'))
                        throw new Error('Tenant query override is not allowed');
                    if (Array.isArray(value))
                        for (const item of value)
                            url.searchParams.append(key, String(item));
                    else
                        url.searchParams.set(key, String(value));
                }
            }
            applyTemporaryScope(url);
            const method = endpoint.method === 'ANY' ? request.method ?? 'GET' : endpoint.method;
            if (!/^(GET|HEAD|POST|PUT|PATCH|DELETE|OPTIONS)$/.test(method))
                throw new Error('Invalid HTTP method');
            const headers = new Headers();
            for (const [name, value] of Object.entries(args.headers ?? {})) {
                if (['authorization', 'host', 'cookie', 'x-decoration-token'].includes(name.toLowerCase())
                    || !endpoint.parameters.some(parameter => parameter.kind === 'RequestHeader' && parameter.name.toLowerCase() === name.toLowerCase()))
                    throw new Error('Unsupported request header');
                headers.set(name, value);
            }
            // 沙盒授权仅随装修预览清单内的只读调用发送，配送等原有会话桥在此之前处理。
            if (sandboxReadGrant && temporaryReads.has(operation)) {
                headers.set('X-ShopCC-Sandbox-Preview', sandboxReadGrant);
            }
            if (operation === 'OrderController.createLead')
                headers.set('X-ShopCC-Checkout-Scope', 'order');
            if (token && endpoint.scope === 'storefront' && (endpoint.auth || endpoint.path.startsWith('/order/') || endpoint.path.startsWith('/review/v2/'))) {
                headers.set('Authorization', `Bearer ${token}`);
            }
            if (endpoint.scope === 'admin')
                headers.set('X-Decoration-Token', options.adminToken);
            let body;
            if (args.body !== undefined && !['GET', 'HEAD'].includes(method)) {
                if (args.body instanceof FormData) {
                    if (request.contentType)
                        throw new Error('FormData content type must be set by the browser');
                    body = args.body;
                }
                else if (request.bodyFormat === 'raw') {
                    if (!(typeof args.body === 'string' || args.body instanceof Blob || args.body instanceof URLSearchParams
                        || args.body instanceof ArrayBuffer || ArrayBuffer.isView(args.body)))
                        throw new Error('Invalid raw request body');
                    body = args.body;
                    if (request.contentType)
                        headers.set('Content-Type', request.contentType);
                }
                else {
                    headers.set('Content-Type', 'application/json');
                    body = JSON.stringify(args.body);
                }
            }
            const abort = new AbortController();
            const requestSignal = request.signal ?? lifetime.signal;
            const cancel = () => abort.abort(requestSignal.reason);
            const cancelLifetime = () => abort.abort(lifetime.signal.reason);
            requestSignal.addEventListener('abort', cancel, { once: true });
            lifetime.signal.addEventListener('abort', cancelLifetime, { once: true });
            if (requestSignal.aborted)
                cancel();
            if (lifetime.signal.aborted)
                cancelLifetime();
            const timer = setTimeout(() => abort.abort(new Error('Request timed out')), request.timeoutMs ?? 15000);
            const activityRevision = operation === 'DiscountController.apply' ? shareQuoteActivity(args.body) : undefined;
            try {
                const response = await fetch(url, { method, headers, body, signal: abort.signal,
                    credentials: temporaryScope ? 'omit' : 'same-origin', ...(temporaryScope ? { cache: 'no-store' } : {}) });
                if (response.status === 401) {
                    token = null;
                    write('token', null);
                    events.emit('auth:expired');
                }
                if (!response.ok)
                    throw new ShopccApiError(`HTTP ${response.status}`, response.status, response.status, operation, response.headers.get('X-Request-ID'));
                if (endpoint.raw || request.raw)
                    return response;
                const result = await response.json();
                if (result.code === 401) {
                    token = null;
                    write('token', null);
                    events.emit('auth:expired');
                }
                if (result.code !== 200)
                    throw new ShopccApiError(result.msg || 'API operation failed', response.status, result.code, operation);
                exposeMinimumOriginalPrice(operation, result.data);
                return result.data;
            }
            catch (error) {
                // 慢请求失败不能清空更新后的试算输入；已失败的当前输入不再供其他组件展示。
                if (activityRevision !== undefined && activityRevision === quoteActivityRevision && !lifetime.signal.aborted)
                    quoteActivitySource?.update(null);
                throw error;
            }
            finally {
                clearTimeout(timer);
                requestSignal.removeEventListener('abort', cancel);
                lifetime.signal.removeEventListener('abort', cancelLifetime);
            }
        }
        const domain = (controller) => {
            const methods = {};
            for (const [operation, endpoint] of Object.entries(ShopccV2.endpoints)) {
                if (!operation.startsWith(`${controller}.`) || operation.slice(controller.length + 1).includes('.'))
                    continue;
                const name = operation.slice(controller.length + 1);
                methods[name] = (args = {}, request) => {
                    const query = {}, path = {};
                    const rest = { ...args };
                    // 兼容已安装 r003 便捷方法的嵌套写法，不影响其余领域方法。
                    if (operation === 'OrderController.paymentResult' && rest.query && typeof rest.query === 'object') {
                        rest.orderNo ?? (rest.orderNo = rest.query.orderNo);
                        delete rest.query;
                    }
                    for (const field of endpoint.query)
                        if (field in rest) {
                            query[field] = rest[field];
                            delete rest[field];
                        }
                    for (const match of endpoint.path.matchAll(/\{\*?([^}]+)\}/g)) {
                        if (match[1] in rest) {
                            path[match[1]] = String(rest[match[1]]);
                            delete rest[match[1]];
                        }
                    }
                    return call(operation, { path, query: endpoint.method === 'GET' ? { ...rest, ...query } : query,
                        body: endpoint.method === 'GET' ? undefined : rest }, request);
                };
            }
            return methods;
        };
        // 公共地址字典可用于正常商城和只读预览；仍走 SDK 的取消、解包与错误处理。
        // 地区参考数据只辅助填表；字典ID不替代订单现有state/city文本。
        const country = {
            list: (request) => call('CountryController.list', {}, request),
            states: (query, request) => call('CountryController.states', { query: { ...query } }, request),
            cities: (query, request) => call('CountryController.cities', { query: { ...query } }, request)
        };
        // 商品配置的店铺、装修由宿主固定；作者只指定商品与稳定格式标记。
        const configIdentity = (args) => {
            if (!/^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$/.test(args.configKey) || !Number.isInteger(args.schemaVersion) || args.schemaVersion < 1)
                throw new Error('Invalid configuration key or schema version.');
            if (Boolean(args.productId) === Boolean(args.routeName))
                throw new Error('Provide either a product ID or a route name, but not both.');
            return { ...(args.productId ? { productId: args.productId } : { routeName: args.routeName }), configKey: args.configKey, schemaVersion: args.schemaVersion };
        };
        const configGet = async (args, request = {}) => {
            const identity = configIdentity(args);
            // 历史发布预览使用所选版本快照，不能误读当前草稿。
            if (options.productConfigSnapshot)
                return options.productConfigSnapshot.find(row => row.configKey === identity.configKey && row.schemaVersion === identity.schemaVersion && (identity.productId ? row.productId === identity.productId : row.routeName === identity.routeName)) || null;
            if (preview)
                return checkoutPreviewRead('get', { body: identity }, request, false, true);
            if (!options.decorationId)
                return null;
            // 临时入口的装修已由统一传输绑定；不能再把它当作作者可覆盖的查询参数。
            return call('StorefrontV2ProductConfigController.get', { query: { ...identity, ...(!temporaryScope ? { decorationId: options.decorationId } : {}) } }, request);
        };
        const componentConfig = {
            get: configGet,
            save: (args, request = {}) => checkoutPreviewRead('save', { body: { ...configIdentity(args), values: args.values, expectedVersion: args.expectedVersion } }, request, false, true),
            remove: (args, request = {}) => checkoutPreviewRead('remove', { body: { ...configIdentity(args), expectedVersion: args.expectedVersion } }, request, false, true),
            async resolve(args, request = {}) {
                const defaults = JSON.parse(JSON.stringify(args.defaults || {}));
                if (args.mode === 'uniform')
                    return { values: defaults, source: 'default', status: 'uniform' };
                try {
                    const row = await configGet(args, request);
                    if (!row)
                        return { values: defaults, source: 'default', status: 'missing' };
                    if (row.schemaVersion !== args.schemaVersion)
                        return { values: defaults, source: 'default', status: 'incompatible' };
                    // 顶层整体覆盖，0、false、空数组和空字符串仍是明确配置。
                    return { values: { ...defaults, ...row.values }, source: 'product', status: 'applied', recordVersion: row.version };
                }
                catch (error) {
                    if (request.signal?.aborted)
                        throw error;
                    return { values: defaults, source: 'default', status: 'unavailable' };
                }
            }
        };
        // 收藏仅在当前浏览器按店铺隔离，预览沿用内存存储，不伪造账号接口。
        let wishes = new Set();
        try {
            const stored = JSON.parse(read('wishlist') || '[]');
            if (Array.isArray(stored))
                wishes = new Set(stored.filter((id) => typeof id === 'string' && /^[1-9][0-9]{0,18}$/.test(id)));
        }
        catch { /* 收藏缓存损坏时只重置收藏，不阻断商城启动。 */ }
        const wishlist = { has: (productId) => wishes.has(productId), toggle(productId) { if (!/^[1-9][0-9]{0,18}$/.test(productId))
                throw new Error('Invalid product ID.'); wishes.has(productId) ? wishes.delete(productId) : wishes.add(productId); write('wishlist', JSON.stringify([...wishes])); return wishes.has(productId); } };
        let trackedProductRoute;
        const product = { ...domain('ProductController'), componentConfig,
            page: (body = {}, request) => call('ProductController.page', { body }, request),
            async detail(query, request) {
                const detail = await call('ProductController.detail', { query }, request);
                // 详情读取也用于列表和组件预加载，仅统计当前详情页实际展示的商品。
                const detailPrefix = (options.logicalPath || window.location.pathname).match(/^\/(products?)\/[^/]+\/?$/)?.[1];
                if (!detailPrefix)
                    return detail;
                let currentRoute;
                try {
                    currentRoute = navigation.segment('/' + detailPrefix);
                }
                catch {
                    return detail;
                }
                if (detail?.id == null || currentRoute !== query.routeName || trackedProductRoute === currentRoute)
                    return detail;
                trackedProductRoute = currentRoute;
                const firstSku = Array.isArray(detail?.skus) ? detail.skus[0] : undefined;
                // 仍走 tracking.track；金额用展示币种分，供 TikTok/Meta ViewContent 的 value。
                void (async () => {
                    const payload = {
                        productId: detail?.id != null ? String(detail.id) : undefined,
                        skuId: firstSku?.id != null ? String(firstSku.id) : undefined,
                        routeName: query.routeName,
                        productName: typeof detail?.name === 'string' ? detail.name : undefined
                    };
                    try {
                        const selected = await currency.getCurrent();
                        const price = Number(firstSku?.price);
                        if (selected?.code && firstSku?.price != null && Number.isSafeInteger(price) && price >= 0) {
                            payload.payAmount = currency.convertMinorUnits(price, selected);
                            payload.currency = selected.code;
                        }
                    }
                    catch { /* 无币种/价格时仍打浏览，不阻断详情返回。 */ }
                    await trackBrowserEvent('product_view', payload);
                })().catch(() => undefined);
                return detail;
            }
        };
        async function authenticate(operation, body, request) {
            const result = await call(operation, { body }, request);
            token = result.token;
            write('token', token);
            write('customerId', String(result.customerId));
            void pixelRuntime.identify({ email: typeof body.email === 'string' ? body.email : undefined, externalId: result.customerId });
            if (!accountPreview)
                await cart.merge().catch(error => events.emit('cart:merge-failed', error));
            events.emit('auth:changed', result);
            notifyCart();
            return result;
        }
        const auth = {
            sendCode: (body, request) => call('AuthController.sendCode', { body }, request),
            verifyCode: (body, request) => authenticate('AuthController.verifyCode', body, request),
            register: (body, request) => authenticate('AuthController.register', body, request),
            me: (request) => call('AuthController.me', {}, request),
            isLoggedIn: () => Boolean(token),
            logout() {
                const clear = () => { token = null; write('token', null); write('customerId', null); events.emit('auth:changed', null); notifyCart(); };
                if (accountPreview)
                    return checkoutPreviewRead('AuthController.logout', {}, {}, true).then(clear);
                clear();
            }
        };
        let currencies;
        let selectedCurrency;
        const currencyBindings = new Set();
        function currencyData() {
            if (lifetime.signal.aborted)
                return Promise.reject(new Error('SDK disposed'));
            // 只在访客初始化时请求浏览器地区匹配；预览及公开币种列表保留店铺默认值。
            if (!currencies)
                currencies = (preview
                    ? currency.list()
                    : call('CurrencyController.shopCurrencies', { query: { localize: true } }))
                    .catch(error => { currencies = undefined; throw error; });
            return currencies;
        }
        function convertedCurrency(result, selected) {
            const primary = result.currencies.find(item => item.isPrimary === true || item.isPrimary === 1) ?? result.currencies[0];
            const sourceRate = Number(primary.exchangeRate ?? 1), targetRate = Number(selected.exchangeRate ?? 1);
            if (!Number.isFinite(sourceRate) || sourceRate <= 0 || !Number.isFinite(targetRate) || targetRate <= 0)
                throw new Error('Invalid exchange rate');
            return { ...selected, conversionRate: selected.code === primary.code ? 1 : targetRate / sourceRate };
        }
        const currencyEnabled = (item) => item.status === undefined || item.status === 1;
        const currency = {
            convertMinorUnits(base, selected) {
                const rate = Number(selected.conversionRate ?? 1), amount = Math.round(base * rate);
                if (!Number.isSafeInteger(base) || base < 0 || !Number.isFinite(rate) || rate <= 0 || !Number.isSafeInteger(amount) || amount < 0)
                    throw new Error('Invalid amount');
                return amount;
            },
            list(request) { return call('CurrencyController.shopCurrencies', {}, request); },
            getDefault() {
                return currencyData().then(result => {
                    if (lifetime.signal.aborted)
                        throw new Error('SDK disposed');
                    if (!selectedCurrency) {
                        const enabled = result.currencies.filter(currencyEnabled), saved = preview ? null : read('currency');
                        const selected = enabled.find(item => item.code === saved) ?? enabled.find(item => item.code === result.defaultCurrencyCode) ?? enabled[0];
                        if (!selected)
                            throw new Error('Shop has no currencies');
                        selectedCurrency = convertedCurrency(result, selected);
                    }
                    return { ...selectedCurrency };
                });
            },
            getCurrent() { return currency.getDefault(); },
            async setSelected(code) {
                const result = await currencyData();
                if (lifetime.signal.aborted)
                    throw new Error('SDK disposed');
                const selected = result.currencies.find(item => item.code === code && currencyEnabled(item));
                if (!selected)
                    throw new Error('Currency is not available in this shop');
                const next = convertedCurrency(result, selected), previous = await currency.getDefault();
                if (lifetime.signal.aborted)
                    throw new Error('SDK disposed');
                selectedCurrency = next;
                if (!preview)
                    write('currency', next.code);
                if (previous.code !== next.code)
                    events.emit('currency:changed', { ...next });
                return { ...next };
            },
            async bindPrice(element, baseCents, options = {}) {
                let base = baseCents, disposed = false, current = await currency.getCurrent();
                const draw = (amount, selected) => {
                    const formatted = currency.formatMoney(currency.convertMinorUnits(amount, selected), selected, options.locale);
                    if (!disposed)
                        element.textContent = formatted;
                };
                const dispose = () => { disposed = true; off(); options.signal?.removeEventListener('abort', dispose); currencyBindings.delete(dispose); };
                const off = events.on('currency:changed', value => {
                    if (disposed)
                        return;
                    // 只消费SDK已验证的当前币种，不让其他事件载荷覆盖汇率。
                    if (selectedCurrency) {
                        current = { ...selectedCurrency };
                        draw(base, current);
                    }
                });
                currencyBindings.add(dispose);
                options.signal?.addEventListener('abort', dispose, { once: true });
                if (options.signal?.aborted || lifetime.signal.aborted)
                    dispose();
                if (selectedCurrency)
                    current = { ...selectedCurrency };
                try {
                    if (!disposed)
                        draw(base, current);
                }
                catch (error) {
                    dispose();
                    throw error;
                }
                return { update(amount) { if (disposed)
                        return; draw(amount, current); base = amount; }, dispose };
            },
            formatMoney(amount, selected, locale) {
                if (!Number.isSafeInteger(amount))
                    throw new Error('Amount must be integer minor units');
                // 美元金额统一显示 $1,234.56，避免访客语言决定是否显示 US 前缀。
                const displayLocale = selected.code.toUpperCase() === 'USD' ? 'en-US' : locale;
                return new Intl.NumberFormat(displayLocale, { style: 'currency', currency: selected.code }).format(amount / 100);
            }
        };
        let cartQueue = Promise.resolve();
        // Workbench cart state belongs to this open session, never the customer's saved cart.
        // 装修预览在临时域名下也只使用本次预览的内存购物车，不继承共享域名身份。
        let memoryCart = mcpCheckoutDemo ? [{ skuId: demoSku.id, quantity: 1 }] : preview && Array.isArray(options.previewCart)
            ? options.previewCart.slice(0, 100).filter(i => i && /^\d{1,19}$/.test(i.skuId)
                && Number.isInteger(i.quantity) && i.quantity > 0 && i.quantity <= 999)
                .map(i => ({ skuId: i.skuId, quantity: i.quantity, ...(i.isGift === true ? { isGift: true } : {}) })) : [];
        let memoryGifts = memoryCart.filter(item => item.isGift === true);
        memoryCart = memoryCart.filter(item => item.isGift !== true);
        function cartOwner() {
            if (!token || preview)
                return 'guest';
            // Per-login identity prevents a different account from inheriting local selection/gifts/cache.
            let hash = 2166136261;
            for (let i = 0; i < token.length; i++)
                hash = Math.imul(hash ^ token.charCodeAt(i), 16777619);
            return 'account-' + (hash >>> 0).toString(16);
        }
        const ownerKey = (key) => token && !preview ? key + ':' + cartOwner() : key;
        let previewExcluded = [];
        function exclusions() {
            if (preview)
                return previewExcluded;
            try {
                const list = JSON.parse(read(ownerKey('cart-excluded')) || '[]');
                return Array.isArray(list) ? list.filter(v => typeof v === 'string') : [];
            }
            catch {
                return [];
            }
        }
        function selectCart(ids, selected) {
            const next = new Set(exclusions());
            for (const id of ids)
                if (/^\d{1,19}$/.test(id)) {
                    if (selected)
                        next.delete(id);
                    else
                        next.add(id);
                }
            previewExcluded = [...next];
            if (!preview)
                write(ownerKey('cart-excluded'), JSON.stringify(previewExcluded));
            notifyCart();
        }
        function giftCart() {
            if (preview)
                return memoryGifts.map(item => ({ ...item }));
            try {
                const saved = JSON.parse(read(ownerKey('cart-gifts')) || '[]');
                return Array.isArray(saved) ? saved.filter(item => /^\d{1,19}$/.test(item?.skuId) && Number.isSafeInteger(item.quantity) && item.quantity > 0)
                    .map(item => ({ skuId: item.skuId, quantity: item.quantity, isGift: true })) : [];
            }
            catch {
                return [];
            }
        }
        function notifyCart(items) {
            events.emit('cart:changed', items);
            if (preview)
                document.dispatchEvent(new CustomEvent('shopcc:preview:cart-changed', { detail: [...localCart(), ...giftCart()] }));
        }
        function storeGifts(items) {
            memoryGifts = items;
            if (!preview)
                write(ownerKey('cart-gifts'), JSON.stringify(items));
        }
        const serializeCart = (fn) => {
            const next = cartQueue.then(async () => {
                // Opaque preview iframes cannot use origin-scoped browser locks. Their cart
                // already has a private promise queue and is never shared across tabs.
                if (!preview && navigator.locks)
                    return await navigator.locks.request(prefix + 'cart', fn);
                return await fn();
            });
            cartQueue = next.catch(() => undefined);
            return next;
        };
        function localCart() {
            if (preview)
                return memoryCart;
            try {
                const saved = read('cart');
                if (saved === null)
                    return memoryCart;
                const items = JSON.parse(saved);
                return Array.isArray(items) ? items.filter(i => /^\d+$/.test(i.skuId) && Number.isInteger(i.quantity) && i.quantity > 0) : [];
            }
            catch {
                return [];
            }
        }
        function storeCart(items) { memoryCart = items; if (!preview)
            write('cart', JSON.stringify(items)); notifyCart(items); }
        const cartApi = domain('CartController');
        const cart = {
            preview,
            open() { events.emit('cart:open'); },
            selection: { isSelected: (skuId) => !exclusions().includes(skuId), set: (skuId, selected) => selectCart([skuId], selected), setAll: (skuIds, selected) => selectCart(skuIds, selected) },
            async snapshot(request) {
                const raw = await cart.get(request);
                if (!Array.isArray(raw) || raw.length > 100)
                    throw new Error('Cart is too large or unavailable');
                const ids = raw.map(item => String(item.skuId));
                if (ids.some(id => !/^\d{1,19}$/.test(id)))
                    throw new Error('Invalid cart');
                const owner = cartOwner();
                const [skus, selected] = await Promise.all([ids.length ? call('ProductController.skuBatch', { body: { skuIds: ids } }, request).catch(() => []) : Promise.resolve([]), currency.getCurrent()]);
                if (owner !== cartOwner())
                    throw new Error('Cart account changed');
                let cached = {};
                try {
                    cached = JSON.parse(read(ownerKey('cart-cache')) || '{}');
                }
                catch { }
                if (!Array.isArray(skus))
                    throw new Error('Invalid SKU response');
                const rows = raw.map(item => {
                    const sku = skus.find(row => String(row.id) === String(item.skuId));
                    const quantity = Number(item.quantity), price = Number(sku?.price);
                    const validPrice = sku?.price != null && Number.isSafeInteger(price) && price >= 0;
                    if (!Number.isSafeInteger(quantity) || quantity < 1)
                        throw new Error('Invalid cart quantity');
                    const metadata = { ...cached[String(item.skuId)], ...item, ...sku };
                    const display = { productName: metadata.productName || 'This product is unavailable.', skuName: metadata.skuName || sku?.name || '', image: metadata.image || metadata.skuImage || metadata.productImage || '', productRouteName: metadata.productRouteName || '' };
                    cached[String(item.skuId)] = display;
                    return { ...metadata, ...display, selected: cart.selection.isSelected(String(item.skuId)), skuId: String(item.skuId), quantity, isGift: item.isGift === true, basePrice: price, unitPriceCents: item.isGift === true ? 0 : validPrice ? currency.convertMinorUnits(price, selected) : 0,
                        available: Boolean(sku && sku.available !== false && item.available !== false && validPrice && Number.isSafeInteger(quantity) && quantity > 0 && Number.isSafeInteger(Number(sku.stock)) && Number(sku.stock) >= quantity) };
                });
                if (!preview)
                    write(ownerKey('cart-cache'), JSON.stringify(Object.fromEntries(rows.map(row => [row.skuId, cached[row.skuId]]))));
                const subtotalCents = rows.filter(row => row.available).reduce((sum, row) => sum + row.unitPriceCents * row.quantity, 0);
                if (!Number.isSafeInteger(subtotalCents))
                    throw new Error('Invalid cart total');
                return { items: rows, currency: selected, subtotalCents };
            },
            async get(request) {
                const owner = cartOwner();
                const ordinary = !preview && token ? await call('CartController.get', {}, request) : localCart();
                if (owner !== cartOwner())
                    throw new Error('Cart account changed');
                if (!Array.isArray(ordinary))
                    throw new Error('Invalid cart');
                const gifts = giftCart();
                if (gifts.some(gift => ordinary.some(row => String(row.skuId) === gift.skuId)))
                    throw new Error('A SKU cannot be both ordinary and gift');
                return [...ordinary.map(item => ({ ...item })), ...gifts];
            },
            // The original add(skuId, quantity) contract is preserved. Explicit gifts
            // stay out of the paid-SKU backend cart, as in V1's checkout giftItems.
            add(input, quantity = 1) {
                return serializeCart(async () => {
                    if (!preview)
                        assertWritable();
                    const owner = cartOwner();
                    const addition = typeof input === 'string' ? { items: [{ skuId: input, quantity }] } : input;
                    if (!addition || typeof addition !== 'object' || Array.isArray(addition))
                        throw new Error('Invalid cart item');
                    const normalize = (entries) => {
                        if (entries === undefined)
                            return [];
                        if (!Array.isArray(entries) || entries.length > 100)
                            throw new Error('Invalid cart items');
                        const result = [];
                        for (const item of entries) {
                            if (typeof item?.skuId !== 'string' || !/^\d{1,19}$/.test(item.skuId) || !Number.isSafeInteger(item.quantity) || item.quantity < 1)
                                throw new Error('Invalid cart item');
                            const existing = result.find(row => row.skuId === item.skuId);
                            if (existing)
                                existing.quantity += item.quantity;
                            else
                                result.push({ skuId: item.skuId, quantity: item.quantity });
                            if (existing && !Number.isSafeInteger(existing.quantity))
                                throw new Error('Invalid cart quantity');
                        }
                        return result;
                    };
                    const ordinary = normalize(addition.items), gifts = normalize(addition.giftItems);
                    if (!ordinary.length && !gifts.length)
                        throw new Error('Cart addition is empty');
                    const before = !preview && token && !gifts.length && !giftCart().length ? [] : await cart.get();
                    for (const item of ordinary)
                        if (gifts.some(gift => gift.skuId === item.skuId) || before.some(row => row.skuId === item.skuId && row.isGift === true))
                            throw new Error('A SKU cannot be both ordinary and gift');
                    for (const gift of gifts)
                        if (before.some(row => row.skuId === gift.skuId && row.isGift !== true))
                            throw new Error('A SKU cannot be both ordinary and gift');
                    const all = [...before.map(item => ({ ...item }))];
                    for (const item of [...ordinary, ...gifts]) {
                        const existing = all.find(row => row.skuId === item.skuId);
                        if (existing) {
                            existing.quantity += item.quantity;
                            if (!Number.isSafeInteger(existing.quantity))
                                throw new Error('Invalid cart quantity');
                        }
                        else
                            all.push({ ...item });
                    }
                    if (all.length > 100)
                        throw new Error('Cart is too large');
                    let response;
                    try {
                        if (!preview && token) {
                            for (const item of ordinary)
                                response = await call('CartController.add', { body: item });
                        }
                        else {
                            // Commit locally only after every row and cross-kind conflict passed validation.
                            memoryCart = all.filter(row => !gifts.some(gift => gift.skuId === row.skuId) && row.isGift !== true);
                            if (!preview)
                                write('cart', JSON.stringify(memoryCart));
                        }
                        if (owner !== cartOwner())
                            throw new Error('Cart account changed');
                        const updatedGifts = giftCart();
                        for (const gift of gifts) {
                            const existing = updatedGifts.find(row => row.skuId === gift.skuId);
                            if (existing)
                                existing.quantity += gift.quantity;
                            else
                                updatedGifts.push({ ...gift, isGift: true });
                        }
                        storeGifts(updatedGifts);
                        // 对齐 V1 cart-context：普通加购由 SDK 上层统一打点；赠品不进广告漏斗。
                        // TikTok/Meta 金额事件必须带 value+currency；payAmount 为展示币种分，像素层再 ÷100。
                        try {
                            const skuIds = ordinary.map(item => item.skuId);
                            const [skus, selected] = await Promise.all([
                                call('ProductController.skuBatch', { body: { skuIds } }).catch(() => []),
                                currency.getCurrent().catch(() => undefined)
                            ]);
                            for (const item of ordinary) {
                                const payload = { skuId: item.skuId, quantity: item.quantity };
                                const sku = Array.isArray(skus) ? skus.find(row => String(row?.id) === item.skuId) : undefined;
                                const price = Number(sku?.price);
                                if (selected?.code && sku?.price != null && Number.isSafeInteger(price) && price >= 0) {
                                    try {
                                        const unit = currency.convertMinorUnits(price, selected);
                                        const payAmount = unit * item.quantity;
                                        if (Number.isSafeInteger(payAmount) && payAmount >= 0) {
                                            payload.payAmount = payAmount;
                                            payload.currency = selected.code;
                                        }
                                    }
                                    catch { /* 汇率异常时仍打加购，像素侧因无 value 跳过金额字段。 */ }
                                }
                                void trackBrowserEvent('add_to_cart', payload).catch(() => undefined);
                            }
                        }
                        catch {
                            for (const item of ordinary) {
                                void trackBrowserEvent('add_to_cart', { skuId: item.skuId, quantity: item.quantity }).catch(() => undefined);
                            }
                        }
                        sdk.plugins.doAction('cart.after_add', typeof input === 'string' ? { skuId: input, quantity } : { items: ordinary, giftItems: gifts });
                        return !preview && token ? response : await cart.get();
                    }
                    finally {
                        notifyCart();
                    }
                });
            },
            update(skuId, quantity) {
                return serializeCart(async () => {
                    if (!preview)
                        assertWritable();
                    if (!/^\d{1,19}$/.test(skuId) || !Number.isSafeInteger(quantity))
                        throw new Error('Invalid cart quantity');
                    const gifts = giftCart();
                    const gift = gifts.find(item => item.skuId === skuId);
                    if (gift) {
                        gift.quantity = quantity;
                        storeGifts(gifts.filter(item => item.quantity > 0));
                        notifyCart();
                        return cart.get();
                    }
                    if (!preview && token) {
                        const result = await call('CartController.update', { body: { skuId, quantity } });
                        notifyCart();
                        return result;
                    }
                    const items = localCart().filter(item => item.skuId !== skuId || quantity > 0);
                    const existing = items.find(item => item.skuId === skuId);
                    if (existing)
                        existing.quantity = quantity;
                    storeCart(items);
                    return items;
                });
            },
            remove: (skuId) => cart.update(skuId, 0),
            clear() { return serializeCart(async () => { if (!preview)
                assertWritable(); if (!preview && token)
                await call('CartController.clear', { body: {} }); storeGifts([]); storeCart([]); }); },
            merge() {
                return serializeCart(async () => {
                    if (preview)
                        assertWritable();
                    if (!token)
                        throw new Error('Login required');
                    const owner = cartOwner();
                    for (;;) {
                        let pending;
                        try {
                            pending = JSON.parse(read('cart-merge-pending') || 'null');
                        }
                        catch { }
                        if (pending?.owner !== owner)
                            pending = null;
                        const items = pending?.items || localCart().map(row => ({ skuId: row.skuId, quantity: row.quantity }));
                        if (!items.length) {
                            const gifts = read('cart-gifts');
                            if (gifts) {
                                write(ownerKey('cart-gifts'), gifts);
                                write('cart-gifts', null);
                                notifyCart();
                            }
                            return;
                        }
                        const packet = pending || { owner, mergeId: crypto.randomUUID(), items };
                        write('cart-merge-pending', JSON.stringify(packet));
                        await call('CartController.merge', { body: { items: packet.items, mergeId: packet.mergeId } });
                        if (owner !== cartOwner())
                            throw new Error('Cart account changed');
                        const remaining = localCart().map(row => ({ ...row, quantity: row.quantity - (items.find(sent => sent.skuId === row.skuId)?.quantity || 0) })).filter(row => row.quantity > 0);
                        // Carry explicit guest selection and gifts into this account only after the merge succeeded.
                        const guestExcluded = read('cart-excluded');
                        if (guestExcluded)
                            write(ownerKey('cart-excluded'), guestExcluded);
                        const guestCache = read('cart-cache');
                        if (guestCache)
                            write(ownerKey('cart-cache'), guestCache);
                        const guestGifts = read('cart-gifts');
                        if (guestGifts) {
                            write(ownerKey('cart-gifts'), guestGifts);
                            write('cart-gifts', null);
                        }
                        write('cart-merge-pending', null);
                        storeCart(remaining);
                        if (!remaining.length)
                            return;
                    }
                });
            }
        };
        const boundLinks = new WeakMap();
        const exitHandlers = new Map();
        let exitPending = false;
        function httpsAppUrl(value) {
            const url = new URL(value);
            if (url.protocol !== 'https:' || url.username || url.password)
                throw new Error('App links require HTTPS');
            return url.href;
        }
        const navigation = {
            segment(prefix, id = false) {
                // 自定义入口仍按原有详情路由提取商品、专辑等对象，实际浏览器地址保持新路径。
                const parts = (options.logicalPath ? encodeURI(options.logicalPath) : window.location.pathname).replace(/\/$/, '').split('/'), expected = prefix.split('/');
                if (parts.length !== expected.length + 1 || expected.some((part, i) => part !== parts[i]))
                    throw new Error('Invalid page address');
                let value;
                try {
                    value = decodeURIComponent(parts[parts.length - 1]);
                }
                catch {
                    throw new Error('Invalid page parameter');
                }
                if (!value.trim() || /[/\\\u0000-\u001f\u007f]/.test(value) || value === '.' || value === '..'
                    || (id && (!/^[1-9]\d{0,18}$/.test(value) || (value.length === 19 && value > '9223372036854775807'))))
                    throw new Error('Invalid page parameter');
                return value;
            },
            query() { return new URLSearchParams(window.location.search); },
            loginPath() {
                return navigation.buildLink('/account/login', { return_to: window.location.pathname + window.location.search + window.location.hash }, { preserveQuery: false });
            },
            buildUrl(route, query, options = {}) {
                if (!route.trim() || /[\\\u0000-\u001f\u007f]/.test(route))
                    throw new Error('Invalid storefront route');
                const url = new URL(route, /^[?#]/.test(route) ? window.location.href : window.location.origin + '/');
                if (url.origin !== window.location.origin || !['https:', 'http:'].includes(url.protocol) || url.username || url.password)
                    throw new Error('Navigation must stay on the storefront');
                const targetQuery = new URLSearchParams(url.search);
                const merged = new URLSearchParams();
                const local = (key) => ['page', 'q', 'sort_by', 'variant', 'return_to'].includes(key) || key.startsWith('filter.');
                for (const [key, value] of navigation.query()) {
                    const preserve = options.preserveQuery;
                    if (preserve === false || (Array.isArray(preserve) && !preserve.includes(key))
                        || (preserve === undefined && url.pathname !== window.location.pathname && local(key)))
                        continue;
                    merged.append(key, value);
                }
                for (const key of new Set(targetQuery.keys())) {
                    merged.delete(key);
                    for (const value of targetQuery.getAll(key))
                        merged.append(key, value);
                }
                if (query instanceof URLSearchParams) {
                    for (const key of new Set(query.keys())) {
                        merged.delete(key);
                        for (const value of query.getAll(key))
                            merged.append(key, value);
                    }
                }
                else if (query)
                    for (const [key, value] of Object.entries(query)) {
                        if (value === undefined)
                            continue;
                        merged.delete(key);
                        for (const item of Array.isArray(value) ? value : [value]) {
                            if (item === null)
                                continue;
                            if (!['string', 'number', 'boolean'].includes(typeof item) || (typeof item === 'number' && !Number.isFinite(item)))
                                throw new Error('Invalid navigation query value');
                            merged.append(key, String(item));
                        }
                    }
                url.search = merged.toString();
                if (temporaryScope && staticTarget(url)) {
                    url.searchParams.delete('shopId');
                    url.searchParams.delete('decorationId');
                }
                else
                    applyTemporaryScope(url);
                return url.href;
            },
            buildLink(route, query, options) {
                const url = new URL(navigation.buildUrl(route, query, options));
                return url.pathname + url.search + url.hash;
            },
            navigate(route, query, options = {}) {
                const url = navigation.buildUrl(route, query, options);
                // 结账内切换、查看结果均是正常流程，卸载前通知插件放行，不传订单号或支付地址。
                if (/^\/(?:page-v2\/)?(?:checkout(?:\/|$)|payment-result\/[^/]+\/?$)/.test(new URL(url).pathname)) {
                    events.emit('checkout:continue');
                }
                if (options.replace)
                    window.location.replace(url);
                else
                    window.location.assign(url);
            },
            // 同一类离开请求只交给一个插件，卸载时释放阻塞中的导航。
            onExitIntent(kind, run, signal) {
                if (signal?.aborted || lifetime.signal.aborted || exitHandlers.has(kind))
                    return () => undefined;
                const registration = { run, lifetime: new AbortController() };
                const off = () => {
                    if (exitHandlers.get(kind) === registration)
                        exitHandlers.delete(kind);
                    registration.lifetime.abort();
                    signal?.removeEventListener('abort', off);
                    lifetime.signal.removeEventListener('abort', off);
                };
                exitHandlers.set(kind, registration);
                signal?.addEventListener('abort', off, { once: true });
                lifetime.signal.addEventListener('abort', off, { once: true });
                return off;
            },
            async requestExit(request, signal) {
                if (lifetime.signal.aborted || signal?.aborted)
                    return false;
                if (request.paymentActive)
                    return true;
                if (exitPending)
                    return false;
                const closing = request.reason === 'close-store';
                const handler = (!closing || request.checkout ? exitHandlers.get('checkout.exit_intent') : undefined)
                    ?? (closing ? exitHandlers.get('store.exit_intent') : undefined);
                if (!handler)
                    return true;
                const intent = Object.freeze({ reason: request.reason,
                    href: request.href ? navigation.buildLink(request.href, undefined, { preserveQuery: false }) : undefined });
                const active = new AbortController();
                const abort = () => active.abort();
                signal?.addEventListener('abort', abort, { once: true });
                handler.lifetime.signal.addEventListener('abort', abort, { once: true });
                const cancelled = new Promise(resolve => active.signal.addEventListener('abort', () => resolve('leave'), { once: true }));
                exitPending = true;
                try {
                    const reply = await Promise.race([cancelled, handler.run(intent, active.signal)]);
                    return !signal?.aborted && !lifetime.signal.aborted && reply !== 'stay';
                }
                catch (error) {
                    events.emit('plugin:error', error);
                    return !signal?.aborted && !lifetime.signal.aborted;
                }
                finally {
                    exitPending = false;
                    abort();
                    signal?.removeEventListener('abort', abort);
                    handler.lifetime.signal.removeEventListener('abort', abort);
                }
            },
            appLink(link) {
                return Object.freeze({ url: httpsAppUrl(link.url), fallbackUrl: httpsAppUrl(link.fallbackUrl) });
            },
            // 在可信点击内同步交给浏览器，不用计时器猜测 App 是否安装。
            openApp(link, event) {
                const target = navigation.appLink(link);
                if (preview || lifetime.signal.aborted || !(event instanceof window.Event) || !event.isTrusted || event.type !== 'click'
                    || (window.navigator.userActivation && !window.navigator.userActivation.isActive))
                    return false;
                window.location.assign(target.url);
                return true;
            },
            replaceQuery(query) {
                const path = navigation.buildLink(window.location.pathname + window.location.hash, query, { preserveQuery: false });
                window.history.replaceState(window.history.state, '', path);
                events.emit('navigation:changed', path);
            },
            updateQuery(query) {
                const path = navigation.buildLink(window.location.pathname + window.location.hash, query, { preserveQuery: true });
                window.history.replaceState(window.history.state, '', path);
                events.emit('navigation:changed', path);
            },
            bindLink(anchor, route, query, options, signal = lifetime.signal) {
                boundLinks.get(anchor)?.();
                const refresh = () => { anchor.href = navigation.buildLink(route, query, options); };
                refresh();
                if (signal.aborted || lifetime.signal.aborted)
                    return () => undefined;
                const click = (event) => {
                    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
                        || anchor.hasAttribute('download') || (anchor.target && anchor.target !== '_self'))
                        return;
                    event.preventDefault();
                    navigation.navigate(route, query, options);
                };
                anchor.addEventListener('click', click);
                const off = events.on('navigation:changed', refresh);
                const cleanup = () => {
                    anchor.removeEventListener('click', click);
                    off();
                    signal.removeEventListener('abort', cleanup);
                    lifetime.signal.removeEventListener('abort', cleanup);
                    if (boundLinks.get(anchor) === cleanup)
                        boundLinks.delete(anchor);
                };
                boundLinks.set(anchor, cleanup);
                signal.addEventListener('abort', cleanup, { once: true });
                lifetime.signal.addEventListener('abort', cleanup, { once: true });
                return cleanup;
            }
        };
        let temporaryLinksObserver;
        const staticTarget = (url) => /\.(?:avif|bmp|gif|ico|jpe?g|png|svg|webp|mp4|webm|mov|mp3|ogg|wav|pdf|zip|css|[cm]?js|map|woff2?|ttf|eot)(?:$|\/)/i.test(url.pathname)
            || /^\/(?:api|assets|media|uploads|storefront-v2)(?:\/|$)/.test(url.pathname);
        function temporaryPageUrl(value) {
            if (!temporaryScope || !value.trim() || value.startsWith('#'))
                return;
            try {
                const url = new URL(value, window.location.href);
                if (url.origin !== window.location.origin || !['http:', 'https:'].includes(url.protocol) || url.username || url.password || staticTarget(url))
                    return;
                applyTemporaryScope(url);
                return url;
            }
            catch {
                return;
            }
        }
        function scopeAnchor(anchor) {
            if (anchor.hasAttribute('download'))
                return;
            const value = anchor.getAttribute('href') || '', url = temporaryPageUrl(value);
            if (url && value !== url.pathname + url.search + url.hash)
                anchor.setAttribute('href', url.pathname + url.search + url.hash);
        }
        function temporaryLinkEvent(event) {
            const target = event.target instanceof Element ? event.target.closest('a[href]') : null;
            if (target instanceof HTMLAnchorElement)
                scopeAnchor(target);
        }
        function temporaryFormEvent(event) {
            const form = event.target;
            if (!(form instanceof HTMLFormElement))
                return;
            const submitter = event.submitter;
            const method = submitter?.getAttribute('formmethod') ?? form.method;
            if (method.toLowerCase() !== 'get')
                return;
            const action = submitter?.getAttribute('formaction') ?? form.getAttribute('action') ?? window.location.href;
            const url = temporaryPageUrl(action || window.location.href);
            if (!url || !temporaryScope)
                return;
            // 浏览器 GET 提交会替换 action 的 query，必须把作用域写成唯一的成功表单字段。
            for (const field of Array.from(form.elements)) {
                if ((field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement)
                    && ['shopId', 'decorationId'].includes(field.name))
                    field.disabled = true;
            }
            form.querySelectorAll('input[data-temporary-scope]').forEach(input => input.remove());
            for (const [name, value] of Object.entries({ shopId: temporaryScope.shopId, decorationId: temporaryScope.decorationId })) {
                if (value === undefined)
                    continue;
                const input = document.createElement('input');
                input.type = 'hidden';
                input.name = name;
                input.value = value;
                input.dataset.temporaryScope = 'true';
                form.append(input);
            }
            // 既有组件通常 preventDefault 后由 navigation 执行，原生表单则保留 hash。
            if (submitter?.hasAttribute('formaction'))
                submitter.formAction = url.href;
            else
                form.action = url.href;
        }
        if (temporaryScope) {
            document.querySelectorAll('a[href]').forEach(scopeAnchor);
            // 商品等组件会异步插入链接，因此需持续补齐临时商店范围；只在共享临时入口启用。
            temporaryLinksObserver = new MutationObserver(records => {
                for (const record of records) {
                    if (record.type === 'attributes' && record.target instanceof HTMLAnchorElement)
                        scopeAnchor(record.target);
                    for (const node of Array.from(record.addedNodes))
                        if (node instanceof Element) {
                            if (node instanceof HTMLAnchorElement)
                                scopeAnchor(node);
                            node.querySelectorAll('a[href]').forEach(scopeAnchor);
                        }
                }
            });
            temporaryLinksObserver.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
            for (const type of ['click', 'auxclick', 'contextmenu'])
                document.addEventListener(type, temporaryLinkEvent, true);
            document.addEventListener('submit', temporaryFormEvent, true);
        }
        function uuid() {
            const bytes = window.crypto.getRandomValues(new Uint8Array(16));
            bytes[6] = (bytes[6] & 15) | 64;
            bytes[8] = (bytes[8] & 63) | 128;
            const hex = Array.from(bytes, value => value.toString(16).padStart(2, '0')).join('');
            return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
        }
        const query = new URLSearchParams(window.location.search);
        const defaultInviteParameter = 'invite_code';
        const inviteParameter = options.inviteParameter && /^[a-zA-Z][a-zA-Z0-9_-]{0,63}$/.test(options.inviteParameter)
            ? options.inviteParameter : defaultInviteParameter;
        const candidateInvite = query.get(inviteParameter)?.trim() || '';
        const inviteCode = candidateInvite.length <= 128 && candidateInvite !== 'null'
            && !/[?&=,，\s\p{Cc}]/u.test(candidateInvite) ? candidateInvite : '';
        // nb_cid 与 newsbreak_cid 同义；否则仅带 nb_cid 的广告链会被误判为 direct。
        const newsbreakCid = query.get('newsbreak_cid') || query.get('nb_cid') || '';
        const source = query.get('fbclid') ? 'facebook' : query.get('ttclid') ? 'tiktok' : query.get('gclid') ? 'google'
            : newsbreakCid ? 'newsbreak' : query.get('utm_source') || 'direct';
        // 旧版曾在统计会话中保留私密链接。只剔除代客凭证片段，保留普通锚点和归因参数。
        const publicUrl = (url) => url.replace(/#M[0-9a-f]{31}\.[A-Za-z0-9_-]{43}$/, '');
        const attribution = { source, landingPage: publicUrl(window.location.href), referrer: document.referrer, capturedAt: new Date().toISOString() };
        attribution.inviteParameter = inviteParameter;
        if (inviteCode)
            attribution.inviteCode = inviteCode;
        if (source === 'facebook')
            attribution.platform = 'FACEBOOK';
        if (source === 'tiktok')
            attribution.platform = 'TIKTOK';
        if (source === 'newsbreak')
            attribution.platform = 'NEWSBREAK';
        if (newsbreakCid)
            attribution.newsbreakCid = newsbreakCid;
        for (const [param, field] of Object.entries({ fbclid: 'fbclid', ttclid: 'ttclid', gclid: 'gclid',
            utm_source: 'utmSource', utm_medium: 'utmMedium', utm_campaign: 'utmCampaign', utm_content: 'utmContent', utm_term: 'utmTerm' })) {
            if (query.get(param))
                attribution[field] = query.get(param);
        }
        // 广告路由只读当前落地链接，不能用旧统计会话的来源校验新链接。
        const { code: pixelCode, ...pixelLanding } = ShopccV2.readPixelLanding(window.location.search, document.referrer);
        const eventAttribution = (stored, resolvedCode) => {
            const hasClick = !!(pixelCode || pixelLanding.fbclid || pixelLanding.ttclid || pixelLanding.newsbreakCid || pixelLanding.gclid);
            const merged = hasClick ? { ...stored, ...pixelLanding } : { ...stored };
            // URL 和会话编码都是候选值，只有公开路由接口确认后才交给服务端回传。
            delete merged.pixelCode;
            return { ...ShopccV2.pixelAttribution(merged), ...(resolvedCode ? { pixelCode: resolvedCode } : {}) };
        };
        let memoryIdentity;
        function identity() {
            // 代客页的组件即使主动读取身份，也不读取或更新浏览器中的访客会话。
            if (privateCheckout) {
                return memoryIdentity ?? (memoryIdentity = { visitorId: uuid(), sessionId: uuid(), lastActiveAt: Date.now(),
                    attribution, startEventId: uuid(), startPending: false });
            }
            const pattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
            let visitorId = read('visitor');
            if (!visitorId || !pattern.test(visitorId)) {
                visitorId = uuid();
                write('visitor', visitorId);
            }
            let current = memoryIdentity;
            try {
                const stored = JSON.parse(read('analytics-session') || 'null');
                if (stored && pattern.test(stored.sessionId) && pattern.test(stored.startEventId) && stored.attribution)
                    current = stored;
            }
            catch { /* Replace invalid saved sessions. */ }
            // 参数名随会话冻结。改店铺设置本身不会中断已有会话，原参数下的新推广码仍可开启独立会话。
            if (!current || current.visitorId !== visitorId || !Number.isFinite(current.lastActiveAt) || Date.now() - current.lastActiveAt > 30 * 60000
                || (inviteCode && inviteCode !== current.attribution.inviteCode
                    && inviteParameter === (current.attribution.inviteParameter || defaultInviteParameter))) {
                current = { visitorId, sessionId: uuid(), lastActiveAt: Date.now(), attribution, startEventId: uuid(), startPending: true };
            }
            else if (pixelLanding.newsbreakCid || pixelLanding.fbclid || pixelLanding.ttclid || pixelCode) {
                // 同会话再次带点击参数时补齐归因，避免结账页丢 nb_cid / pixel_code。
                current.attribution = {
                    ...current.attribution,
                    ...(pixelLanding.source && pixelLanding.source !== 'direct' ? { source: pixelLanding.source } : {}),
                    ...(pixelLanding.platform ? { platform: pixelLanding.platform } : {}),
                    ...(pixelLanding.newsbreakCid ? { newsbreakCid: pixelLanding.newsbreakCid } : {}),
                    ...(pixelLanding.fbclid ? { fbclid: pixelLanding.fbclid } : {}),
                    ...(pixelLanding.ttclid ? { ttclid: pixelLanding.ttclid } : {}),
                    ...(pixelCode ? { pixelCode } : {})
                };
            }
            if (typeof current.attribution.landingPage === 'string') {
                current.attribution.landingPage = publicUrl(current.attribution.landingPage);
            }
            current.lastActiveAt = Date.now();
            memoryIdentity = current;
            write('analytics-session', JSON.stringify(current));
            return current;
        }
        // 结账等后续页常无 nb_cid/pixel_code：沿用会话里已解析的像素编码与来源，否则付款方式/下单像素会丢。
        const bootSession = analyticsDisabled ? undefined : identity();
        const landingClickPlatform = !!(pixelLanding.fbclid || pixelLanding.ttclid || pixelLanding.newsbreakCid
            || ['facebook', 'instagram', 'tiktok', 'newsbreak'].includes(pixelLanding.source));
        const sessionPixelCode = !pixelCode && !landingClickPlatform
            && typeof bootSession?.attribution.pixelCode === 'string'
            ? ShopccV2.normalizePixelCode(bootSession.attribution.pixelCode) : undefined;
        const runtimePixelCode = pixelCode || sessionPixelCode;
        const { resolve: resolvePixel, ...pixelRuntime } = ShopccV2.createPixelRuntime({ shopId: options.shopId, code: runtimePixelCode, disabled: analyticsDisabled,
            call: query => {
                // 每次解析时取当前会话运营码，覆盖落地页瞬间未写入的情况。
                const current = identity();
                const invite = typeof current.attribution.inviteCode === 'string' && current.attribution.inviteCode.trim()
                    ? current.attribution.inviteCode.trim()
                    : typeof attribution.inviteCode === 'string' ? attribution.inviteCode : undefined;
                // query.platform 仅作服务端排序偏好；返回列表可含多平台，按各自事件名并行打点。限时 2.5 秒，不等待厂商脚本。
                return call('PixelController.active', { query: { ...query, ...(invite ? { inviteCode: invite } : {}) } }, { timeoutMs: 2500 });
            },
            source: () => {
                if (pixelLanding.source && pixelLanding.source !== 'direct')
                    return pixelLanding.source;
                const stored = identity().attribution.source;
                return typeof stored === 'string' && stored.trim() ? stored.trim() : pixelLanding.source;
            },
            currency: () => currency.getDefault(),
            report: error => events.emit('pixel:error', error),
            onResolved: resolved => {
                // 保存已匹配的编码供后续页面继续校验，不依赖厂商脚本是否加载成功。
                if (!resolved)
                    return;
                const current = identity();
                current.attribution = { ...current.attribution, pixelCode: resolved };
                write('analytics-session', JSON.stringify(current));
            } });
        const allowedEvents = new Set(['session_start', 'page_view', 'product_view', 'add_to_cart', 'checkout_start', 'contact_submit', 'address_add', 'shipping_select', 'payment_select', 'payment_attempt', 'cart_update']);
        const tracking = {
            ...domain('EventController'),
            async track(eventType, eventData = {}) {
                if (!allowedEvents.has(eventType))
                    throw new Error('Unsupported browser analytics event');
                if (analyticsDisabled)
                    return;
                const eventId = uuid();
                // 浏览器分析与三端像素共用本入口；具体 fbq/ttq/nbpix 由 pixelRuntime 按平台配置发送。
                void pixelRuntime.track(eventType, { ...eventData, eventId });
                const snapshot = { occurredAt: new Date().toISOString(), domain: window.location.hostname,
                    pageUrl: window.location.pathname + window.location.search, pageTitle: document.title };
                const resolvedPixel = await resolvePixel();
                const send = async () => {
                    const current = identity();
                    const campaign = eventAttribution(current.attribution, resolvedPixel?.pixelCode);
                    const body = (type, eventId) => ({ ...snapshot, eventType: type, eventId,
                        visitorId: current.visitorId, analyticsSessionId: current.sessionId, sessionId: current.sessionId,
                        eventData: JSON.stringify(type === 'session_start' ? {} : eventData), referrer: current.attribution.referrer,
                        attribution: campaign, utmSource: current.attribution.utmSource || current.attribution.source,
                        utmMedium: current.attribution.utmMedium, utmCampaign: current.attribution.utmCampaign,
                        utmContent: current.attribution.utmContent, utmTerm: current.attribution.utmTerm,
                        fbclid: campaign.fbclid, ttclid: campaign.ttclid, gclid: campaign.gclid,
                        newsbreakCid: campaign.newsbreakCid, employeeCode: current.attribution.inviteCode || '' });
                    if (current.startPending) {
                        await call('EventController.track', { body: body('session_start', current.startEventId) });
                        current.startPending = false;
                        write('analytics-session', JSON.stringify(current));
                    }
                    if (eventType !== 'session_start')
                        await call('EventController.track', { body: body(eventType, eventId) });
                };
                if (navigator.locks)
                    await navigator.locks.request(prefix + 'analytics', send);
                else
                    await send();
            },
            getIdentity: identity
        };
        // 闭合到正式 track：上层 product.detail / cart.add 与组件显式调用共用同一套服务端打点 + 像素分流。
        trackBrowserEvent = (eventType, eventData = {}) => tracking.track(eventType, eventData);
        async function enrichOrder(body) {
            // 下单可等待短时路由查询，但无需等待 Meta/TikTok 等第三方脚本。
            const resolvedPixel = await resolvePixel();
            const current = identity();
            const campaign = eventAttribution(current.attribution, resolvedPixel?.pixelCode);
            // pageUrl 取当前发起页完整地址（含 query），与会话首触 landingPage 分开；正式单与线索共用。
            return { analyticsVisitorId: current.visitorId, analyticsSessionId: current.sessionId,
                trafficSource: campaign.source, trafficDomain: window.location.hostname,
                pageUrl: publicUrl(window.location.href),
                inviteCode: current.attribution.inviteCode || undefined,
                attribution: campaign,
                deviceInfo: { deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent) ? 'mobile' : 'desktop', userAgent: navigator.userAgent,
                    network: '', operatingSystem: navigator.platform, browserLanguage: navigator.language,
                    browserResolution: `${window.screen.width}x${window.screen.height}`, browserBrand: '', browserVersion: '',
                    referer: document.referrer, timeZoneOffset: String(new Date().getTimezoneOffset()) }, ...body };
        }
        function readPendingOrders() {
            try {
                const value = JSON.parse(window.sessionStorage.getItem(prefix + 'checkout-pending-orders') || '{}');
                const rows = Object.create(null);
                if (value && typeof value === 'object' && !Array.isArray(value))
                    for (const [key, row] of Object.entries(value)) {
                        if (row && typeof row === 'object' && row.orderNo === key && key && !/[\u0000-\u001f\u007f]/.test(key))
                            rows[key] = { orderNo: key };
                    }
                let legacy;
                try {
                    legacy = JSON.parse(window.sessionStorage.getItem(prefix + 'checkout-pending') || 'null');
                }
                catch {
                    legacy = null;
                }
                if (legacy && typeof legacy.orderNo === 'string' && legacy.orderNo && !/[\u0000-\u001f\u007f]/.test(legacy.orderNo))
                    rows[legacy.orderNo] = { orderNo: legacy.orderNo };
                return rows;
            }
            catch {
                return {};
            }
        }
        function writePendingOrders(rows) {
            try {
                window.sessionStorage.setItem(prefix + 'checkout-pending-orders', JSON.stringify(rows));
                window.sessionStorage.removeItem(prefix + 'checkout-pending');
            }
            catch { /* In-memory submit guards remain active. */ }
        }
        // 页面、客服和提交恢复共用订单匹配规则。只在结果页 read 中触发交易事件。
        async function paymentOrder(orderNo, request) {
            const data = await call('OrderController.paymentResult', { query: { orderNo } }, request);
            if (data?.orderNo !== orderNo || typeof data.status !== 'string' || !data.status.trim())
                throw Error('Invalid payment result');
            return data;
        }
        const checkout = {
            assisted,
            // 展示和最终复核均只从同店购物车选取 SKU，不接受 URL 中的价格、数量。
            async snapshot(request = {}) {
                const selected = new URL(window.location.href).searchParams.get('filter.checkout_skus');
                const snapshot = await cart.snapshot(request);
                if (selected === null)
                    return snapshot;
                const ids = new Set(selected.split(',').filter(id => /^\d{1,19}$/.test(id)).slice(0, 100));
                const items = snapshot.items.filter(item => ids.has(String(item.skuId)));
                return { ...snapshot, items, subtotalCents: items.reduce((sum, item) => sum + item.unitPriceCents * item.quantity, 0) };
            },
            // 召回凭据只在会话内使用。两种视图均先查状态，未就绪时不加载购物车或重建订单。
            async recoveryOrder(orderNo, key, signal) {
                if (!orderNo || !key)
                    throw Error('The recovery link is incomplete.');
                if (preview || temporaryScope || options.adminToken)
                    throw Error('Live order recovery is disabled in the editor preview.');
                const data = await call('OrderRecoveryController.get', { path: { orderNo }, query: { key } }, { signal });
                if (!data || data.orderNo !== orderNo)
                    throw Error('This recovery link is not available.');
                if (data.state === 'READY' && (data.checkout?.bundles?.length || data.items?.some((item) => item.bundleInstanceId)))
                    throw Error('This recovery contains a bundle. Use the existing bundle checkout to preserve its purchase identity.');
                return { ...data, key };
            },
            async resumePayment(orderNo, key, signal) {
                if (preview || temporaryScope || options.adminToken || !orderNo || !key)
                    throw Error('This recovery link is not available.');
                const next = await call('OrderRecoveryController.continuePayment', { path: { orderNo }, query: { key } }, { signal });
                if (signal.aborted || lifetime.signal.aborted)
                    return;
                if (next.state !== 'PAYMENT_PENDING' || !next.checkoutUrl || (next.orderNo && next.orderNo !== orderNo))
                    throw Error(next.message || 'Payment state changed. Check payment status.');
                checkout.setPending(orderNo);
                checkout.redirect({ orderNo, paymentUrl: next.checkoutUrl });
            },
            async recoveryCart(data, snapshot, signal) {
                if (data.state !== 'READY')
                    return snapshot;
                if (snapshot.currency.code !== data.currency)
                    throw Error('The recovered order currency differs from this checkout.');
                if (!Array.isArray(data.items) || !data.items.length || data.items.length > 100)
                    throw Error('Recovered items are unavailable.');
                const skus = await call('ProductController.skuBatch', { body: { skuIds: data.items.map((item) => String(item.skuId)) } }, { signal });
                const items = data.items.map((item) => {
                    const sku = skus.find(row => String(row.id) === String(item.skuId));
                    const quantity = Number(item.quantity), isGift = item.isGift === true;
                    if (!sku || !Number.isSafeInteger(quantity) || quantity < 1 || !Number.isSafeInteger(sku.price) || sku.price < 0)
                        throw Error('Recovered items are unavailable.');
                    return { ...sku, skuId: String(item.skuId), quantity, isGift, basePrice: sku.price,
                        unitPriceCents: isGift ? 0 : currency.convertMinorUnits(sku.price, snapshot.currency), available: true };
                });
                return { ...snapshot, items, subtotalCents: items.reduce((sum, item) => sum + item.unitPriceCents * item.quantity, 0) };
            },
            mountExtensions: ShopccV2.mountExtensions,
            createSession(options) {
                return ShopccV2.createCheckoutSession(sdk, options);
            },
            createAssistedSession(signal, onStatus, previewApi) {
                return ShopccV2.createAssistedSession(sdk, signal, onStatus, previewApi);
            },
            // Pending attempts are indexed by their server-created order number, never a shop-wide flag.
            getPending(orderNo) {
                if (preview || orderNo === '')
                    return null;
                const rows = readPendingOrders();
                return orderNo === undefined ? Object.values(rows).slice(-1)[0] || null : rows[orderNo] || null;
            },
            setPending(orderNo) {
                assertWritable();
                if (!orderNo.trim() || /[\u0000-\u001f\u007f]/.test(orderNo))
                    throw new Error('Invalid order number');
                paymentAttempts.set(orderNo, (paymentAttempts.get(orderNo) ?? 0) + 1);
                const rows = readPendingOrders();
                rows[orderNo] = { orderNo };
                writePendingOrders(rows);
            },
            clearPending(orderNo) {
                if (preview)
                    return;
                const rows = readPendingOrders();
                delete rows[orderNo];
                writePendingOrders(rows);
            },
            async refreshPending(orderNo, request) {
                if (preview || !orderNo)
                    return null;
                const order = await paymentOrder(orderNo, request);
                const state = String(order.status);
                if (order.checkoutRetryable === true || checkout.isTerminal(state))
                    checkout.clearPending(orderNo);
                return order;
            },
            isTerminal(status) { const state = ShopccV2.paymentState(status); return state !== 'pending' && state !== 'incomplete'; },
            paymentTarget(result) {
                if (typeof result.orderNo !== 'string' || !result.orderNo.trim())
                    throw new Error('Order response is incomplete');
                const target = result.paymentUrl || result.redirectUrl;
                if (!target)
                    return { type: 'result', url: '/payment-result/' + encodeURIComponent(result.orderNo) };
                if (typeof target !== 'string')
                    throw new Error('Invalid payment URL');
                const url = new URL(target, window.location.origin);
                if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password)
                    throw new Error('Invalid payment URL');
                if (url.protocol !== 'https:' && url.origin !== window.location.origin)
                    throw new Error('Payment URL must use HTTPS');
                return { type: result.actionType === 'iframe' ? 'iframe' : 'redirect', url: url.href };
            },
            redirect(result) {
                assertWritable();
                const target = checkout.paymentTarget(result);
                if (target.type === 'iframe')
                    throw new Error('Iframe payments require a component payment dialog');
                if (target.type === 'result')
                    navigation.navigate(target.url);
                else {
                    // 外部收银台无固定域名，只在 SDK 校验支付地址通过后放行。
                    events.emit('checkout:continue');
                    window.location.assign(target.url);
                }
            },
            shippingAvailable(method, country) {
                let countries = [];
                try {
                    const parsed = typeof method.countries === 'string' ? JSON.parse(method.countries) : method.countries;
                    if (Array.isArray(parsed))
                        countries = parsed;
                }
                catch { /* Missing rules are unrestricted in the backend. */ }
                return !countries.length || countries.some(entry => entry && [entry.id, entry.value].some(value => typeof value === 'string' && value.toUpperCase() === country.trim().toUpperCase()));
            },
            async quote(body, request) {
                const insuranceFee = body.insuranceFee ?? 0;
                if (!Number.isSafeInteger(insuranceFee) || Number(insuranceFee) < 0)
                    throw new Error('Invalid insurance amount');
                const next = await call('DiscountController.apply', { body }, request);
                if (!next || ['payAmount', 'subtotalAmount', 'originalShippingFee'].some(field => !Number.isSafeInteger(next[field]) || next[field] < 0)
                    || (next.discountAmount != null && (!Number.isSafeInteger(next.discountAmount) || next.discountAmount < 0)) || next.currency !== body.currency)
                    throw new Error('Invalid checkout quote');
                // 另计税只加一次。含税价格已经包含税额，保险费和税费均用整数分。
                const tax = next.taxAmount ?? 0;
                if (!Number.isSafeInteger(tax) || tax < 0 || (next.taxInclusive != null && typeof next.taxInclusive !== 'boolean'))
                    throw new Error('Invalid checkout quote');
                const total = next.subtotalAmount + next.originalShippingFee - (next.discountAmount || 0) + Number(insuranceFee) + (next.taxInclusive === true ? 0 : tax);
                if (!Number.isSafeInteger(total) || next.payAmount !== total)
                    throw new Error('Invalid checkout total');
                if (body.discountCode && next.applied !== true)
                    throw new Error(next.message || 'Discount code is not available');
                return next;
            }
        };
        const resources = new Map();
        function cached(operation, args = {}) {
            const endpoint = ShopccV2.endpoints[operation];
            if (!endpoint || endpoint.method !== 'GET' || endpoint.auth || endpoint.scope !== 'storefront' || operation.startsWith('OrderController.'))
                return Promise.reject(new Error('Only public storefront GET operations can be cached'));
            const key = JSON.stringify([operation, args]);
            if (!resources.has(key))
                resources.set(key, call(operation, args).catch(error => { resources.delete(key); throw error; }));
            return resources.get(key);
        }
        // 延迟取得SDK，避免初始化时访问尚未组装好的领域方法。
        const activityDisplay = ShopccDiscountDisplay.create(() => sdk, window);
        const paymentSubscribers = new Set();
        const deliveredPayments = new Set();
        const paymentStorageKey = prefix + 'payment-result-events';
        let latestPayment;
        let paymentReadSequence = 0;
        // 标签页内只记录已分发的标识，禁用存储时仍对当前文档去重。
        function rememberPayment(key) {
            if (deliveredPayments.has(key))
                return false;
            deliveredPayments.add(key);
            try {
                const session = window.sessionStorage;
                const stored = JSON.parse(session.getItem(paymentStorageKey) || '[]');
                const history = Array.isArray(stored) ? stored.filter((item) => typeof item === 'string') : [];
                if (history.includes(key))
                    return false;
                session.setItem(paymentStorageKey, JSON.stringify([...history.slice(-127), key]));
            }
            catch { /* Session storage is optional. */ }
            return true;
        }
        function subscribePayment(action, handler, { consumerId, signal } = {}) {
            if (preview || signal?.aborted || lifetime.signal.aborted)
                return () => undefined;
            const seen = new Set();
            const deliver = (entry) => {
                if (entry.action !== action || entry.signal?.aborted || !paymentSubscribers.has(deliver) || seen.has(entry.key))
                    return;
                seen.add(entry.key);
                if (consumerId && !rememberPayment(JSON.stringify(['subscriber', consumerId, entry.key])))
                    return;
                void Promise.resolve().then(() => {
                    if (paymentSubscribers.has(deliver) && !entry.signal?.aborted)
                        return handler(entry.result);
                }).catch(error => events.emit('plugin:error', error));
            };
            const off = () => {
                paymentSubscribers.delete(deliver);
                signal?.removeEventListener('abort', off);
                lifetime.signal.removeEventListener('abort', off);
            };
            paymentSubscribers.add(deliver);
            signal?.addEventListener('abort', off, { once: true });
            lifetime.signal.addEventListener('abort', off, { once: true });
            if (latestPayment)
                deliver(latestPayment);
            return off;
        }
        const paymentResult = {
            state: ShopccV2.paymentState,
            // 客服在没有正文的历史页面也可以只读核实，不抢占主视图的序号，不返回联系方式。
            async inspect(request = {}) {
                if (preview)
                    throw new Error('Use sample results in payment result previews');
                const orderNo = navigation.segment('/payment-result');
                const data = await paymentOrder(orderNo, request);
                const status = String(data.status);
                return Object.freeze({ orderNo, status, state: ShopccV2.paymentState(status) });
            },
            watch(options) {
                if (preview)
                    throw new Error('Use sample results in payment result previews');
                return ShopccV2.watchPayment(paymentResult.read, lifetime.signal, options);
            },
            onPaymentSuccess(handler, options) { return subscribePayment('payment.succeeded', handler, options); },
            onPaymentFailure(handler, options) { return subscribePayment('payment.failed', handler, options); },
            // 结果页通过本方法查单并先渲染，组件无法用自己拼出的结果发布付款事件。
            async read(render, request = {}) {
                if (preview)
                    throw new Error('Use sample results in payment result previews');
                const orderNo = navigation.segment('/payment-result');
                const revision = ++paymentReadSequence;
                const data = await paymentOrder(orderNo, request);
                if (lifetime.signal.aborted || request.signal?.aborted || revision !== paymentReadSequence)
                    return undefined;
                const notice = Object.freeze({ orderNo, status: String(data.status),
                    currency: typeof data.currency === 'string' ? data.currency : undefined,
                    payAmount: typeof data.payAmount === 'number' && Number.isSafeInteger(data.payAmount) ? data.payAmount : undefined,
                    checkoutRetryable: typeof data.checkoutRetryable === 'boolean' ? data.checkoutRetryable : undefined });
                const result = Object.freeze({ ...notice, msg: typeof data.msg === 'string' ? data.msg : undefined });
                // 仅在同一次渲染调用内允许旧票据组件补读详情。插件通知仍只带原来的最小字段。
                if (checkout.isTerminal(result.status) || result.checkoutRetryable === true)
                    checkout.clearPending(orderNo);
                renderingOrder = data;
                try {
                    render(result);
                }
                finally {
                    renderingOrder = undefined;
                }
                if (request.signal?.aborted || lifetime.signal.aborted || revision !== paymentReadSequence)
                    return result;
                const action = ShopccV2.paymentState(result.status) === 'success' ? 'payment.succeeded'
                    : result.status === 'payment_failed' ? 'payment.failed' : undefined;
                if (!action) {
                    latestPayment = undefined;
                    return result;
                }
                const attempt = action === 'payment.failed' && typeof data.paymentAttemptId === 'string' ? data.paymentAttemptId : '';
                const entry = { action, result: notice, key: JSON.stringify([action, orderNo, attempt]), signal: request.signal };
                latestPayment = entry;
                for (const deliver of paymentSubscribers)
                    deliver(entry);
                // 首次查单可先于插件启动完成，等待注册后仅分发仍有效的结果。
                if (!checkout.assisted.enabled())
                    void sdk.plugins.start().then(() => {
                        if (!lifetime.signal.aborted && !request.signal?.aborted && latestPayment === entry
                            && rememberPayment(JSON.stringify(['action', entry.key])))
                            return sdk.plugins.doAction(action, notice);
                    }).catch(error => { if (!lifetime.signal.aborted)
                        events.emit('plugin:error', error); });
                return result;
            }
        };
        const sdk = {
            plugins: undefined,
            controllers: ShopccV2.createApiControllers(call),
            api: { call, cached, describe: (operation) => ShopccV2.endpoints[operation] ? { ...ShopccV2.endpoints[operation], query: [...ShopccV2.endpoints[operation].query], bodyKeys: [...ShopccV2.endpoints[operation].bodyKeys], parameters: ShopccV2.endpoints[operation].parameters.map(parameter => ({ ...parameter })) } : undefined,
                list: () => Object.keys(ShopccV2.endpoints) },
            country, product, wishlist, auth, cart, cartApi, currency, navigation, paymentResult, preferences, checkout: { ...checkout, ...activityDisplay.checkout }, events,
            // runtime.preview 是旧冻结组件的只读兼容开关；不改变 PageData.preview 的草稿身份或票据授权。
            runtime: { signal: lifetime.signal, accountPreview, newsletterPreview: accountPreview, preview, readOnly: preview, shopId: options.shopId, temporaryScope },
            // 店铺品牌读取复用宿主绑定的商城作用域，组件无需传商店 ID。
            shop: {
                async info(request) {
                    const info = await call('ShopController.info', {}, request);
                    return { name: info.name, favicon: info.favicon ? { url: info.favicon.url } : null };
                },
            },
            collection: { ...domain('CollectionController'),
                detail: (query = {}, request) => call('CollectionController.detail', { query }, request)
            }, tag: domain('ProductTagController'), review: { ...domain('ProductReviewController'),
                // V2 购买资格和半星评分独立读取，历史评价接口继续供已有组件使用。
                v2: Object.assign(domain('ReviewV2Controller'), {
                    // 只发送订单评价返回的字符串编号，身份由当前店铺登录会话确定。
                    remove: ({ reviewId }, request) => call('ReviewV2Controller.remove', { body: { reviewId } }, request)
                }),
                mountOrder: (context, order) => ShopccV2.mountOrderReviews(context, order),
                uploadPhoto: (file, orderId, request) => {
                    const body = new FormData();
                    body.set('file', file);
                    body.set('orderId', orderId);
                    return call('ReviewV2Controller.photos', { body }, request);
                }
            },
            customer: domain('CustomerController'), order: { ...domain('OrderController'),
                createLead: async (body, request) => {
                    const enriched = await enrichOrder(body);
                    delete enriched.deviceInfo;
                    return call('OrderController.createLead', { body: enriched }, request);
                },
                createV2: async (body, request) => {
                    const result = await call('OrderController.createV2', { body: await enrichOrder(body) }, request);
                    sdk.plugins.doAction('order.created', result);
                    return result;
                } },
            article: domain('ArticleController'), blog: domain('BlogController'), shipping: domain('ShippingController'),
            payment: domain('PaymentController'), discount: {
                ...domain('DiscountController'),
                ...activityDisplay.discount,
                apply: domain('DiscountController').apply,
                // 便捷方法接收业务字段；统一处理取消、租户范围及响应解包。
                activity: (body, request) => call('DiscountController.activity', { body }, request),
                productActivities: (body, request) => call('DiscountController.productActivities', { body }, request),
                checkoutActivities: (body, request) => call('DiscountController.checkoutActivities', { body }, request)
            }, recovery: domain('OrderRecoveryController'),
            newsletter: domain('NewsletterController'), guestMessage: domain('GuestMessageController'),
            tracking, pixel: { ...domain('PixelController'), ...pixelRuntime }, plugin: { ...domain('PluginController'), enabled: (request) => call('PluginController.getEnabled', {}, request) },
            navigationData: domain('MenuNavigationController'), insurance: domain('InsuranceProxyController'),
            admin: options.adminToken ? { domain: domain('DomainController'), media: domain('MediaController') } : undefined,
            dispose() {
                sdk.plugins.dispose();
                resources.clear();
                lifetime.abort();
                pixelRuntime.dispose();
                window.removeEventListener('storage', storageHandler);
                for (const dispose of currencyBindings)
                    dispose();
                temporaryLinksObserver?.disconnect();
                if (temporaryScope) {
                    for (const type of ['click', 'auxclick', 'contextmenu'])
                        document.removeEventListener(type, temporaryLinkEvent, true);
                    document.removeEventListener('submit', temporaryFormEvent, true);
                }
            }
        };
        sdk.plugins = ShopccV2.createPluginHost(sdk, { logicalPath: options.logicalPath, nonce: document.querySelector('script[nonce]')?.nonce });
        function storageHandler(event) {
            if (event.key?.startsWith(prefix + 'cart'))
                events.emit('cart:changed');
            if (event.key === prefix + 'token') {
                token = read('token');
                events.emit('auth:changed');
            }
            if (preferenceStorage && event.storageArea === preferenceStorage && event.key?.startsWith(preferencePrefix)) {
                const key = event.key.slice(preferencePrefix.length);
                if (preferenceKeyPattern.test(key) && !preferenceFallback.has(key))
                    events.emit(event.key, preferences.get(key));
            }
        }
        if (!temporaryScope || !preview)
            window.addEventListener('storage', storageHandler);
        return sdk;
    }
    ShopccV2.createSdk = createSdk;
    const registry = new Map();
    function register(key, initialize) { registry.set(key, initialize); }
    ShopccV2.register = register;
    function startPage(page, initializers) {
        if (page.schemaVersion !== 1 || !Array.isArray(page.instances))
            throw new Error('Unsupported page protocol');
        if (initializers)
            for (const [key, initialize] of Object.entries(initializers))
                register(key, initialize);
        const sdk = createSdk({ shopId: page.shop.id, logicalPath: page.logicalPath, decorationId: page.decorationId, productConfigSnapshot: page.productConfigSnapshot, skipAnalytics: page.skipAnalytics, preview: page.preview, inviteParameter: page.inviteParameter, temporaryScope: page.temporaryScope, previewOrder: page.previewOrder, previewCart: page.previewCart });
        if ((page.status ?? 200) === 200 && !sdk.checkout.assisted.enabled())
            void sdk.plugins.start().then(() => sdk.plugins.doAction('page.loaded', window.location.pathname)).catch(error => sdk.events.emit('plugins:error', error));
        if (!page.skipAnalytics)
            void sdk.tracking.track('page_view').catch(() => undefined);
        const states = new Map();
        let observer;
        let disposed = false;
        // 经典结账先加载配送、支付与保费，再启动页头、页脚等图片密集区。超时仍释放页面其余部分。
        const checkoutIds = new Set();
        if (!page.preview && /^\/(?:page-v2\/)?checkout\/?$/.test(page.logicalPath || window.location.pathname)) {
            for (const root of document.querySelectorAll('[data-instance-id][data-component-key]')) {
                if (['classic-checkout-one', 'classic-checkout'].includes(root.dataset.componentKey))
                    checkoutIds.add(root.dataset.instanceId);
            }
        }
        let release;
        const ready = checkoutIds.size ? new Promise(resolve => {
            const timer = setTimeout(() => release?.(), 5000);
            release = () => {
                clearTimeout(timer);
                release = undefined;
                resolve();
                if (!disposed)
                    sdk.events.emit('checkout:initial-ready');
            };
        }) : undefined;
        async function initialize(instance) {
            if (states.has(instance.instanceId) || disposed)
                return;
            const root = Array.from(document.querySelectorAll('[data-instance-id]'))
                .find(element => element.dataset.instanceId === instance.instanceId);
            if (!root)
                return;
            const state = { root, abort: new AbortController(), cleanups: [] };
            delete root.dataset.componentError;
            states.set(instance.instanceId, state);
            try {
                const fn = registry.get(instance.functionKey);
                if (!fn)
                    throw new Error('Component initialization unavailable');
                // 每个组件共享同一页面SDK和事件总线，工具工厂也直接绑定此上下文。
                const context = { root, instanceId: instance.instanceId, params: Object.freeze({ ...instance.params }), sdk,
                    sdkVersion: '2.26.0', componentTools: () => ShopccV2.componentTools(context),
                    signal: state.abort.signal, onCleanup: fn => state.cleanups.push(fn) };
                await fn(context);
            }
            catch (error) {
                if (!state.abort.signal.aborted) {
                    root.dataset.componentError = 'true';
                    const message = document.createElement('p');
                    message.setAttribute('role', 'alert');
                    message.textContent = 'This section is temporarily unavailable.';
                    root.append(message);
                    const retry = document.createElement('button');
                    retry.type = 'button';
                    retry.textContent = 'Retry';
                    root.append(retry);
                    retry.addEventListener('click', () => {
                        state.abort.abort();
                        for (const cleanup of state.cleanups) {
                            try {
                                cleanup();
                            }
                            catch { /* Continue cleanup. */ }
                        }
                        states.delete(instance.instanceId);
                        void initialize(instance);
                    }, { once: true });
                }
            }
        }
        async function schedule(instance) {
            if (ready && !checkoutIds.has(instance.instanceId))
                await ready;
            try {
                await initialize(instance);
            }
            finally {
                if (checkoutIds.has(instance.instanceId))
                    release?.();
            }
        }
        for (const instance of page.instances) {
            if (instance.load === 'visible' && typeof IntersectionObserver !== 'undefined') {
                observer ?? (observer = new IntersectionObserver(entries => {
                    for (const entry of entries)
                        if (entry.isIntersecting) {
                            observer.unobserve(entry.target);
                            const instance = page.instances.find(item => item.instanceId === entry.target.dataset.instanceId);
                            if (instance)
                                void schedule(instance);
                        }
                }, { rootMargin: '200px' }));
                const root = Array.from(document.querySelectorAll('[data-instance-id]')).find(element => element.dataset.instanceId === instance.instanceId);
                if (root)
                    observer.observe(root);
            }
            else
                void schedule(instance);
        }
        function dispose() {
            if (disposed)
                return;
            disposed = true;
            release?.();
            observer?.disconnect();
            for (const state of states.values()) {
                state.abort.abort();
                for (const cleanup of state.cleanups) {
                    try {
                        cleanup();
                    }
                    catch { /* Continue cleanup. */ }
                }
            }
            states.clear();
            sdk.dispose();
            window.removeEventListener('pagehide', onPageHide);
        }
        function onPageHide(event) {
            // Reload restored pages rather than keeping aborted component subscriptions.
            dispose();
            if (event.persisted)
                window.addEventListener('pageshow', restore, { once: true });
        }
        function restore(event) { if (event.persisted)
            window.location.reload(); }
        window.addEventListener('pagehide', onPageHide);
        return { sdk, dispose };
    }
    ShopccV2.startPage = startPage;
})(ShopccV2 || (ShopccV2 = {}));
window.ShopCC = ShopccV2;
var ShopccV2;
(function (ShopccV2) {
    let toolSequence = 0;
    const editorialKeys = new Set(['article-content', 'classic-article-content', 'classic-blog-content']);
    const editorialTags = new Set(['DIV', 'SECTION', 'ARTICLE', 'HEADER', 'FOOTER', 'FIGURE', 'FIGCAPTION', 'MAIN',
        'SPAN', 'H1', 'H5', 'H6', 'HR', 'PRE', 'CODE', 'U', 'S', 'SMALL', 'SUB', 'SUP', 'THEAD', 'TFOOT', 'CAPTION']);
    // 正文可使用品牌变量、局部定位和 SVG 线稿，继续拦截外部资源和固定定位。
    const editorialProperty = /^(?:--[a-zA-Z_][\w-]*|color|opacity|display|box-sizing|width|height|min-width|min-height|max-width|max-height|aspect-ratio|(?:margin|padding|border|background|font|text|grid|flex|align|justify|place|column|list-style|overflow|object|stroke|animation|transition|filter)(?:-[a-z-]+)?|line-height|letter-spacing|word-spacing|word-break|white-space|(?:row-|column-)?gap|vertical-align|box-shadow|position|inset|top|right|bottom|left|z-index|content|transform|transform-style|perspective|isolation|pointer-events|will-change|backdrop-filter|fill)$/;
    const editorialFunction = /^(?:var|calc|min|max|clamp|repeat|minmax|fit-content|rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color|color-mix|(?:repeating-)?(?:linear|radial|conic)-gradient|translate[xyz]?|scale[xyz]?|rotate[xyz]?|cubic-bezier|steps)$/i;
    function editorialDeclarations(source, output) {
        // CSSOM 枚举 var() 简写时只列空的长属性，显式读取简写以保留其声明。
        const properties = new Set([...Array.from(source), 'background', 'border', 'border-top', 'border-right', 'border-bottom', 'border-left', 'margin', 'padding', 'font', 'grid', 'gap']);
        for (const property of properties) {
            const value = source.getPropertyValue(property);
            if (!value)
                continue;
            // 自定义属性也过函数校验，防止把外链资源藏在 var() 引用里。
            if (editorialProperty.test(property) && !value.includes('\\')
                && (property !== 'position' || /^(?:static|relative|absolute|sticky)$/.test(value))
                && (property !== 'content' || /^(?:none|normal|""|'')$/.test(value))
                && Array.from(value.matchAll(/([a-z-]+)\s*\(/gi)).every(match => editorialFunction.test(match[1]))) {
                output.setProperty(property, value, source.getPropertyPriority(property));
            }
        }
    }
    function mountEditorialStyles(parsed, parent, scopeId, cleanup) {
        // 历史浏览器仍保留正文及行内样式，定位裁切也适用于没有样式表的正文。
        const supportsScope = typeof CSSStyleSheet !== 'undefined' && typeof CSSStyleSheet.prototype.replaceSync === 'function' && 'CSSScopeRule' in window;
        const sources = supportsScope ? Array.from(parsed.querySelectorAll('style')).slice(0, 16) : [];
        const scope = `[data-shopcc-editorial="${scopeId}"]`;
        const scratch = document.createElement('span').style;
        function safeRules(rules) {
            return Array.from(rules).map(rule => {
                if (rule instanceof CSSMediaRule)
                    return `@media ${rule.conditionText}{${safeRules(rule.cssRules)}}`;
                if (typeof CSSKeyframesRule !== 'undefined' && rule instanceof CSSKeyframesRule)
                    return rule.cssText;
                if (!(rule instanceof CSSStyleRule))
                    return '';
                scratch.cssText = '';
                editorialDeclarations(rule.style, scratch);
                if (!scratch.length)
                    return '';
                const selector = rule.selectorText;
                if (/^(?:html|body|:root)(?:, (?:html|body|:root))*$/.test(selector))
                    return `:scope{${scratch.cssText}}`;
                // 原生 @scope 限制命中范围，同时允许 ::before / ::after。
                return `${selector}{${scratch.cssText}}`;
            }).join('');
        }
        const rules = sources.map(source => {
            const sheet = new CSSStyleSheet();
            sheet.replaceSync((source.textContent || '').slice(0, 100000));
            return safeRules(sheet.cssRules);
        }).join('');
        parent.dataset.shopccEditorial = scopeId;
        // 用独立内层承接正文规则，外层负责裁切绝对定位和限制堆叠。
        const body = document.createElement('div');
        body.dataset.shopccEditorialBody = '';
        body.append(...Array.from(parent.childNodes));
        parent.append(body);
        const style = document.createElement('style');
        const nonce = document.querySelector('script[nonce]')?.nonce;
        if (nonce)
            style.nonce = nonce;
        style.textContent = `${scope}{position:relative;isolation:isolate;overflow:hidden;overflow:clip}`
            + (rules ? `@scope (${scope} > [data-shopcc-editorial-body]){${rules}}` : '');
        parent.prepend(style);
        cleanup(() => style.remove());
    }
    function componentTools(context) {
        const { root, sdk, signal, params } = context;
        const box = document.createElement('div');
        box.className = 'cc-wrap';
        root.replaceChildren(box);
        let notice;
        const idPrefix = `cc-${++toolSequence}-`;
        const id = (name) => idPrefix + name;
        function links(value) {
            if (!Array.isArray(value))
                return [];
            return value.flatMap(item => {
                if (!item || typeof item.label !== 'string' || !item.label.trim() || typeof item.path !== 'string' || !item.path.trim())
                    return [];
                try {
                    return [{ label: item.label.trim(), path: sdk.navigation.buildLink(item.path.trim(), undefined, { preserveQuery: false }) }];
                }
                catch {
                    return [];
                }
            });
        }
        function el(tag, text = '', parent = box, attributes = {}) {
            const node = document.createElement(tag);
            node.textContent = text;
            for (const [key, value] of Object.entries(attributes))
                node.setAttribute(key, value);
            parent.append(node);
            return node;
        }
        function link(label, path, parent = box) {
            const anchor = el('a', label, parent);
            sdk.navigation.bindLink(anchor, path, undefined, undefined, signal);
            return anchor;
        }
        function message(text) {
            if (signal.aborted)
                return;
            if (!notice?.isConnected)
                notice = el('p', '', box, { role: 'status', 'aria-live': 'polite' });
            notice.textContent = text;
        }
        function button(label, parent = box, action) {
            const node = el('button', label, parent, { type: 'button' });
            if (action)
                node.addEventListener('click', () => { void Promise.resolve().then(action).catch(error => message(error.message)); }, { signal });
            return node;
        }
        function field(form, name, label, value = '', type = 'text', required = false) {
            const holder = el('label', label, form);
            holder.className = 'cc-field';
            return el('input', '', holder, { name, type, value, ...(required ? { required: '' } : {}) });
        }
        function select(form, name, label, choices, value = '') {
            const holder = el('label', label, form);
            holder.className = 'cc-field';
            const node = el('select', '', holder, { name });
            for (const [id, text] of choices)
                el('option', text, node, { value: id });
            if (choices.some(([id]) => id === value))
                node.value = value;
            else if (node.options.length)
                node.selectedIndex = 0;
            return node;
        }
        function safeUrl(value, external = false) {
            const url = new URL(value, location.origin);
            if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || (!external && url.origin !== location.origin))
                throw new Error('Invalid URL');
            return url.href;
        }
        function image(src, alt, parent = box) {
            if (!src)
                return;
            try {
                const node = el('img', '', parent, { src: safeUrl(src, true), alt, loading: 'lazy' });
                node.addEventListener('error', () => node.remove(), { once: true, signal });
                return node;
            }
            catch {
                return;
            }
        }
        const api = (operation, args = {}) => sdk.api.call(operation, args, { signal });
        const cached = (operation, args = {}) => sdk.api.cached(operation, args);
        const currency = () => sdk.currency.getDefault();
        const cents = (base, selected) => sdk.currency.convertMinorUnits(base, selected);
        const money = (amount, selected) => sdk.currency.formatMoney(amount, selected);
        const integer = (value, fallback, min, max) => {
            const parsed = Number(value);
            return Number.isSafeInteger(parsed) && parsed >= min && parsed <= max ? parsed : fallback;
        };
        async function load(work, target = box) {
            let busy = false;
            async function run() {
                if (signal.aborted || busy)
                    return;
                busy = true;
                target.replaceChildren();
                target.setAttribute('aria-busy', 'true');
                const status = el('p', 'Loading…', target, { role: 'status' });
                try {
                    await work();
                    if (!signal.aborted)
                        status.remove();
                }
                catch (error) {
                    if (signal.aborted)
                        return;
                    target.replaceChildren();
                    const missing = { '商品不存在': 'Product not found.', '专辑不存在': 'Collection not found.', '文章不存在': 'Article not found.' };
                    const message = error.message;
                    // 兼容旧接口中文提示和当前英文提示，缺失内容仍提供继续浏览入口。
                    const missingText = Object.values(missing).includes(message) ? message : missing[message];
                    const notFound = error.status === 404 || Boolean(missingText);
                    el('p', missingText || (notFound ? 'Content not found.' : message || 'Content is temporarily unavailable.'), target, { role: 'status' });
                    if (notFound)
                        link('Continue browsing', '/collections/all', target);
                    else
                        button('Retry', target, run);
                }
                finally {
                    busy = false;
                    if (!signal.aborted)
                        target.removeAttribute('aria-busy');
                }
            }
            await run();
        }
        const snapshot = () => sdk.cart.snapshot({ signal });
        const segment = (prefix, id = false) => sdk.navigation.segment(prefix, id);
        const loginPath = () => sdk.navigation.loginPath();
        let accountRevision = 0;
        const accountVersion = () => accountRevision;
        function watchAccount() {
            const clear = () => {
                if (signal.aborted)
                    return;
                accountRevision++;
                box.replaceChildren();
                if (sdk.auth.isLoggedIn()) {
                    el('p', 'Your account changed. Reload to view your orders.');
                    link('My orders', '/account');
                }
                else {
                    el('p', 'Please sign in to view your orders.');
                    link('Sign in', loginPath());
                }
            };
            context.onCleanup(sdk.events.on('auth:changed', clear));
            context.onCleanup(sdk.events.on('auth:expired', clear));
        }
        async function account() {
            if (!sdk.auth.isLoggedIn()) {
                sdk.navigation.navigate(loginPath());
                return false;
            }
            const revision = accountRevision;
            try {
                await api('AuthController.me');
                return !signal.aborted && sdk.auth.isLoggedIn() && revision === accountRevision;
            }
            catch (error) {
                if (error.code === 401 || error.status === 401) {
                    sdk.navigation.navigate(loginPath());
                    return false;
                }
                throw error;
            }
        }
        // options.editorial：自定义文章/博客详情可显式开启正文排版白名单，不必改 componentKey。
        function richText(html, parent = box, options) {
            const parsed = new DOMParser().parseFromString(html, 'text/html');
            const editorial = options?.editorial === true || editorialKeys.has(root.dataset.componentKey || '');
            const inlineSheet = editorial && typeof CSSStyleSheet !== 'undefined' && typeof CSSStyleSheet.prototype.replaceSync === 'function'
                ? new CSSStyleSheet() : undefined;
            const tags = new Set(['P', 'BR', 'STRONG', 'EM', 'B', 'I', 'UL', 'OL', 'LI', 'H2', 'H3', 'H4', 'BLOCKQUOTE', 'A', 'IMG', 'TABLE', 'TBODY', 'TR', 'TD', 'TH']);
            function copyIcon(source) {
                // 只重建 SVG 线稿，不复制链接、事件属性或可嵌入 HTML 的元素。
                const ns = 'http://www.w3.org/2000/svg';
                const svg = document.createElementNS(ns, 'svg');
                const viewBox = source.getAttribute('viewBox');
                if (viewBox && /^[\d.\s,-]+$/.test(viewBox))
                    svg.setAttribute('viewBox', viewBox);
                const svgFill = source.getAttribute('fill');
                if (svgFill && /^(?:none|currentColor|#[0-9a-fA-F]{3,8}|rgba?\([0-9., %]+\))$/.test(svgFill))
                    svg.setAttribute('fill', svgFill);
                svg.setAttribute('aria-hidden', 'true');
                for (const item of Array.from(source.children)) {
                    const shape = item.getAttribute('d');
                    if (item.localName !== 'path' || !shape || !/^[MmLlHhVvCcSsQqTtAaZz\d.eE\s,+-]+$/.test(shape))
                        continue;
                    const path = document.createElementNS(ns, 'path');
                    path.setAttribute('d', shape);
                    for (const name of ['stroke', 'fill', 'stroke-width', 'stroke-linecap', 'stroke-linejoin']) {
                        const value = item.getAttribute(name);
                        if (!value)
                            continue;
                        if ((name === 'stroke' || name === 'fill') && !/^(?:none|currentColor|#[0-9a-fA-F]{3,8}|rgba?\([0-9., %]+\))$/.test(value))
                            continue;
                        if (name === 'stroke-width' && !/^[0-9]{1,4}(\.[0-9]{1,3})?(px|%|em|rem|pt)?$/.test(value))
                            continue;
                        if ((name === 'stroke-linecap' || name === 'stroke-linejoin') && !/^(butt|round|square|miter|bevel)$/i.test(value))
                            continue;
                        path.setAttribute(name, value);
                    }
                    svg.append(path);
                }
                return svg;
            }
            function copy(source, target) {
                if (source.nodeType === Node.TEXT_NODE) {
                    target.append(document.createTextNode(source.textContent || ''));
                    return;
                }
                if (editorial && source instanceof Element && source.localName === 'svg') {
                    target.append(copyIcon(source));
                    return;
                }
                if (!(source instanceof HTMLElement) || ['SCRIPT', 'STYLE', 'IFRAME', 'FORM', 'OBJECT', 'SVG'].includes(source.tagName))
                    return;
                const node = document.createElement(tags.has(source.tagName) || editorial && editorialTags.has(source.tagName) ? source.tagName.toLowerCase() : 'span');
                try {
                    if (node instanceof HTMLAnchorElement) {
                        const href = safeUrl(new URL(source.getAttribute('href') || '/', location.href).href, true);
                        if (new URL(href).origin === location.origin)
                            sdk.navigation.bindLink(node, href, undefined, undefined, signal);
                        else
                            node.href = href;
                        node.rel = 'noopener noreferrer';
                    }
                    if (node instanceof HTMLImageElement) {
                        node.src = safeUrl(source.getAttribute('src') || '', true);
                        node.alt = source.getAttribute('alt') || '';
                        node.loading = 'lazy';
                    }
                    if (editorial) {
                        node.className = source.className;
                        const elementId = source.getAttribute('id');
                        // 保留安全 id，正文内嵌 CSS（如 #sv-about）才能命中。
                        if (elementId && /^[A-Za-z][\w:-]{0,120}$/.test(elementId))
                            node.id = elementId;
                        const inline = source.getAttribute('style');
                        if (inline && inlineSheet) {
                            // 严格 CSP 会清空解析文档的行内声明，先在未挂载的样式表中解析属性，再逐项应用。
                            inlineSheet.replaceSync(`*{${inline.slice(0, 16000)}}`);
                            const rule = inlineSheet.cssRules[0];
                            if (rule instanceof CSSStyleRule)
                                editorialDeclarations(rule.style, node.style);
                        }
                        else if (inline)
                            editorialDeclarations(source.style, node.style);
                    }
                }
                catch {
                    return;
                }
                target.append(node);
                source.childNodes.forEach(child => copy(child, node));
            }
            parsed.body.childNodes.forEach(node => copy(node, parent));
            if (editorial)
                mountEditorialStyles(parsed, parent, id('editorial'), context.onCleanup);
        }
        function pager(page, total, size, parent, onPage) {
            const nav = el('nav', '', parent, { 'aria-label': 'Pagination' });
            nav.className = 'cc-toolbar';
            if (page > 1)
                button('Previous', nav, () => onPage(page - 1));
            el('span', `Page ${page} of ${Math.max(1, Math.ceil(total / size))}`, nav);
            if (page * size < total)
                button('Next', nav, () => onPage(page + 1));
        }
        function productCards(records, selected, parent = box) {
            const grid = el('div', '', parent);
            grid.className = 'cc-grid';
            for (const product of records) {
                if (!product.routeName)
                    continue;
                const card = el('article', '', grid), href = '/products/' + encodeURIComponent(product.routeName);
                image(product.images?.[0], product.name || '', link('', href, card));
                link(product.name || 'Product', href, card);
                const price = Number(product.minPrice);
                el('p', product.minPrice != null && Number.isSafeInteger(price) && price >= 0 ? money(cents(price, selected), selected) : 'Price unavailable', card);
            }
        }
        async function listing(mode) {
            const query = sdk.navigation.query();
            let page = integer(query.get('page'), 1, 1, 1000000);
            const size = integer(params.pageSize, 12, 1, 100);
            const sorts = { 'price-ascending': 'price_asc', 'price-descending': 'price_desc', 'created-descending': 'newest', 'best-selling': 'sales_desc' };
            let collectionId;
            if (mode === 'collection') {
                const data = await cached('CollectionController.detail', { query: { routeName: segment('/collections'), page: 1, size: 12 } });
                if (!data || !/^\d{1,19}$/.test(String(data.id)))
                    throw new Error('Invalid collection response');
                collectionId = String(data.id);
            }
            if (signal.aborted)
                return;
            el(mode === 'collection' ? 'h2' : 'h1', String(params.title || (mode === 'search' ? 'Search' : mode === 'collection' ? 'Products' : 'All products')));
            const form = el('form');
            form.className = 'cc-toolbar';
            const search = field(form, 'q', 'Search products', query.get('q') || '', 'search');
            const sort = select(form, 'sort_by', 'Sort', [['', 'Featured'], ['created-descending', 'Newest'], ['price-ascending', 'Price: low to high'], ['price-descending', 'Price: high to low'], ['best-selling', 'Best selling']], query.get('sort_by') || '');
            if (!sort.value)
                query.delete('sort_by');
            if (params.showSort === false)
                sort.parentElement.hidden = true;
            const filters = params.showFilters !== false && mode !== 'search';
            const tag = select(form, 'tagId', 'Tag', [['', 'All tags']], query.get('filter.p.tag_id') || '');
            tag.parentElement.hidden = !filters;
            const min = field(form, 'min', 'Minimum price', query.get('filter.v.price.gte') || '', 'number');
            min.min = '0';
            min.step = '0.01';
            min.parentElement.hidden = !filters;
            const max = field(form, 'max', 'Maximum price', query.get('filter.v.price.lte') || '', 'number');
            max.min = '0';
            max.step = '0.01';
            max.parentElement.hidden = !filters;
            if (!filters) {
                tag.value = '';
                min.value = '';
                max.value = '';
            }
            const submit = button('Apply', form);
            submit.type = 'submit';
            const results = el('div');
            let sequence = 0, tagsLoaded = false;
            async function load(nextPage) {
                const version = ++sequence;
                page = nextPage;
                results.setAttribute('aria-busy', 'true');
                if (mode === 'search' && !search.value.trim()) {
                    results.replaceChildren();
                    el('p', 'Enter a product name to search.', results);
                    results.removeAttribute('aria-busy');
                    return;
                }
                try {
                    const selected = await currency(), rate = Number(selected.conversionRate ?? 1);
                    if (signal.aborted || version !== sequence)
                        return;
                    if (!Number.isFinite(rate) || rate <= 0)
                        throw new Error('Invalid currency conversion');
                    const price = (value) => {
                        if (value === '')
                            return undefined;
                        const result = Math.round(Number(value) * 100 / rate);
                        if (!Number.isSafeInteger(result) || result < 0 || result > 2147483647)
                            throw new Error('Invalid price range');
                        return result;
                    };
                    if ((min.value && Number(min.value) < 0) || (max.value && Number(max.value) < 0) || (min.value && max.value && Number(min.value) > Number(max.value)))
                        throw new Error('Invalid price range');
                    const data = await api('ProductController.listPage', { body: { page, size, keyword: search.value.trim() || undefined, collectionId,
                            sortBy: params.showSort === false ? undefined : sorts[sort.value], tagId: tag.value || (filters && !tagsLoaded ? query.get('filter.p.tag_id') || undefined : undefined), minPrice: price(min.value), maxPrice: price(max.value) } });
                    if (signal.aborted || version !== sequence)
                        return;
                    if (!data || !Array.isArray(data.records) || !Number.isSafeInteger(data.total) || data.total < 0)
                        throw new Error('Invalid product list response');
                    const lastPage = Math.max(1, Math.ceil(data.total / size));
                    if (page > lastPage) {
                        query.set('page', String(lastPage));
                        sdk.navigation.replaceQuery(query);
                        await load(lastPage);
                        return;
                    }
                    if (!tagsLoaded) {
                        const requested = filters ? query.get('filter.p.tag_id') || '' : '';
                        for (const item of Array.isArray(data.availableTags) ? data.availableTags : [])
                            el('option', item.name, tag, { value: String(item.id) });
                        tag.value = requested;
                        tagsLoaded = true;
                        if (requested && !tag.value) {
                            query.delete('filter.p.tag_id');
                            sdk.navigation.replaceQuery(query);
                            await load(1);
                            return;
                        }
                    }
                    results.replaceChildren();
                    if (!data.records.length)
                        el('p', 'No products found.', results);
                    else
                        productCards(data.records, selected, results);
                    pager(page, data.total, size, results, async (next) => { query.set('page', String(next)); sdk.navigation.replaceQuery(query); await load(next); });
                }
                catch (error) {
                    if (!signal.aborted && version === sequence) {
                        results.replaceChildren();
                        el('p', error.message, results);
                        button('Retry', results, () => load(page));
                    }
                }
                finally {
                    if (version === sequence)
                        results.removeAttribute('aria-busy');
                }
            }
            form.addEventListener('submit', event => {
                event.preventDefault();
                query.set('page', '1');
                for (const [key, value] of [['q', search.value.trim()], ['sort_by', sort.value], ['filter.p.tag_id', tag.value], ['filter.v.price.gte', min.value], ['filter.v.price.lte', max.value]]) {
                    if (value)
                        query.set(key, value);
                    else
                        query.delete(key);
                }
                sdk.navigation.replaceQuery(query);
                void load(1);
            }, { signal });
            await load(page);
        }
        return { root, box, sdk, signal, params, id, links, el, link, field, select, button, message, image, api, cached, currency, cents, money,
            snapshot, segment, account, richText, pager, productCards, listing, safeUrl, load, integer, watchAccount, accountVersion };
    }
    ShopccV2.componentTools = componentTools;
})(ShopccV2 || (ShopccV2 = {}));
var ShopccV2;
(function (ShopccV2) {
    function editorOrigin(value) {
        const url = new URL(value);
        if (!['https:', 'http:'].includes(url.protocol) || (url.protocol === 'http:' && !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname))
            || url.username || url.password || url.pathname !== '/' || url.search || url.hash)
            throw new Error('Invalid editor origin');
        return url.origin;
    }
    async function connectEditorWindow(options) {
        const origin = editorOrigin(options.origin);
        if (!/^\d{1,19}$/.test(options.shopId) || !options.adminToken || options.adminToken.length > 4096)
            throw new Error('Invalid editor credentials');
        const popup = window.open(origin + '/storefront-v2/editor-bridge', '_blank', 'popup,width=1200,height=850');
        if (!popup)
            throw new Error('Preview window blocked. Allow popups and reconnect.');
        return new Promise((resolve, reject) => {
            let closed = false, connected = false, offered = false, id = 0;
            let port;
            const pending = new Map();
            const finish = () => {
                if (closed)
                    return;
                closed = true;
                clearTimeout(deadline);
                clearInterval(watcher);
                window.removeEventListener('message', ready);
                window.removeEventListener('pagehide', finish);
                port?.postMessage({ type: 'close' });
                port?.close();
                popup.close();
                const error = new Error('Editor connection closed');
                pending.forEach(item => { clearTimeout(item.timer); item.reject(error); });
                pending.clear();
                if (!connected)
                    reject(error);
            };
            const deadline = setTimeout(() => { if (!connected) {
                reject(new Error('Preview window connection timed out'));
                finish();
            } }, 30000);
            const watcher = setInterval(() => { if (popup.closed)
                finish(); }, 500);
            const ready = (event) => {
                if (closed || offered || event.origin !== origin || event.source !== popup || event.data?.type !== 'shopcc:editor:ready')
                    return;
                offered = true;
                const channel = new MessageChannel();
                port = channel.port1;
                port.onmessage = event => {
                    const data = event.data;
                    if (data?.type === 'connected' && data.shopId === options.shopId && !connected) {
                        connected = true;
                        clearTimeout(deadline);
                        window.removeEventListener('message', ready);
                        resolve({ close: finish, call(operation, args = {}) {
                                if (closed)
                                    return Promise.reject(new Error('Editor connection closed'));
                                if (pending.size >= 50)
                                    return Promise.reject(new Error('Too many editor requests'));
                                return new Promise((resolve, reject) => {
                                    const key = ++id;
                                    const timer = setTimeout(() => { pending.delete(key); reject(new Error('Editor request timed out')); }, 25000);
                                    pending.set(key, { resolve, reject, timer });
                                    port.postMessage({ type: 'request', id: key, operation, args });
                                });
                            } });
                    }
                    else if (data?.type === 'response') {
                        const request = pending.get(data.id);
                        if (!request)
                            return;
                        pending.delete(data.id);
                        clearTimeout(request.timer);
                        if (data.error)
                            request.reject(Object.assign(new Error(String(data.error.message || 'Editor request failed')), { status: data.error.status, code: data.error.code }));
                        else
                            request.resolve(data.result);
                    }
                };
                port.start();
                popup.postMessage({ type: 'shopcc:editor:connect', shopId: options.shopId, adminToken: options.adminToken }, origin, [channel.port2]);
            };
            window.addEventListener('message', ready);
            window.addEventListener('pagehide', finish);
        });
    }
    ShopccV2.connectEditorWindow = connectEditorWindow;
    const editorOperations = {
        'pages.list': 'list.shop-page-config-v2.list', 'pages.get': 'get.shop-page-config-v2.get', 'pages.save': 'savePage',
        'pages.publish': 'pageAction.shop-page-config-v2.publish', 'pages.rollback': 'pageAction.shop-page-config-v2.rollback',
        'pages.disable': 'pageAction.shop-page-config-v2.disable', 'pages.delete': 'pageAction.shop-page-config-v2.delete',
        'pages.preview': 'preview', 'pages.publishBatch': 'publishBatch',
        'components.list': 'list.shop-page-component.list', 'components.get': 'get.shop-page-component.get', 'components.save': 'saveComponent',
        'components.publish': 'componentAction.shop-page-component.publish', 'components.disable': 'componentAction.shop-page-component.disable',
        'components.delete': 'componentAction.shop-page-component.delete'
    };
    function installEditorBridge(options) {
        const origins = options.allowedOrigins.map(editorOrigin), opener = window.opener;
        let port, sdk, disposed = false, generation = 0;
        let preview;
        const frame = options.previewFrame ?? document.createElement('iframe');
        frame.name = 'shopcc-preview-' + crypto.randomUUID();
        frame.title = '店铺草稿预览';
        frame.setAttribute('sandbox', 'allow-scripts allow-forms');
        frame.referrerPolicy = 'no-referrer';
        if (!frame.isConnected)
            document.body.append(frame);
        const dispose = () => {
            if (disposed)
                return;
            disposed = true;
            port?.close();
            sdk?.dispose();
            frame.remove();
            if (preview) {
                clearTimeout(preview.timer);
                preview.reject(new Error('Editor connection closed'));
                preview = undefined;
            }
            window.removeEventListener('message', rendered);
            window.removeEventListener('message', connect);
            window.removeEventListener('pagehide', dispose);
        };
        const rendered = (event) => {
            if (!preview || event.source !== frame.contentWindow || event.origin !== 'null' || event.data?.type !== 'shopcc:preview:rendered'
                || event.data.ticket !== preview.ticket)
                return;
            const current = preview;
            preview = undefined;
            clearTimeout(current.timer);
            if (event.data.status === 200)
                current.resolve();
            else
                current.reject(Object.assign(new Error('Preview failed. Refresh the draft and try again.'), { status: event.data.status }));
        };
        const connect = (event) => {
            if (disposed || port || !opener || event.source !== opener || !origins.includes(event.origin)
                || event.data?.type !== 'shopcc:editor:connect' || event.data.shopId !== options.shopId
                || typeof event.data.adminToken !== 'string' || !event.data.adminToken || event.data.adminToken.length > 4096 || !event.ports[0])
                return;
            // This window owns the admin credential. The sandboxed preview cannot access this closure or DOM.
            sdk = ShopccV2.createSdk({ shopId: options.shopId, adminToken: event.data.adminToken, skipAnalytics: true,
                storage: { length: 0, clear() { }, getItem() { return null; }, key() { return null; }, removeItem() { }, setItem() { } } });
            port = event.ports[0];
            port.onmessage = async (event) => {
                const data = event.data;
                if (data?.type === 'close') {
                    dispose();
                    return;
                }
                if (data?.type !== 'request' || !Number.isSafeInteger(data.id))
                    return;
                try {
                    const operation = Object.hasOwnProperty.call(editorOperations, data.operation) ? editorOperations[data.operation] : undefined;
                    if (!operation)
                        throw new Error('Unsupported editor operation');
                    if (JSON.stringify(data.args ?? {}).length > 1500000)
                        throw new Error('Editor request too large');
                    const args = { query: data.args?.query, body: data.args?.body };
                    const revision = data.operation === 'pages.preview' ? ++generation : 0;
                    const result = await sdk.api.call('StorefrontV2ManagementController.' + operation, args);
                    if (disposed)
                        return;
                    if (revision && revision === generation) {
                        const url = new URL(result.previewUrl, window.location.origin);
                        if (url.origin !== window.location.origin || url.username || url.password || !/^[A-Za-z0-9_-]{43}$/.test(result.renderTicket))
                            throw new Error('Invalid preview response');
                        const form = document.createElement('form');
                        form.method = 'POST';
                        form.action = url.href;
                        form.target = frame.name;
                        const ticket = document.createElement('input');
                        ticket.type = 'hidden';
                        ticket.name = 'previewTicket';
                        ticket.value = result.renderTicket;
                        form.append(ticket);
                        document.body.append(form);
                        if (preview) {
                            clearTimeout(preview.timer);
                            preview.reject(new Error('Preview replaced by a newer draft'));
                        }
                        await new Promise((resolve, reject) => {
                            preview = { ticket: result.renderTicket, resolve, reject, timer: setTimeout(() => {
                                    preview = undefined;
                                    reject(new Error('Preview did not confirm rendering. Check the preview window and try again.'));
                                }, 12000) };
                            try {
                                form.submit();
                            }
                            catch (error) {
                                clearTimeout(preview.timer);
                                preview = undefined;
                                reject(error);
                            }
                            finally {
                                form.remove();
                            }
                        });
                    }
                    // The one-use render ticket stays inside the authorized merchant window.
                    const response = revision ? { previewUrl: result.previewUrl, expiresIn: result.expiresIn } : result;
                    port.postMessage({ type: 'response', id: data.id, result: response });
                }
                catch (error) {
                    const failure = error;
                    if (!disposed)
                        port.postMessage({ type: 'response', id: data.id, error: { message: failure.message, status: failure.status, code: failure.code } });
                }
            };
            port.start();
            port.postMessage({ type: 'connected', shopId: options.shopId });
            const status = document.getElementById('bridge-status');
            if (status)
                status.textContent = '已连接 · 预览不写入业务数据';
        };
        window.addEventListener('message', rendered);
        window.addEventListener('message', connect);
        window.addEventListener('pagehide', dispose);
        if (opener)
            for (const origin of origins)
                opener.postMessage({ type: 'shopcc:editor:ready' }, origin);
        return dispose;
    }
    ShopccV2.installEditorBridge = installEditorBridge;
})(ShopccV2 || (ShopccV2 = {}));
var ShopccV2;
(function (ShopccV2) {
    // 同一页面的多个结账实例共享店铺提交锁；成功/不确定的创单由 pending 状态恢复。
    const classicSubmittingShops = new Set();
    function classicSubmissionLock(shopId) {
        if (classicSubmittingShops.has(shopId))
            return null;
        classicSubmittingShops.add(shopId);
        let released = false;
        return () => {
            if (!released) {
                released = true;
                classicSubmittingShops.delete(shopId);
            }
        };
    }
    ShopccV2.classicSubmissionLock = classicSubmissionLock;
})(ShopccV2 || (ShopccV2 = {}));
// 追加脚本也可在已创建的 SDK 上安装能力，保持同一窗口内所有实例共用同一把锁。
window.ShopCC.classicSubmissionLock = ShopccV2.classicSubmissionLock;
var ShopccV2;
(function (ShopccV2) {
    const reviewOrderMounts = new WeakMap();
    const reviewDialogCss = `.sc-review-dialog{width:min(460px,calc(100% - 24px));padding:0;border-color:#e4e4e9;border-radius:14px;color:#161619;box-shadow:0 18px 56px #10101829}
.sc-review-dialog::backdrop{background:#16162270}
.sc-review-dialog .review-dialog-head{padding:19px 24px 2px}
.sc-review-dialog .review-dialog-head h2{margin:0;font-size:23px;font-weight:680;letter-spacing:-.045em}
.sc-review-dialog .review-close{min-height:32px;width:32px;padding:0;border:0;border-radius:8px;background:transparent;color:#56565e;font-size:21px;font-weight:400}
.sc-review-dialog .review-close:hover{background:#f4f4f5}
.sc-review-dialog form{margin:0;gap:0}
.sc-review-dialog .review-form-body{display:grid;gap:17px;padding:14px 24px 18px}
.sc-review-dialog .review-product{display:flex;align-items:center;gap:11px;padding:0 0 14px;border-bottom:1px solid #ededee}
.sc-review-dialog .review-product img{width:44px;height:49px;object-fit:cover;border-radius:6px}
.sc-review-dialog .review-product strong,.sc-review-dialog .review-product small{display:block}
.sc-review-dialog .review-product strong{font-size:14px}
.sc-review-dialog .review-product small{margin-top:2px;color:#62626e}
.sc-review-dialog .review-rating{padding:0;margin:0;border:0;min-width:0;text-align:center}
.sc-review-dialog .review-rating legend{margin-inline:auto;padding:0;font-weight:600}
.sc-review-dialog .review-field-label{display:flex;align-items:baseline;gap:7px;font-size:14px;font-weight:650;color:#232329}
.sc-review-dialog .review-field-label small{font-size:12px;font-weight:450;color:#666672}
.sc-review-dialog .review-rating-row{display:grid;justify-items:center;gap:2px;margin-top:4px}
.sc-review-dialog .rating-input{gap:2px}
.sc-review-dialog .review-rating-value{display:block;font-size:12px;line-height:19px;color:#61616a;font-variant-numeric:tabular-nums}
.sc-review-dialog textarea{min-height:94px;border:1px solid #dedee5;border-radius:9px;padding:10px 11px;line-height:1.5;font-size:14px;font-weight:400;resize:vertical}
.sc-review-dialog textarea::placeholder{color:#666672}
.sc-review-dialog textarea:focus-visible{outline:2px solid #a7abc0;outline-offset:1px}
.sc-review-dialog .review-upload-row{display:flex;gap:9px;align-items:center;margin-top:6px}
.sc-review-dialog .review-upload{display:inline-flex;position:relative;align-items:center;gap:7px;min-height:36px;padding:6px 10px;border:1px solid #dedee5;border-radius:7px;background:#fff;color:#303039;font-size:13px;cursor:pointer}
.sc-review-dialog .review-upload:hover,.sc-review-dialog .review-upload:focus-within{background:#eeeef4}
.sc-review-dialog .review-upload input{position:absolute;inline-size:1px;block-size:1px;opacity:0}
.sc-review-dialog .review-upload b{font-size:17px;font-weight:450;line-height:1}
.sc-review-dialog .review-upload-preview{display:flex;align-items:center;gap:7px;min-width:0;margin-top:8px}
.sc-review-dialog .review-upload-preview img{width:48px;height:48px;border-radius:7px;object-fit:cover}
.sc-review-dialog .review-upload-preview small{max-width:220px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sc-review-dialog .review-form-footer{margin:0;padding:0 24px 19px;background:#fff}
.sc-review-dialog .review-form-footer .btn{min-height:37px;font-size:13px}
.sc-review-dialog .review-cancel{border-color:transparent}
.sc-review-dialog .review-submit{background:#222229;border-color:#222229;color:#fff}
.sc-review-dialog .review-upload-error{margin:6px 0 0;font-size:13px;color:#a6292c}
.sc-review-dialog .review-upload-error:empty{display:none}

@media(max-width:440px){.sc-review-dialog .review-dialog-head,.sc-review-dialog .review-form-body,.sc-review-dialog .review-form-footer{padding-left:15px;padding-right:15px}
.sc-review-dialog .rating-input label{width:35px;height:36px}
.sc-review-dialog .review-upload-preview small{max-width:140px}
}
.sc-review-dialog .score-star{--star-size:15px;display:inline-block;position:relative;width:var(--star-size);height:var(--star-size);vertical-align:-.12em;color:#d7d9de}
.sc-review-dialog .score-star svg{display:block;width:var(--star-size);height:var(--star-size)}
.sc-review-dialog .score-star-fill{position:absolute;inset:0 auto 0 0;width:var(--fill,0%);overflow:hidden;color:#a96612}
.sc-review-dialog .rating-pair{position:relative;display:grid;place-items:center;width:43px;height:43px;border-radius:8px}
.sc-review-dialog .score-star{--star-size:29px;display:block}
/* 鼠标选星只改变填色，键盘操作才显示焦点提示。 */
.sc-review-dialog .rating-pair:has(input:focus-visible){outline:2px solid #60a5fa;outline-offset:2px}
.sc-review-dialog .rating-pair label{position:absolute;inset:0 auto 0 0;width:50%;height:100%;border-radius:4px;display:block}
.sc-review-dialog .rating-pair label:last-child{left:50%}
.sc-review-dialog .rating-pair label:focus-within{outline:0}
.sc-review-dialog{font:14px/1.5 system-ui;color:#161619;background:#fff;max-height:calc(100dvh - 24px);overflow:auto;box-sizing:border-box}
.sc-review-dialog *{box-sizing:border-box}
.sc-review-dialog .row{display:flex;align-items:center;justify-content:space-between;gap:12px}
.sc-review-dialog .btn{border:1px solid #d5d5df;border-radius:8px;padding:7px 13px;font:600 13px/1.5 system-ui;cursor:pointer;background:white;color:#17171c}
.sc-review-dialog button:disabled{opacity:.5;cursor:default}
.sc-review-dialog .foot{display:flex;justify-content:flex-end;gap:8px}
.sc-review-dialog label{display:grid;gap:5px}
.sc-review-dialog input,.sc-review-dialog textarea{font:inherit}
.sc-review-dialog .review-submit{background:#222229;color:white;border-color:#222229}
.sc-review-dialog input[type=radio]{position:absolute;opacity:0;width:1px;height:1px}
.sc-review-dialog .score-star{position:relative;color:#d7d9de}
.sc-review-dialog .score-star svg{display:block;width:29px;height:29px}
.sc-review-dialog .score-star-fill{position:absolute;inset:0 auto 0 0;width:var(--fill,0%);overflow:hidden;color:#a96612}
.sc-review-dialog .rating-input{display:flex;justify-content:center}
.sc-review-dialog .review-upload input{position:absolute;opacity:0;width:1px;height:1px}
.sc-review-dialog .review-upload-preview[hidden]{display:none}
.sc-review-dialog .review-product small{font-size:12px}
.sc-review-dialog .review-alert{margin:0;padding:0 24px 14px;color:#a6292c;white-space:pre-wrap;overflow-wrap:anywhere}
.sc-review-dialog .review-alert:empty{display:none}
.sc-review-dialog .review-note{color:#60606c;font-size:13px;margin:0}
.sc-review-dialog input:not([type]){width:100%;padding:9px 11px;border:1px solid #dedee5;border-radius:8px}
.sc-review-dialog input[type=email]{width:100%;padding:9px 11px;border:1px solid #dedee5;border-radius:8px}
@media(max-width:440px){.sc-review-dialog .rating-pair{width:39px;height:42px}}
.sc-review-dialog .review-dismiss{border:0;color:#60606c;background:transparent;font-size:22px;cursor:pointer}
.sc-review-dialog form{margin:0}
.sc-review-dialog h2{margin:0}
.sc-review-order-action{font:600 12px/1.5 system-ui;color:#30303c;border:1px solid #d5d5df;background:#fff;border-radius:7px;padding:5px 9px;cursor:pointer}
.sc-review-order-action:disabled{opacity:.55;cursor:default}
.sc-review-order-slot{margin-top:8px}
.sc-review-order-note{font:13px/1.5 system-ui;color:#60606c;margin:12px 0;overflow-wrap:anywhere}

`;
    function reviewStyle(root) {
        const style = root.ownerDocument.createElement('style');
        const nonce = root.ownerDocument.querySelector('script[nonce]')?.nonce;
        if (nonce)
            style.nonce = nonce;
        style.textContent = reviewDialogCss;
        root.append(style);
        return style;
    }
    function reviewElement(tag, text = '', className = '') {
        const node = document.createElement(tag);
        node.textContent = text;
        node.className = className;
        return node;
    }
    function reviewButton(text, className = 'btn') {
        const button = reviewElement('button', text, className);
        button.type = 'button';
        return button;
    }
    function reviewError(error) { return error instanceof Error ? error.message : 'Please try again.'; }
    /** 与服务端 items() 相同，历史订单按原始 specs 优先、skuName 兜底计算稳定分组。 */
    async function reviewItemKey(item) {
        const product = String(item.productId ?? ''), sku = String(item.skuId ?? '');
        // Jackson 的 asText(default) 对非标量 specs 回退 skuName，前端保持相同历史兼容。
        const scalar = (value) => ['string', 'number', 'boolean'].includes(typeof value) ? String(value) : undefined;
        const specs = scalar(item.specs) ?? scalar(item.skuName) ?? '';
        const identity = product + ':' + (/^[1-9][0-9]{0,18}$/.test(sku) ? sku : 'spec:' + specs);
        const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(identity));
        return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
    }
    /** 所有正文以文本节点呈现，照片通过后台领取的素材 ID 提交。 */
    function openReviewDialog(context, orderId, item, done) {
        const { root, sdk, signal, onCleanup } = context;
        const dialog = reviewElement('dialog', '', 'sc-review-dialog');
        const style = reviewStyle(root);
        const abort = new AbortController();
        const titleId = 'review-title-' + Math.random().toString(36).slice(2);
        dialog.setAttribute('aria-labelledby', titleId);
        dialog.lang = 'en';
        const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : undefined;
        const head = reviewElement('div', '', 'row review-dialog-head');
        const title = reviewElement('h2', 'Write a review');
        title.id = titleId;
        const close = reviewButton('×', 'review-dismiss');
        close.setAttribute('aria-label', 'Close');
        head.append(title, close);
        const form = reviewElement('form');
        const body = reviewElement('div', '', 'review-form-body');
        const product = reviewElement('div', '', 'review-product');
        if (item.image && /^(https?:\/\/|\/)/.test(item.image)) {
            const image = reviewElement('img');
            image.src = item.image;
            image.alt = '';
            product.append(image);
        }
        const productInfo = reviewElement('div');
        productInfo.append(reviewElement('strong', item.productName), reviewElement('small', item.skuName || ''));
        product.append(productInfo);
        const ratingField = reviewElement('fieldset', '', 'review-rating');
        const legend = reviewElement('legend', 'How would you rate it?', 'review-field-label');
        legend.append(reviewElement('small', 'Required'));
        const row = reviewElement('div', '', 'review-rating-row');
        const stars = reviewElement('div', '', 'rating-input');
        const output = reviewElement('output', 'Select a rating', 'review-rating-value');
        output.setAttribute('aria-live', 'polite');
        const path = 'M12 2.5l2.9 5.9 6.5.95-4.7 4.6 1.1 6.45L12 17.3l-5.8 3.05 1.1-6.45-4.7-4.6 6.5-.95z';
        const icon = '<svg aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" stroke="currentColor" stroke-width=".65" stroke-linejoin="round" d="' + path + '"/></svg>';
        let rating = 0;
        const fills = [];
        for (let star = 1; star <= 5; star++) {
            const pair = reviewElement('div', '', 'rating-pair');
            const glyph = reviewElement('span', '', 'score-star');
            glyph.setAttribute('aria-hidden', 'true');
            glyph.innerHTML = icon;
            const fill = reviewElement('span', '', 'score-star-fill');
            fill.innerHTML = icon;
            fills.push(fill);
            glyph.append(fill);
            pair.append(glyph);
            for (const score of [star - .5, star]) {
                const label = reviewElement('label');
                const radio = reviewElement('input');
                radio.type = 'radio';
                radio.name = 'rating';
                radio.value = String(score);
                radio.required = true;
                radio.setAttribute('aria-label', score + ' stars');
                radio.addEventListener('change', () => {
                    rating = score;
                    output.textContent = score + ' / 5';
                    fills.forEach((node, index) => node.style.setProperty('--fill', Math.max(0, Math.min(1, rating - index)) * 100 + '%'));
                }, { signal: abort.signal });
                label.append(radio);
                pair.append(label);
            }
            stars.append(pair);
        }
        row.append(stars, output);
        ratingField.append(legend, row);
        const contentLabel = reviewElement('label');
        const content = reviewElement('textarea');
        content.name = 'content';
        content.rows = 3;
        content.maxLength = 600;
        content.placeholder = 'How did it fit? What did you like?';
        const contentTitle = reviewElement('span', 'Your review', 'review-field-label');
        contentTitle.append(reviewElement('small', 'Optional'));
        contentLabel.append(contentTitle, content);
        const uploadSection = reviewElement('div');
        const uploadLabel = reviewElement('label', '', 'review-upload');
        const file = reviewElement('input');
        file.type = 'file';
        file.accept = 'image/jpeg,image/png,image/webp';
        uploadLabel.append(document.createTextNode('+ Add a photo'), file);
        const photo = reviewElement('div', '', 'review-upload-preview');
        photo.hidden = true;
        const thumbnail = reviewElement('img');
        thumbnail.alt = 'Photo preview';
        const filename = reviewElement('small');
        const remove = reviewButton('Remove');
        photo.append(thumbnail, filename, remove);
        const photoTitle = reviewElement('span', 'Photo', 'review-field-label');
        photoTitle.append(reviewElement('small', 'Optional'));
        uploadSection.append(photoTitle, uploadLabel, photo);
        const alert = reviewElement('p', '', 'review-alert');
        alert.setAttribute('role', 'status');
        let objectUrl = '';
        let sending = false;
        function clearPhoto() {
            if (objectUrl)
                URL.revokeObjectURL(objectUrl);
            objectUrl = '';
            thumbnail.removeAttribute('src');
            photo.hidden = true;
            file.value = '';
        }
        remove.addEventListener('click', clearPhoto, { signal: abort.signal });
        file.addEventListener('change', () => {
            const selected = file.files?.[0];
            if (!selected)
                return;
            alert.textContent = '';
            if (!['image/jpeg', 'image/png', 'image/webp'].includes(selected.type) || selected.size > 5 * 1024 * 1024) {
                clearPhoto();
                alert.textContent = 'Choose a JPG, PNG or WebP under 5 MB.';
                return;
            }
            if (objectUrl)
                URL.revokeObjectURL(objectUrl);
            objectUrl = URL.createObjectURL(selected);
            thumbnail.src = objectUrl;
            filename.textContent = selected.name;
            photo.hidden = false;
        }, { signal: abort.signal });
        const footer = reviewElement('footer', '', 'foot review-form-footer');
        const cancel = reviewButton('Cancel', 'btn review-cancel');
        const submit = reviewButton('Submit review', 'btn review-submit');
        submit.type = 'submit';
        footer.append(cancel, submit);
        body.append(product, ratingField, contentLabel, uploadSection);
        form.append(body, alert, footer);
        dialog.append(head, form);
        root.append(dialog);
        const closeDialog = () => { if (!sending)
            dialog.close(); };
        close.addEventListener('click', closeDialog);
        cancel.addEventListener('click', closeDialog);
        dialog.addEventListener('cancel', event => { if (sending)
            event.preventDefault(); });
        function cleanup() {
            abort.abort();
            clearPhoto();
            dialog.remove();
            style.remove();
            previousFocus?.focus();
        }
        dialog.addEventListener('close', cleanup, { once: true });
        onCleanup(() => { if (dialog.open)
            dialog.close();
        else
            cleanup(); });
        signal.addEventListener('abort', () => { abort.abort(); if (dialog.open)
            dialog.close(); }, { once: true });
        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            if (sending || !rating)
                return;
            sending = true;
            submit.disabled = true;
            cancel.disabled = true;
            close.disabled = true;
            file.disabled = true;
            submit.textContent = 'Submitting…';
            alert.textContent = '';
            try {
                const selected = file.files?.[0];
                const upload = selected ? await sdk.review.uploadPhoto(selected, orderId, { signal: abort.signal }) : undefined;
                await sdk.review.v2.submit({ orderId, itemKey: item.itemKey, rating, content: content.value.trim(),
                    uploadIds: upload ? [upload.id] : [] }, { signal: abort.signal });
                await done();
                sending = false;
                dialog.close();
            }
            catch (error) {
                if (!abort.signal.aborted)
                    alert.textContent = reviewError(error);
            }
            finally {
                sending = false;
                submit.disabled = false;
                cancel.disabled = false;
                close.disabled = false;
                file.disabled = false;
                submit.textContent = 'Submit review';
            }
        }, { signal: abort.signal });
        dialog.showModal();
        stars.querySelector('input')?.focus();
    }
    ShopccV2.openReviewDialog = openReviewDialog;
    /** 为现有订单商品行追加评价动作，权限失败只在当前区块显示。 */
    async function mountOrderReviews(context, order) {
        const { root, sdk, onCleanup } = context;
        reviewOrderMounts.get(root)?.();
        const lifetime = new AbortController();
        const signal = AbortSignal.any([context.signal, lifetime.signal]);
        const orderId = String(order.id || order.orderId || '');
        if (!orderId || sdk.runtime.preview)
            return;
        // 真实评价只对当前登录买家开放，订单归属及已收货状态继续由服务端验证。
        if (!sdk.auth.isLoggedIn())
            return;
        let revision = 0;
        const note = reviewElement('p', '', 'sc-review-order-note');
        note.setAttribute('role', 'status');
        root.querySelector('.ord__main')?.append(note);
        const style = reviewStyle(root);
        const dispose = () => {
            if (lifetime.signal.aborted)
                return;
            revision++;
            lifetime.abort();
            style.remove();
            note.remove();
            root.querySelectorAll('.sc-review-order-slot').forEach(node => node.remove());
        };
        reviewOrderMounts.set(root, dispose);
        onCleanup(dispose);
        // 账号变化后立即关闭旧买家的操作区和编辑弹窗。
        onCleanup(sdk.events.on('auth:changed', dispose));
        onCleanup(sdk.events.on('auth:expired', dispose));
        async function refresh() {
            const current = ++revision;
            const data = await sdk.review.v2.order({ orderId }, { signal });
            if (signal.aborted || current !== revision)
                return;
            root.querySelectorAll('.sc-review-order-slot').forEach(node => node.remove());
            note.textContent = '';
            const rows = Array.isArray(order.items) ? order.items : [];
            const itemKeys = await Promise.all(rows.map(item => reviewItemKey(item)));
            if (signal.aborted || current !== revision)
                return;
            const groups = new Set();
            Array.from(root.querySelectorAll('.ord__row')).forEach((line, index) => {
                const original = rows[index];
                if (!original || original.isGift === true)
                    return;
                // 服务端位置对应原始订单快照，避免 19 位数值 ID 经 JSON 解析后失真导致入口消失。
                // 旧服务端没有位置字段时保留原精确匹配；不能用近似数字或商品名猜测评价对象。
                const item = data.items.find(candidate => Array.isArray(candidate.orderItemIndexes)
                    ? candidate.orderItemIndexes.includes(index)
                    : String(original.productId) === candidate.productId && candidate.itemKey === itemKeys[index]);
                if (!item || groups.has(item.itemKey))
                    return;
                groups.add(item.itemKey);
                const slot = reviewElement('div', '', 'sc-review-order-slot');
                if (item.reviewId) {
                    const button = reviewButton(item.moderation === 'pending' ? 'Pending review' : item.moderation === 'hidden' ? 'Not published' : 'View review', 'sc-review-order-action');
                    if (item.moderation !== 'published' || !item.productRouteName)
                        button.disabled = true;
                    else
                        button.addEventListener('click', () => sdk.navigation.navigate('/products/' + encodeURIComponent(item.productRouteName)), { signal });
                    slot.append(button);
                }
                else if (data.eligible) {
                    const button = reviewButton('Write a review', 'sc-review-order-action');
                    button.addEventListener('click', () => openReviewDialog({ ...context, signal }, orderId, item, async () => {
                        await refresh();
                        note.textContent = 'Review submitted. It will appear once approved.';
                    }), { signal });
                    slot.append(button);
                }
                line.querySelector('.ord__row-total')?.append(slot);
            });
        }
        try {
            await refresh();
        }
        catch (error) {
            if (!signal.aborted)
                note.textContent = 'Reviews are unavailable. ' + reviewError(error);
        }
    }
    ShopccV2.mountOrderReviews = mountOrderReviews;
})(ShopccV2 || (ShopccV2 = {}));
