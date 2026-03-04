import React from 'react';
import { Star } from 'lucide-react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    return (
        <div className="product-card">
            <div className="product-image-container">
                <img src={product.image} alt={product.title} className="product-image" />
                <button className="favorite-btn" aria-label="Favorilere Ekle">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                </button>
            </div>

            <div className="product-info">
                <div className="product-brand-title">
                    <span className="product-brand">{product.brand}</span>
                    <span className="product-title">{product.title}</span>
                </div>

                <div className="product-rating">
                    <Star className="star-icon" fill="var(--color-star)" color="var(--color-star)" size={12} />
                    <span className="rating-score">{product.rating}</span>
                    <span className="rating-count">({product.reviews})</span>
                </div>

                <div className="product-price-section">
                    {product.oldPrice && (
                        <div className="product-old-price">{product.oldPrice} TL</div>
                    )}
                    <div className="product-price">{product.price} TL</div>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
