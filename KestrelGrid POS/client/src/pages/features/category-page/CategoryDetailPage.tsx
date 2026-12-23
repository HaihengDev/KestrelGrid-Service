import { type ReactElement, useState } from 'react';
import { useParams } from 'react-router-dom';
import ViewPage from '../../sub-menu/ViewPage';
import ProductCardListView from '../../../components/features/product-card/list-view/ProductCardList';
import ProductCardMenuView from '../../../components/features/product-card/menu-view/ProductCardList';
import PageHeader from '../../../components/commons/page-header/PageHeader';

function Page(): ReactElement {
    const params = useParams();
    const categoryId = params.categoryId;

    const [isMenu, setIsMenu] = useState<boolean>(true);

    return (
        <ViewPage
            header={
                <PageHeader
                    title="Product List"
                    isMenu={isMenu}
                    onToggleView={(): void =>
                        setIsMenu((prev: boolean): boolean => !prev)
                    }
                />
            }
            body={
                isMenu ? (
                    <ProductCardMenuView categoryId={categoryId} />
                ) : (
                    <ProductCardListView categoryId={categoryId} />
                )
            }
        />
    );
}

export default Page;
