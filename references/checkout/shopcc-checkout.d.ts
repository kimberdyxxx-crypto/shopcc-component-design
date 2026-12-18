/** 外部结账组件的无界面适配层；只调用宿主SDK，不持有鉴权、租户或网络实现。 */
declare namespace ShopccCheckout {
    type Data = Record<string, any>;
    interface Context {
        sdk: any;
        signal: AbortSignal;
        root?: HTMLElement;
        onCleanup?(off: () => void): void;
    }
    interface Address extends Data {
        firstName: string;
        lastName: string;
        telephone: string;
        address1: string;
        city: string;
        state: string;
        country: string;
        zipCode: string;
        address2?: string;
    }
    interface Input extends Data {
        email: string;
        currency: string;
        items: Data[];
        shippingAddress: Address;
        billingAddress?: Address;
        shippingMethodId: string;
        paymentMethodId: string;
        discountCodes: string[];
    }
    interface SessionOptions {
        insuranceEnabled?: boolean;
        recovery?: Data;
    }
    type AssistedInput = Pick<Input, 'shippingMethodId' | 'paymentMethodId'>;
    function create(context: Context): {
        version: string;
        countries: () => any;
        states: (country: string, query?: string, limit?: number) => any;
        cities: (country: string, query: string, stateId?: string, limit?: number) => any;
        shippingMethods: () => any;
        paymentMethods: () => any;
        enabledPlugins: () => any;
        customer: () => any;
        cart: () => any;
        availableShipping: (methods: Data[], country: string) => Data[];
        estimateShipping(method: Data, cart: Data): any;
        quote: (body: Data) => Promise<any>;
        insuranceQuote: (body: Data) => any;
        paymentResult: (orderNo: string) => any;
        shipment: (orderId: string) => any;
        recovery: {
            get: (orderNo: string, key: string) => any;
            continue: (orderNo: string, key: string) => any;
        };
        loadRecovery(orderNo: string, key: string, cart: Data): Promise<{
            recovery: any;
            cart: Data;
        }>;
        assisted: any;
        money: (amount: number, currency: Data) => any;
        paymentTarget: (result: Data) => any;
        redirect: (result: Data) => any;
        on: (name: string, listener: (...args: any[]) => void) => () => void;
        track: (name: string, data: Data) => any;
        load(): Promise<{
            mode: string;
            snapshot: any;
            shipping?: undefined;
            plugins?: undefined;
            payments?: undefined;
            cart?: undefined;
            countries?: undefined;
        } | {
            mode: string;
            snapshot: any;
            shipping: any;
            plugins: any;
            payments: never[];
            cart?: undefined;
            countries?: undefined;
        } | {
            shipping: any;
            payments: any;
            plugins: any;
            countries: any;
            recovery: any;
            cart: Data;
            mode: string;
            snapshot?: undefined;
        } | {
            mode: string;
            cart: any;
            shipping: any;
            payments: any;
            plugins: any;
            countries: any;
            snapshot?: undefined;
        }>;
        input(cart: Data, fields: Data): Input;
        createSession(options?: SessionOptions): {
            calculate: (input: any, selected: any) => Promise<any>;
            invalidate: () => void;
            captureLead: (input: any, duringSubmit?: any) => Promise<any>;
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
            readonly pending: any;
            readonly current: any;
            readonly busy: boolean;
            readonly uncertain: boolean;
            dispose(): void;
        };
        createAssistedSession(): {
            invalidate: () => void;
            dispose: () => void;
            readonly current: any;
            readonly busy: boolean;
            calculate(input: AssistedInput, selected: boolean): Promise<any>;
            submit(input: AssistedInput, selected: boolean): Promise<{
                result: any;
                target: any;
            }>;
        };
        mountInsurance(slot: HTMLElement, options: {
            plugins: Data[];
            currency: Data;
            show?: boolean;
            onChange: (selected: boolean) => void;
        }): Promise<{
            selected: boolean;
            update: (state: Data, selected: boolean, busy?: boolean) => any;
            dispose: () => void;
        } | null>;
        dispose: () => void;
    };
}
interface Window {
    ShopCCCheckout: {
        version: string;
        create: typeof ShopccCheckout.create;
    };
}
