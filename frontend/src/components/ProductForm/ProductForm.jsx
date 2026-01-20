import React, { useState, useEffect } from 'react';
import './ProductForm.css';

const ProductForm = ({ onAdd, onClose, initialData }) => {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');

    useEffect(() => {
        if (initialData) {
            setName(initialData.name);
            setDescription(initialData.description);
            setPrice(initialData.price);
        }
    }, [initialData]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name || !price) return;

        onAdd({ name, description, price: Number(price) });
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <h3>{initialData ? 'Sửa sản phẩm' : 'Thêm sản phẩm'}</h3>
                </div>
                <form className="product-form-vertical" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Tên sản phẩm</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>Giá</label>
                        <input
                            type="number"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>Mô tả</label>
                        <textarea
                            rows="4"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        ></textarea>
                    </div>
                    <div className="modal-actions">
                        <button type="submit" className="submit-btn">{initialData ? 'Cập nhật' : 'Thêm'}</button>
                        <button type="button" className="cancel-btn" onClick={onClose}>Trở lại</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ProductForm;
