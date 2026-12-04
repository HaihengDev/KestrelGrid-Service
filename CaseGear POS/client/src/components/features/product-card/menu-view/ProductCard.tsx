import type { ReactElement } from 'react';
import type { IProduct } from '../../../../types/product.interface.ts';
import './style.css';

export default function ProductCard({
    productId,
    productName,
    image,
    stock,
    price,
    discount,
    category,
}: IProduct): ReactElement {
    const hasDiscount: boolean = discount > 0;
    const newPrice: number = hasDiscount
        ? Number((price - (price * discount) / 100).toFixed(2))
        : price;

    const isOutOfStock: boolean = stock <= 0;
    const isLowStock: boolean = stock > 0 && stock <= 5;
    const stockStateClass: string = isOutOfStock
        ? 'product-card__stock-value--out'
        : isLowStock
          ? 'product-card__stock-value--low'
          : 'product-card__stock-value--in';

    return (
        <figure className="product-card" data-product-id={productId}>
            <div className="product-card__media">
                <img
                    className="product-card__image"
                    src={image}
                    alt={`${productName} - ${category}`}
                    aria-label="product-image"
                />

                {hasDiscount && (
                    <span className="product-card__discount-badge">
                        -{discount}%
                    </span>
                )}
            </div>

            <div className="product-card__body">
                <span className="product-card__category">{productId}</span>
                <h3 className="product-card__title">{productName}</h3>

                <section className="product-card__stock-wrapper">
                    <span className="product-card__stock-label">Stock:</span>
                    <span
                        className={`product-card__stock-value ${stockStateClass}`}
                    >
                        {isOutOfStock ? 'Out of stock' : `${stock} left`}
                    </span>
                </section>

                <section className="product-card__price-wrapper">
                    <span className="product-card__price-label">Price:</span>
                    {hasDiscount ? (
                        <div className="product-card__price-group">
                            <del className="product-card__old-price">
                                ${price}
                            </del>
                            <b className="product-card__new-price">
                                ${newPrice}
                            </b>
                        </div>
                    ) : (
                        <div className="product-card__price-group">
                            <b className="product-card__new-price">${price}</b>
                        </div>
                    )}
                </section>
            </div>
        </figure>
    );
}
