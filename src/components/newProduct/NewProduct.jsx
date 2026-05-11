import React, { useState } from 'react';
import ProductForm from './ProductForm';
import ProductList from '../products/ProductList.jsx';
import FilterByCategory from '../filters/FilterByCategory.jsx';
import FilterByPrice from  '../filters/FilterByPrice.jsx';
import CategoryChartBar from'../chart/CategoryChartBar.jsx';


function NewProduct(){
      const [productList, setProductList] = useState([]);

    return(
        <div className='container container-fluid d-flex flex-column text-center'>
        <h1 className='text-light my-4'>Add new product</h1>
            <ProductForm productList={productList}
            setProductList={setProductList}
            />
            <ProductList productList={productList} />
            <FilterByCategory productList={productList}/>
            <FilterByPrice productList={productList} />
            <CategoryChartBar  productList={productList} />


        </div>
        );
    }

export default NewProduct;