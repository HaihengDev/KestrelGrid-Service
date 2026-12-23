import type {ReactElement} from 'react';
import './style.css';

interface Props {
    error: string;
    refetch: () => void;
}

export default function Error({error, refetch}: Props): ReactElement {
    return <div className="product-card-list__error" role="alert">
        <p>{error}</p>
        <button type="button" onClick={refetch}>
            Try Again
        </button>
    </div>
}