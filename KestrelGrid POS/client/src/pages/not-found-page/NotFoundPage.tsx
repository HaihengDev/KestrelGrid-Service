import type { ReactElement } from "react";
import { useNavigate } from 'react-router-dom';
import { ChartNoAxesCombined } from 'lucide-react';
import './style.css';

function Page(): ReactElement {
    const navigate = useNavigate();

    return (
        <section className="not-found">
            <div className="not-found__card">
                <span className="not-found__badge">Error 404</span>
                <h1 className="not-found__code">404</h1>
                <h2 className="not-found__title">Page not found</h2>
                <p className="not-found__text">
                    The page you’re looking for doesn’t exist or has been moved.
                </p>
                <button
                    type="button"
                    className="not-found__button"
                    onClick={(): void | Promise<void> => navigate('/')}
                >
                    <ChartNoAxesCombined size={20} />
                    <span>Back to dashboard</span>
                </button>
            </div>
        </section>
    );
}

export default Page;