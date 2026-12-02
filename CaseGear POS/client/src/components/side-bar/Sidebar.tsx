import { useState, type ReactElement } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import BrandLogo from './BrandLogo.tsx';
import Menu from './Menu.tsx';
import SidebarFooter from './SidebarFooter.tsx';
import './style/style.css';

export default function Sidebar(): ReactElement {
    const [isCollapsed, setIsCollapsed] = useState<boolean>(false);

    return (
        <aside className={isCollapsed ? 'collapsed' : ''}>
            <section className="sidebar">
                <button
                    type="button"
                    className="sidebar-toggle-btn"
                    onClick={() => setIsCollapsed((prev) => !prev)}
                    aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                >
                    {isCollapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
                </button>

                <BrandLogo isCollapsed={isCollapsed} />
                <Menu isCollapsed={isCollapsed} onExpand={() => setIsCollapsed(false)} />
            </section>

            <SidebarFooter isCollapsed={isCollapsed} />
        </aside>
    );
}