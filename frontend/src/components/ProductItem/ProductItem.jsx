import React from 'react';
import './ProductItem.css';

const ProductItem = ({ product, index, onDelete, onViewDetail, onEdit }) => {
    return (
        <tr className="product-row">
            <td className="cell-id">{index}</td>
            <td className="cell-name">
                <a
                    href="#"
                    onClick={(e) => {
                        e.preventDefault();
                        onViewDetail(product);
                    }}
                >
                    {product.name}
                </a>
            </td>
            <td className="cell-desc">{product.description}</td>
            <td className="cell-price">{Number(product.price).toLocaleString('vi-VN')}</td>
            <td className="cell-actions">
                <button className="del-btn" onClick={() => onDelete(product.id)}>Xoá</button>
                <button className="edit-btn" onClick={() => onEdit(product.id ? product : { ...product, id: index })}>Sửa</button>
            </td>
        </tr>
    );
};

export default ProductItem;
