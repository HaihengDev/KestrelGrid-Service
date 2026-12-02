import type { ReactElement } from 'react';
import { useFetch } from '../../../hooks/useFetch';
import type { ICategory } from '../../../types/category.interface';
import type { IProduct } from '../../../types/product.interface';
import AsyncState from '../../commons/async-state/AsyncState';
import CategoryCard from './CategoryCard';
import './style.css';

export default function CategoryCardList(): ReactElement {
    const {
        data: categories,
        loading,
        error,
        refetch,
    } = useFetch<ICategory>('categories');

    const { data: products } = useFetch<IProduct>('products');

    return (
        <section className="category-card-list">
            <AsyncState
                data={categories}
                error={error}
                loading={loading}
                refetch={refetch}
            >
                {(categories: ICategory[]): ReactElement => (
                    <ul>
                        {categories.map((category) => (
                            <CategoryCard
                                {...category}
                                productsLength={products.length}
                            />
                        ))}
                    </ul>
                )}
            </AsyncState>
        </section>
    );
}
