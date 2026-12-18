declare namespace ShopccV2 {
    const endpoints: Record<string, Endpoint>;
}
declare namespace ShopccV2 {
    function normalizePixelCode(value: string | null): string | undefined;
    function pixelAttribution(data: JsonObject): JsonObject;
    function createPixelRuntime(options: {
        shopId: string;
        code?: string;
        disabled?: boolean;
        call: (code: string) => Promise<unknown>;
        source: () => string;
        currency: () => Promise<Currency>;
        report: (error: unknown) => void;
    }): {
        init: () => Promise<boolean>;
        track: (type: string, data?: JsonObject) => Promise<void>;
        identify: (info: {
            email?: string;
            phone?: string;
            externalId?: string;
        }) => Promise<void>;
        dispose(): void;
    };
}
declare namespace ShopccV2 {
    type JsonObject = Record<string, unknown>;
    interface Endpoint {
        method: string;
        path: string;
        scope: string;
        auth: boolean;
        raw: boolean;
        query: string[];
    }
    interface RequestOptions {
        signal?: AbortSignal;
        timeoutMs?: number;
        method?: string;
        raw?: boolean;
    }
    interface ApiArguments {
        path?: Record<string, string>;
        query?: JsonObject;
        body?: unknown;
    }
    interface SdkOptions {
        shopId: string;
        adminToken?: string;
        storage?: Storage;
        skipAnalytics?: boolean;
    }
    interface Instance {
        instanceId: string;
        functionKey: string;
        params: JsonObject;
        load?: 'eager' | 'visible';
    }
    interface PageData {
        schemaVersion: number;
        shop: {
            id: string;
        };
        instances: Instance[];
        skipAnalytics?: boolean;
    }
    interface ComponentContext {
        root: HTMLElement;
        instanceId: string;
        params: Readonly<JsonObject>;
        sdk: Sdk;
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
    interface Currency {
        code: string;
        symbol?: string;
        [key: string]: unknown;
    }
    class ShopccApiError extends Error {
        status: number;
        code: number | string;
        endpoint: string;
        requestId: string | null;
        constructor(message: string, status: number, code: number | string, endpoint: string, requestId?: string | null);
    }
    function createSdk(options: SdkOptions): {
        api: {
            call: <T = unknown>(operation: string, args?: ApiArguments, request?: RequestOptions) => Promise<T>;
            describe: (operation: string) => {
                query: string[];
                method: string;
                path: string;
                scope: string;
                auth: boolean;
                raw: boolean;
            } | undefined;
            list: () => string[];
        };
        product: {
            page: <T = {
                records: Product[];
                total: number;
            }>(body?: JsonObject, request?: RequestOptions) => Promise<T>;
            detail: (query: {
                routeName: string;
            }, request?: RequestOptions) => Promise<Product>;
        };
        auth: {
            sendCode: (body: JsonObject, request?: RequestOptions) => Promise<unknown>;
            verifyCode(body: JsonObject, request?: RequestOptions): Promise<{
                token: string;
                customerId: string;
            }>;
            me: (request?: RequestOptions) => Promise<unknown>;
            isLoggedIn: () => boolean;
            logout(): void;
        };
        cart: {
            get: () => Promise<unknown>;
            add(skuId: string, quantity?: number): Promise<unknown>;
            update(skuId: string, quantity: number): Promise<unknown>;
            remove: (skuId: string) => Promise<unknown>;
            clear(): Promise<void>;
            merge(): Promise<void>;
        };
        cartApi: Record<string, DomainMethod>;
        currency: {
            list(request?: RequestOptions): Promise<{
                currencies: Currency[];
                defaultCurrencyCode: string;
            }>;
            getDefault(): Promise<Currency>;
            formatMoney(amount: number, selected: Currency, locale?: string): string;
        };
        navigation: {
            buildLink(path: string): string;
            navigate(path: string): void;
        };
        events: {
            on(name: string, listener: (value: unknown) => void): () => void;
            emit(name: string, value?: unknown): void;
        };
        collection: Record<string, DomainMethod>;
        tag: Record<string, DomainMethod>;
        review: Record<string, DomainMethod>;
        customer: Record<string, DomainMethod>;
        order: {
            createV2: (body: JsonObject, request?: RequestOptions) => Promise<unknown>;
        };
        article: Record<string, DomainMethod>;
        blog: Record<string, DomainMethod>;
        shipping: Record<string, DomainMethod>;
        payment: Record<string, DomainMethod>;
        discount: Record<string, DomainMethod>;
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
        plugin: Record<string, DomainMethod>;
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
            api: {
                call: <T = unknown>(operation: string, args?: ApiArguments, request?: RequestOptions) => Promise<T>;
                describe: (operation: string) => {
                    query: string[];
                    method: string;
                    path: string;
                    scope: string;
                    auth: boolean;
                    raw: boolean;
                } | undefined;
                list: () => string[];
            };
            product: {
                page: <T = {
                    records: Product[];
                    total: number;
                }>(body?: JsonObject, request?: RequestOptions) => Promise<T>;
                detail: (query: {
                    routeName: string;
                }, request?: RequestOptions) => Promise<Product>;
            };
            auth: {
                sendCode: (body: JsonObject, request?: RequestOptions) => Promise<unknown>;
                verifyCode(body: JsonObject, request?: RequestOptions): Promise<{
                    token: string;
                    customerId: string;
                }>;
                me: (request?: RequestOptions) => Promise<unknown>;
                isLoggedIn: () => boolean;
                logout(): void;
            };
            cart: {
                get: () => Promise<unknown>;
                add(skuId: string, quantity?: number): Promise<unknown>;
                update(skuId: string, quantity: number): Promise<unknown>;
                remove: (skuId: string) => Promise<unknown>;
                clear(): Promise<void>;
                merge(): Promise<void>;
            };
            cartApi: Record<string, DomainMethod>;
            currency: {
                list(request?: RequestOptions): Promise<{
                    currencies: Currency[];
                    defaultCurrencyCode: string;
                }>;
                getDefault(): Promise<Currency>;
                formatMoney(amount: number, selected: Currency, locale?: string): string;
            };
            navigation: {
                buildLink(path: string): string;
                navigate(path: string): void;
            };
            events: {
                on(name: string, listener: (value: unknown) => void): () => void;
                emit(name: string, value?: unknown): void;
            };
            collection: Record<string, DomainMethod>;
            tag: Record<string, DomainMethod>;
            review: Record<string, DomainMethod>;
            customer: Record<string, DomainMethod>;
            order: {
                createV2: (body: JsonObject, request?: RequestOptions) => Promise<unknown>;
            };
            article: Record<string, DomainMethod>;
            blog: Record<string, DomainMethod>;
            shipping: Record<string, DomainMethod>;
            payment: Record<string, DomainMethod>;
            discount: Record<string, DomainMethod>;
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
            plugin: Record<string, DomainMethod>;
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
