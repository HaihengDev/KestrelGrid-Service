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
    category
}: IProduct): ReactElement {
    // Calculate final price if a discount percentage exists
    const hasDiscount = discount && discount > 0;
    const finalPrice = hasDiscount
        ? (price - (price * discount) / 100).toFixed(2)
        : price.toFixed(2);

    const isOutOfStock = stock <= 0;

    return (
        <figure className={`product-card-list-view ${isOutOfStock ? 'out-of-stock' : ''}`}>
            <div className="product-image-wrapper">
                <img src={image} alt={`${productId} - ${productName} - ${category}`} loading="lazy" />
                {hasDiscount && (
                    <span className="badge-discount">-{discount}%</span>
                )}
            </div>

            <div className="product-details">
                <span className="product-category">{productId}</span>
                <h3 className="product-title" title={productName}>{productName}</h3>

                <div className="product-meta">
                    <span className={`stock-status ${isOutOfStock ? 'stock-empty' : 'stock-available'}`}>
                        {isOutOfStock ? 'Out of Stock' : `${stock} in stock`}
                    </span>
                </div>
            </div>

            <div className="product-pricing">
                {hasDiscount && (
                    <span className="original-price">${price.toFixed(2)}</span>
                )}
                <p className="final-price">${finalPrice}</p>
            </div>
        </figure>
    );
}