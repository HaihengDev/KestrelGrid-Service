import type { ReactElement } from 'react';
import ToggleThemeMode from './ToggleThemeMode.tsx';

interface SidebarFooterProps {
    isCollapsed?: boolean;
}

export default function SidebarFooter({ isCollapsed = false }: SidebarFooterProps): ReactElement {
    return (
        <footer className="sidebar-footer">
            {!isCollapsed && (
                <span className="sidebar-footer__label">Theme</span>
            )}
            <ToggleThemeMode />
        </footer>
    );
}