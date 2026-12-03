export interface IForm<T> {
    id: string;
    label: string;
    type: string;
    name: string;
    placeholder?: string;
    min?: number;
    max?: number;
    step?: number;
    value?: string;
    options?: T[];
    onChange?: () => void;
}
