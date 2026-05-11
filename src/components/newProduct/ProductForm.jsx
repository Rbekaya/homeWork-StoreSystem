import React,{useState} from 'react';

function ProductForm({productList,setProductList}) {

    const [productName,setProductName] = useState('');
    const [category,setCategory] = useState('');
    const [price,setPrice]= useState('');


    const handleCancelBtn = ()=>{
        setProductName("");
        setCategory("");
        setPrice("");
        }

    const handleAddProductBtn = (e)=>{
        e.preventDefault();

        const newProduct = {
           productName,
           category,
           price
        };

        setProductList([...productList,newProduct]);

    };

    return (
        <div>
            <form onSubmit={handleAddProductBtn} class="row g-3 border border-light border-2 rounded-pill" >
                <div className='mb-3'>
                    <label className='form-label text-light m-1 fw-semibold' htmlFor="productName">Product Name:</label>
                        <input
                        type="text"
                        id="productName"
                        className='form-control-lg'
                        value={productName}
                        onChange={(e) => setProductName(e.target.value)}
                        required
                        />
                </div>
                <div className='mb-3 fw-semibold'>
                    <label className='form-label text-light m-1' htmlFor="category">Category:</label>
                    <select
                        id="category"
                        value={category}
                        className='form-control-lg'
                        defaultValue= {""}
                        onChange= {(e) => setCategory(e.target.value)}
                        required
                    >
                        <option value="" disabled> please choose one option</option>
                        <option value="Clothing">Clothing</option>
                        <option value="Electronics">Electronics</option>
                        <option value="Books">Books</option>
                        <option value="Food">Food</option>
                    </select>
                </div>
                <div className='mb-3 fw-semibold'>
                    <label className='form-label text-light m-1' htmlFor="price">Price: </label>
                    <input
                        type="number"
                        id="price"
                        className='form-control-lg'
                        value={price}
                        min="0"
                        onChange={(e) => setPrice(e.target.value)}
                        required
                    />
                </div>
                <div className='d-flex justify-content-evenly mb-3'>
                    <button type="submit" className='btn btn-outline-light mx-4 fs-5 fw-semibold'>Add Product</button>
                    <button type="button" className='btn btn-outline-danger fs-5 fw-semibold' onClick ={handleCancelBtn} >Cancel</button>
                </div>
            </form>
        </div>
    );
}

export default ProductForm;