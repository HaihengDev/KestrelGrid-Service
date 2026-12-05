import type { ReactElement } from 'react';
import { useFetch } from '../../../../hooks/useFetch.ts';
import type { IProduct } from '../../../../types/product.interface.ts';
import ProductCard from './ProductCard.tsx';
import AsyncState from '../../../commons/async-state/AsyncState.tsx';
import './style.css';

interface Prop {
    categoryId?: string;
}

export default function ProductCardList({ categoryId }: Prop): ReactElement {
    const {
        data: products,
        error,
        loading,
        refetch,
    } = useFetch<IProduct>('products');

    return (
        <section className="product-card-list" aria-label="Product list">
            <AsyncState
                data={products}
                error={error}
                loading={loading}
                refetch={refetch}
            >
                {(products: IProduct[]): ReactElement => {
                    const visibleProducts = categoryId
                        ? products.filter(
                              (product) => product.category === categoryId,
                          )
                        : products;
                    return (
                        <ul className="product-card-list__items">
                            {visibleProducts.map(
                                (product: IProduct): ReactElement => (
                                    <li
                                        key={`${product.productId}-${product.category}`}
                                        className="product-card-list__item"
                                    >
                                        <ProductCard {...product} />
                                    </li>
                                ),
                            )}
                        </ul>
                    );
                }}
            </AsyncState>
        </section>
    );
}
