import type {ReactElement} from 'react';
import {List, LayoutGridIcon} from 'lucide-react';
import './style.css';

interface Props {
    isMenu: boolean;
    onToggle: () => void;
}

export default function ViewOption({isMenu, onToggle}: Props): ReactElement {
    return (
        <div
            className='view-option-toggle'
            role='group'
            aria-label='View Layout'
        >
            <button
                type='button'
                className={`view-option-btn ${!isMenu ? 'active': ''}`}
                onClick={(): false | void => isMenu && onToggle()}
                aria-pressed={!isMenu}
                title='List View'
            >
                <List size={18} />
            </button>

            <button
                type='button'
                className={`view-option-btn ${isMenu ? 'active' : ''}`}
                onClick={(): false | void => !isMenu && onToggle()}
                aria-pressed={isMenu}
                title='Grid View'
            >
                <LayoutGridIcon size={18} />
            </button>
        </div>
    );
}