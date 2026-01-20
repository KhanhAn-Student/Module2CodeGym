import React, { useState, useEffect } from 'react';
import ProductForm from '../ProductForm/ProductForm';
import ProductList from '../ProductList/ProductList';
import ProductDetail from '../ProductDetail/ProductDetail';
import './ProductManager.css';

const API_URL = 'http://localhost:8080/ThiCodeGym/backend/api.php';

const ProductManager = () => {
    const [products, setProducts] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [editingProduct, setEditingProduct] = useState(null);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await fetch(API_URL);
            const data = await response.json();
            setProducts(data);
        } catch (error) {
            console.error('Error fetching products:', error);
        }
    };

    const handleAddOrUpdate = async (productData) => {
        const action = editingProduct ? 'update' : 'create';
        const body = editingProduct ? { ...productData, id: editingProduct.id } : productData;

        try {
            const response = await fetch(`${API_URL}?action=${action}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            });
            if (response.ok) {
                fetchProducts();
                closeModal();
            } else {
                const errorData = await response.json();
                console.error(`Error ${action}ing product:`, errorData);
                alert(`Lỗi: ${errorData.error || 'Có lỗi xảy ra'}`);
            }
        } catch (error) {
            console.error(`Error ${action}ing product:`, error);
            alert('Có lỗi kết nối đến server!');
        }
    };

    const deleteProduct = async (id) => {
        if (!window.confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) return;

        try {
            const response = await fetch(`${API_URL}?action=delete`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id }),
            });
            if (response.ok) {
                fetchProducts();
            }
        } catch (error) {
            console.error('Error deleting product:', error);
        }
    };

    const openEditModal = (product) => {
        setEditingProduct(product);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingProduct(null);
    };

    const viewDetail = (product) => {
        setSelectedProduct(product);
    };

    const closeDetail = () => {
        setSelectedProduct(null);
    };

    return (
        <div className="product-manager">
            <div className="status-bar"></div>
            <div className="action-bar">
                <button className="add-new-btn" onClick={() => setIsModalOpen(true)}>Thêm mới</button>
            </div>

            <ProductList
                products={products}
                onDelete={deleteProduct}
                onViewDetail={viewDetail}
                onEdit={openEditModal}
            />

            {isModalOpen && (
                <ProductForm
                    onAdd={handleAddOrUpdate}
                    onClose={closeModal}
                    initialData={editingProduct}
                />
            )}

            {selectedProduct && (
                <ProductDetail
                    product={selectedProduct}
                    onClose={closeDetail}
                />
            )}
        </div>
    );
};

export default ProductManager;
