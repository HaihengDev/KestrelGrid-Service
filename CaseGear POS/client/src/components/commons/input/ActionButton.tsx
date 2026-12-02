import type {ReactElement} from 'react';
import './style.css';

interface Props {
    icon: ReactElement;
    label: string;
    action?: () => void;
}

export default function ActionButton({icon, label, action}: Props): ReactElement {
    return <button
        type='button'
        className='action-button'
        onClick={action}
    >
        {icon} {label}
    </button>
}