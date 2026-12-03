import type { FormEvent, ReactElement } from 'react';
import { X } from 'lucide-react';
import type { IForm } from '../../../config/input.ts';
import Input from './Input';
import './style.css';

interface InputProp {
    title?: string;
    inputs: IForm[];
    onClose: () => void;
    onSubmit?: (e: FormEvent<HTMLFormElement>) => void;
}

export default function InputForm({
    title = 'Add Product',
    inputs,
    onClose,
    onSubmit,
}: InputProp): ReactElement {
    const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
        e.preventDefault();
        onSubmit?.(e);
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
                        aria-label="Close form"
                    >
                        <X size={18} />
                    </button>
                </div>

                <div className="input-form__fields">
                    {inputs.map(
                        (input: IForm): ReactElement => (
                            <Input key={input.id} {...input} />
                        ),
                    )}
                </div>

                <section className="btn-wrapper">
                    <button
                        type="button"
                        className="btn-wrapper__cancel"
                        onClick={onClose}
                    >
                        Cancel
                    </button>
                    <button type="submit" className="btn-wrapper__submit">
                        Submit
                    </button>
                </section>
            </form>
        </div>
    );
}
