import type { ReactElement } from 'react';
import { NavLink, type NavLinkRenderProps } from 'react-router-dom';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { IMenu } from '../../config/Menu';
import './style/style.css';

interface LinkProps extends IMenu {
    isCollapsed: boolean;
    isOpen: boolean;
    onToggleSubmenu: () => void;
}

export default function Link({
    path,
    label,
    icon,
    children,
    isCollapsed,
    isOpen,
    onToggleSubmenu
}: LinkProps): ReactElement {
    const hasChildren = Boolean(children && children.length > 0);

    return (
        <div className="nav-item-wrapper">
            {hasChildren ? (
                <button
                    type="button"
                    className={`nav-link ${isOpen ? 'open' : ''}`}
                    onClick={onToggleSubmenu}
                >
                    <span className="nav-link__content">
                        <span className="nav-link__icon">{icon}</span>
                        {!isCollapsed && <span className="nav-link__label">{label}</span>}
                    </span>
                    {!isCollapsed && (
                        <span className="nav-link__chevron">
                            {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </span>
                    )}
                </button>
            ) : (
                <NavLink
                    to={path}
                    className={({ isActive }: NavLinkRenderProps): string =>
                        isActive ? 'nav-link active' : 'nav-link'
                    }
                >
                    <span className="nav-link__content">
                        <span className="nav-link__icon">{icon}</span>
                        {!isCollapsed && <span className="nav-link__label">{label}</span>}
                    </span>
                </NavLink>
            )}

            {isCollapsed && <span className="nav-tooltip">{label}</span>}

            {!isCollapsed && isOpen && hasChildren && (
                <div className="nav-submenu">
                    {children!.map((sub) => (
                        <NavLink
                            key={sub.path}
                            to={sub.path}
                            className={({ isActive }: NavLinkRenderProps): string =>
                                isActive ? 'nav-sublink active' : 'nav-sublink'
                            }
                        >
                            {sub.icon && <span className="nav-link__icon">{sub.icon}</span>}
                            <span>{sub.label}</span>
                        </NavLink>
                    ))}
                </div>
            )}
        </div>
    );
}