import type { ReactElement } from 'react';
import type { IForm } from '../../../types/form.interface';
import './style.css';

export default function Input<T = unknown>({
    id,
    label,
    type,
    name,
    min,
    max,
    step,
    placeholder,
    options,
}: IForm<T>): ReactElement {
    return (
        <div className="input-wrapper">
            <label htmlFor={id} className="input-wrapper__label">
                {label}
            </label>

            {type === 'options' ? (
                <select id={id} name={name} className="input-wrapper__field" required>
                    <option value="">Select a category</option>
                    {options?.map((option) => (
                        <option key={String(option)} value={String(option)}>
                            {String(option)}
                        </option>
                    ))}
                </select>
            ) : <input
                id={id}
                type={type}
                name={name}
                min={type === 'number' ? min : undefined}
                max={type === 'number' ? max : undefined}
                step={type === 'number' ? step : undefined}
                placeholder={placeholder}
                className="input-wrapper__field"
            />}
        </div>
    );
}
