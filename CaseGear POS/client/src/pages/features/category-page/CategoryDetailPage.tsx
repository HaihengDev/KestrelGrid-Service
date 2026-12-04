import type { ReactElement } from 'react';
import { useParams } from 'react-router-dom';
import ProductCardList from '../../../components/features/product-card/list-view/ProductCardList';

function Page(): ReactElement {
    const params = useParams();
    const categoryId = params.categoryId;

    return <ProductCardList categoryId={categoryId} />;
}

export default Page;
