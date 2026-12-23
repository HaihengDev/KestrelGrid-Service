import { useState, type ReactElement } from 'react';
import { type IMenu, menus } from '../../config/Menu';
import Link from './Link.tsx';
import './style/style.css';

interface MenuProps {
    isCollapsed: boolean;
    onExpand: () => void;
}

export default function Menu({ isCollapsed, onExpand }: MenuProps): ReactElement {
    const [openMenuPath, setOpenMenuPath] = useState<string | null>(null);

    const handleToggleSubmenu = (path: string) => {
        if (isCollapsed) {
            onExpand();
            setOpenMenuPath(path);
            return;
        }
        setOpenMenuPath((prev) => (prev === path ? null : path));
    };

    return (
        <nav className="menu">
            {menus.map((menu: IMenu): ReactElement => {
                const isOpen = !isCollapsed && openMenuPath === menu.path;

                return (
                    <Link
                        key={menu.path}
                        {...menu}
                        isCollapsed={isCollapsed}
                        isOpen={isOpen}
                        onToggleSubmenu={() => handleToggleSubmenu(menu.path)}
                    />
                );
            })}
        </nav>
    );
}