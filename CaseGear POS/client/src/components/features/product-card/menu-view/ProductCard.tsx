import type { ReactElement } from 'react';
import type { IProduct } from '../../../../types/product.interface.ts';
import './style.css';

interface IProductCardProps extends IProduct {
    onDelete?: (productId: IProduct['productId']) => void;
    onUpdate?: (productId: IProduct['productId']) => void;
}

export default function ProductCard({
    productId,
    productName,
    image,
    stock,
    price,
    discount,
    category,
    onDelete,
    onUpdate,
}: IProductCardProps): ReactElement {
    const hasDiscount: boolean = discount > 0;
    const newPrice: number = hasDiscount
        ? Number((price - (price * discount) / 100).toFixed(2))
        : price;

    const isOutOfStock: boolean = stock <= 0;
    const isLowStock: boolean = stock > 0 && stock <= 5;
    const stockStateClass: string = isOutOfStock
        ? 'menu-card__stock--out'
        : isLowStock
          ? 'menu-card__stock--low'
          : 'menu-card__stock--in';

    return (
        <article
            className={`menu-card ${isOutOfStock ? 'menu-card--unavailable' : ''}`}
            data-product-id={productId}
        >
            <div className="menu-card__media">
                <img
                    className="menu-card__image"
                    src={image}
                    alt={`${productName} - ${category}`}
                />

                {hasDiscount && (
                    <span className="menu-card__badge">-{discount}%</span>
                )}
            </div>

            <div className="menu-card__body">
                <div className="menu-card__meta">
                    <span className="menu-card__category">{productId}</span>
                    <span className={`menu-card__stock ${stockStateClass}`}>
                        {isOutOfStock ? 'Sold out' : `${stock} available`}
                    </span>
                </div>

                <div className="menu-card__header">
                    <h3 className="menu-card__title">{productName}</h3>

                    <div className="menu-card__price-group">
                        {hasDiscount && (
                            <del className="menu-card__old-price">
                                ${price.toFixed(2)}
                            </del>
                        )}
                        <b className="menu-card__price">
                            ${newPrice.toFixed(2)}
                        </b>
                    </div>
                </div>
            </div>

            <div className="menu-card__footer">
                <button
                    type="button"
                    className="menu-card__action menu-card__action--update"
                    onClick={() => onUpdate?.(productId)}
                >
                    Update
                </button>
                <button
                    type="button"
                    className="menu-card__action menu-card__action--delete"
                    onClick={() => onDelete?.(productId)}
                >
                    Delete
                </button>
            </div>
        </article>
    );
}
