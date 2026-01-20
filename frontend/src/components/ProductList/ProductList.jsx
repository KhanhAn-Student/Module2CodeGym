import React from 'react';
import ProductItem from '../ProductItem/ProductItem';
import './ProductList.css';

const ProductList = ({ products, onDelete, onViewDetail, onEdit }) => {
    return (
        <div className="product-list-container">
            <table className="product-table">
                <thead>
                    <tr>
                        <th className="col-id">#</th>
                        <th className="col-name">Tên sản phẩm</th>
                        <th className="col-desc">Mô tả</th>
                        <th className="col-price">Giá</th>
                        <th className="col-actions"></th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((product, index) => (
                        <ProductItem
                            key={product.id}
                            product={product}
                            index={index + 1}
                            onDelete={onDelete}
                            onViewDetail={onViewDetail}
                            onEdit={onEdit}
                        />
                    ))}
                </tbody>
            </table>
            {products.length === 0 && (
                <div className="empty-list">Chưa có sản phẩm nào.</div>
            )}
        </div>
    );
};

export default ProductList;
