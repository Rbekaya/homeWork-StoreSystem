import React from 'react';

function ProductList({ productList }) {
    return (
        <div className="product-list">
            <h3>Products List</h3>

            {productList.length === 0 ?   (
                <p>No products yet...</p>
            ) : (
                productList.map((product, index) => (
                    <div key={index} className="product-card">
                        <h4>{product.productName}</h4>
                        <p>Category: {product.category}</p>
                        <p>Price: {product.price} ₪</p>
                    </div>
                ))
            )}
        </div>
    );
}

export default ProductList;