import type { ReactElement } from 'react';
import type { IForm } from '../../../config/input.ts';
import './style.css';

export default function Input({
    id,
    label,
    type,
    name,
    min,
    max,
    step,
    placeholder,
}: IForm): ReactElement {
    return (
        <div className="input-wrapper">
            <label htmlFor={id} className="input-wrapper__label">
                {label}
            </label>

            <input
                id={id}
                type={type}
                name={name}
                min={type === 'number' ? min : undefined}
                max={type === 'number' ? max : undefined}
                step={type === 'number' ? step : undefined}
                placeholder={placeholder}
                className="input-wrapper__field"
            />
        </div>
    );
}
