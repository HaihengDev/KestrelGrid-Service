import { type ReactElement, useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';

type ThemeMode = 'light' | 'dark';

const STORAGE_KEY = 'theme-mode';

function getInitialTheme(): ThemeMode {
    if (typeof window === 'undefined') {
        return 'light';
    }

    const saved: string | null = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
        return saved;
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
}

export default function ToggleThemeMode(): ReactElement {
    const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        window.localStorage.setItem(STORAGE_KEY, theme);
    }, [theme]);

    const isDark: boolean = theme === 'dark';

    const handleToggle: () => void = (): void => {
        setTheme((prev: ThemeMode): ThemeMode => (prev === 'light' ? 'dark' : 'light'));
    };

    return (
        <button
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label="Toggle Dark Mode"
            className="theme-toggle"
            onClick={handleToggle}
        >
            <span className="theme-toggle__track" aria-hidden="true">
                <span className="theme-toggle__thumb">
                    {isDark ? <Moon size={14}/> : <Sun size={14} />}
                </span>
            </span>
        </button>
    );
}