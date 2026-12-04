import { useState, type ReactElement } from 'react';
import ViewPage from '../../sub-menu/ViewPage.tsx';
import PageHeader from '../../../components/commons/page-header/PageHeader.tsx';
import ProductCardMenuView from '../../../components/features/product-card/menu-view/ProductCardList.tsx';
import ProductCardListView from '../../../components/features/product-card/list-view/ProductCardList.tsx';

function Page(): ReactElement {
    const [isMenu, setIsMenu] = useState<boolean>(true);

    return (
        <ViewPage
            header={
                <PageHeader
                    title="Products List"
                    isMenu={isMenu}
                    onToggleView={(): void => setIsMenu((prev: boolean): boolean => !prev)}
                />
            }
            body={isMenu ? <ProductCardMenuView /> : <ProductCardListView />}
        />
    );
}

export default Page;