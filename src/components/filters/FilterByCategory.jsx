import React,{useState} from 'react';

function FilterByCategory({productList}){

    const category = productList.category;

    const [category,setCategory] = useState('');

     const filteredProducts = category ? productList.filter(p => p.category === category)
          :productList;

    return (

        <div className="filteredByCategory">

            <h3>{productList.category}</h3>
            <ProductList productList={productList} />


        </div>
        );
    }

export default FilterByCategory;