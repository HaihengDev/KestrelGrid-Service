import type { ReactElement } from 'react';
import { useFetch } from '../../../../hooks/useFetch';
import type { ICategory } from '../../../../types/category.interface';
import type { IProduct } from '../../../../types/product.interface';
import CategoryCard from './CategoryCard';
import AsyncState from '../../../commons/async-state/AsyncState';

export default function CategoryCardList(): ReactElement {
    const {
        data: categories,
        error,
        loading,
        refetch,
    } = useFetch<ICategory>('categories');

    const { data: products } = useFetch<IProduct>('products');

    return (
        <section>
            <AsyncState
                data={categories}
                loading={loading}
                error={error}
                refetch={refetch}
            >
                {(categories: ICategory[]): ReactElement => (
                    <ul className="category-list">
                        {categories.map((category) => (
                            <li key={category.categoryId}>
                                <CategoryCard
                                    {...category}
                                    productsLength={
                                        products?.filter(
                                            (p) =>
                                                p.category ===
                                                category.categoryId,
                                        ).length ?? 0
                                    }
                                />
                            </li>
                        ))}
                    </ul>
                )}
            </AsyncState>
        </section>
    );
}
