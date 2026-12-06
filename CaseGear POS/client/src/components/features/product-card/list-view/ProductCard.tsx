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
    const hasDiscount: boolean = Boolean(discount && discount > 0);
    const finalPrice: string = hasDiscount
        ? (price - (price * (discount ?? 0)) / 100).toFixed(2)
        : price.toFixed(2);

    const isOutOfStock: boolean = stock <= 0;
    const isLowStock: boolean = stock > 0 && stock <= 5;

    const stockClass: string = isOutOfStock
        ? 'product-row__stock--out'
        : isLowStock
          ? 'product-row__stock--low'
          : 'product-row__stock--in';

    const stockLabel: string = isOutOfStock
        ? 'Out of stock'
        : isLowStock
          ? `${stock} left`
          : `${stock} in stock`;

    return (
        <article
            className={`product-row ${isOutOfStock ? 'product-row--out-of-stock' : ''}`}
            data-product-id={productId}
        >
            <div className="product-row__media">
                <img
                    className="product-row__image"
                    src={image}
                    alt={`${productName} - ${category}`}
                    loading="lazy"
                />
                {hasDiscount && (
                    <span className="product-row__badge">-{discount}%</span>
                )}
            </div>

            <div className="product-row__details">
                <div className="product-row__meta">
                    <span className="product-row__category">{productId}</span>
                    <span className="product-row__sku">#{category}</span>
                </div>

                <h3 className="product-row__title" title={productName}>
                    {productName}
                </h3>

                <span className={`product-row__stock ${stockClass}`}>
                    {stockLabel}
                </span>
            </div>

            <div className="product-row__pricing">
                {hasDiscount && (
                    <del className="product-row__old-price">
                        ${price.toFixed(2)}
                    </del>
                )}
                <strong className="product-row__price">${finalPrice}</strong>
            </div>

            <div className="product-row__actions">
                <button
                    type="button"
                    className="product-row__btn product-row__btn--update"
                    onClick={() => onUpdate?.(productId)}
                >
                    Update
                </button>
                <button
                    type="button"
                    className="product-row__btn product-row__btn--delete"
                    onClick={() => onDelete?.(productId)}
                >
                    Delete
                </button>
            </div>
        </article>
    );
}
