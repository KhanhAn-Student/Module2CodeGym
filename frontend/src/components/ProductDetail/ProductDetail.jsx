import React from 'react';
import './ProductDetail.css';

const ProductDetail = ({ product, onClose }) => {
    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <h3>Chi tiết sản phẩm</h3>
                </div>
                <div className="product-detail-body">
                    <h2 className="detail-name">Tên sản phẩm: {product.name}</h2>
                    <p className="detail-info">Mô tả: {product.description}</p>
                    <p className="detail-info">Giá: {product.price.toLocaleString('vi-VN')} VND</p>
                    <div className="modal-actions">
                        <button className="back-btn" onClick={onClose}>Trở lại</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
