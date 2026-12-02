import type { ReactElement } from 'react';
import { useFetch } from '../../../hooks/useFetch';
import type { IProduct } from '../../../types/product.interface';
import ProductCard from './ProductCard';
import AsyncState from '../../commons/async-state/AsyncState';

export default function ProductCardList(): ReactElement {
    const {
        data: products,
        error,
        loading,
        refetch,
    } = useFetch<IProduct>('products');

    return (
        <section>
            <AsyncState
                data={products}
                loading={loading}
                error={error}
                refetch={refetch}
            >
                {(products: IProduct[]): ReactElement => (
                    <ul>
                        {products.map((product: IProduct): ReactElement => (
                            <li
                                key={product.productId}
                            >
                                <ProductCard
                                    {...product}
                                />
                            </li>
                        ))}
                    </ul>
                )}
            </AsyncState>
        </section>
    );
}