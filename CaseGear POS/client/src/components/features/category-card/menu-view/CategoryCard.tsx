import type { ReactElement } from 'react';
import { useNavigate } from 'react-router-dom';
import type { ICategory } from '../../../../types/category.interface.ts';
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
    const navigate = useNavigate();

    return (
        <figure
            className="category-card-wrapper"
            onClick={() => navigate(`/categories/${categoryId}`)}
        >
            <img src={categoryImage} alt={`${categoryId}-${categoryName}`} />
            <h3>{categoryName}</h3>

            <p>{productsLength} products</p>
        </figure>
    );
}
