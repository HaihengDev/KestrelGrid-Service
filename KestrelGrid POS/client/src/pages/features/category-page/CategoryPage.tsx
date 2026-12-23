import { useState, type ReactElement } from 'react';
import ViewPage from '../../sub-menu/ViewPage.tsx';
import PageHeader from '../../../components/commons/page-header/PageHeader.tsx';
import CategoryCardMenuView from '../../../components/features/category-card/menu-view/CategoryCardList.tsx';
import CategoryCardListView from '../../../components/features/category-card/list-view/CategoryCardList.tsx';

function Page(): ReactElement {
    const [isMenu, setIsMenu] = useState<boolean>(true);

    return (
        <ViewPage
            header={
                <PageHeader
                    title="Categories"
                    isMenu={isMenu}
                    onToggleView={() => setIsMenu((prev) => !prev)}
                />
            }
            body={isMenu ? <CategoryCardMenuView /> : <CategoryCardListView />}
        />
    );
}

export default Page;
