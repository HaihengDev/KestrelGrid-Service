import type { ReactElement } from 'react';
import type { ICategory } from '../../../../types/category.interface';
import './style.css';

interface Props extends ICategory {
    productsLength: number;
}

export default function CategoryCard({
    categoryId,
    categoryName,
    categoryImage,
    productsLength,
}: Props): ReactElement {
    return (
        <figure>
            <div>
                <img
                    src={categoryImage}
                    alt={`${categoryId} - ${categoryName}`}
                    loading="lazy"
                />
            </div>

            <div>
                <span>{categoryId}</span>
                <h3>{categoryName}</h3>
            </div>

            <div>
                <p>{productsLength} products</p>
            </div>
        </figure>
    );
}
