import type { ReactElement } from 'react';
import type { IForm, ISelectOption } from '../../../types/form.interface';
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
                    {options?.map((option) => {
                        const selectOption =
                            typeof option === 'object' && option !== null
                                ? (option as ISelectOption)
                                : { label: String(option), value: String(option) };

                        return (
                            <option key={selectOption.value} value={selectOption.value}>
                                {selectOption.label}
                            </option>
                        );
                    })}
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
