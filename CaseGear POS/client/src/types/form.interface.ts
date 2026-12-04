export interface ISelectOption {
    label: string;
    value: string;
}

export interface IForm<T = unknown> {
    id: string;
    label: string;
    type: string;
    name: string;
    placeholder?: string;
    min?: number;
    max?: number;
    step?: number;
    value?: string;
    options?: (T | ISelectOption)[];
    onChange?: () => void;
}
