import React, { useState } from 'react';

function ProductList({ productList = [] }) {

    const [isVisible, setIsVisible] = useState(true);

    const handelHideOrShowBtn = () => {
        setIsVisible(prev => !prev);
    };

    return (
        <div className='row justify-content-center'>

            <div className='d-flex justify-content-center align-items-center m-3'>
                <h3 className='text-light m-3 fs-2 border-bottom'>
                    Products List
                </h3>

                <button
                    type="button"
                    className='btn btn-outline-light fs-5 fw-semibold'
                    onClick={handelHideOrShowBtn}
                >
                    {isVisible ? 'hide list' : 'show list'}
                </button>
            </div>

            {isVisible && (
                productList.length === 0 ? (
                    <p className='text-light fs-5 text-center'>
                        No products available
                    </p>
                ) : (
                    productList.map((product,index) => (
                        <div
                            key={`${product.productName}-${index}`}
                            className='d-row border border-light border-4 rounded m-2 col-2'
                        >
                            <p className='text-light fs-5 mt-2'>
                                Product Name: {product.productName}
                            </p>
                            <p className='text-light fs-5'>
                                Category: {product.category}
                            </p>
                            <p className='text-light fs-5'>
                                Price: {product.price}₪
                            </p>
                        </div>
                    ))
                )
            )}
        </div>
    );
}

export default ProductList;