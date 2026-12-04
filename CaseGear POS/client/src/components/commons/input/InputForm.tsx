import type { FormEvent, ReactElement } from 'react';
import { X } from 'lucide-react';
import type { IForm } from '../../../types/form.interface';
import type { ApiError } from '../../../endpoints/api';
import Input from './Input';
import './style.css';

export type FormValues = Record<string, FormDataEntryValue>;

interface InputProp<T> {
    title?: string;
    inputs: IForm<T>[];
    isPending?: boolean;
    error?: ApiError | Error | null;
    onClose: () => void;
    onSubmit?: (values: FormValues) => void | Promise<void>;
}

export default function InputForm<T = unknown>({
    title = 'Add Product',
    inputs,
    isPending = false,
    error = null,
    onClose,
    onSubmit,
}: InputProp<T>): ReactElement {
    const handleSubmit = async (
        e: FormEvent<HTMLFormElement>,
    ): Promise<void> => {
        e.preventDefault();
        if (isPending) {
            return;
        }

        const formData = new FormData(e.currentTarget);
        const values: FormValues = Object.fromEntries(formData.entries());
        await onSubmit?.(values);
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <form
                className="input-form"
                onClick={(e) => e.stopPropagation()}
                onSubmit={handleSubmit}
            >
                <div className="input-form__header">
                    <h2 className="input-form__title">{title}</h2>
                    <button
                        type="button"
                        className="input-form__close"
                        onClick={onClose}
                        disabled={isPending}
                        aria-label="Close form"
                    >
                        <X size={18} />
                    </button>
                </div>

                <div className="input-form__fields">
                    {inputs.map(
                            (input: IForm<T>): ReactElement => (
                            <Input key={input.id} {...input} />
                        ),
                    )}
                </div>

                {error && (
                    <p className="input-form__error" role="alert">
                        {error.message}
                    </p>
                )}

                <section className="btn-wrapper">
                    <button
                        type="button"
                        className="btn-wrapper__cancel"
                        onClick={onClose}
                        disabled={isPending}
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="btn-wrapper__submit"
                        disabled={isPending}
                    >
                        {isPending ? 'Saving...' : 'Submit'}
                    </button>
                </section>
            </form>
        </div>
    );
}
