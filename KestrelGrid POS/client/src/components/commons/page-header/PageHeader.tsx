import type { ReactElement } from 'react';
import ViewOption from './ViewOption.tsx';
import './style.css';

interface Props {
    title: string;
    isMenu: boolean;
    onToggleView: () => void;
    button?: ReactElement;
}

export default function PageHeader({
    title,
    isMenu,
    onToggleView,
    button
}: Props): ReactElement {
    return (
        <header className="page-header">
            <h4>{title}</h4>

            <div className="page-header-actions">
                <ViewOption isMenu={isMenu} onToggle={onToggleView} />
                {button && <div className="page-header-action">{button}</div>}
            </div>
        </header>
    );
}