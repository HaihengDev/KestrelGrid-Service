import type { ReactElement } from 'react';
import { type NavigateFunction, useNavigate } from 'react-router-dom';
import './style/style.css';

interface BrandLogoProps {
    isCollapsed: boolean;
}

export default function BrandLogo({ isCollapsed }: BrandLogoProps): ReactElement {
    const navigate: NavigateFunction = useNavigate();

    return (
        <h3
            className={`brand-logo ${isCollapsed ? 'collapsed' : ''}`}
            aria-label="CaseGear"
            onClick={(): void | Promise<void> => navigate('/')}
        >
            <span className="brand-logo__case">Case</span>
            {!isCollapsed && <span className="brand-logo__gear">Gear</span>}
        </h3>
    );
}