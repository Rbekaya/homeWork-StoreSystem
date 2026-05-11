import React,{useState} from 'react';
import ProductList from '../products/ProductList.jsx';

function FilterByCategory({ productList = [] }){

    const [curCategory,setCurCategory] = useState('');
    const [isFiltering, setIsFiltering] = useState(false);

    const handelChange = (e) =>{
        setCurCategory(e.target.value);
        setIsFiltering(true);
    }

     const filteredProducts = curCategory ? productList.filter(p => p.category === curCategory)
          :productList;

    return (
        <div>
            <label className='form-label text-light m-1 fs-3' htmlFor="selectedCategory">Filter by category: </label>
            <select
                id="selectedCategory"
                value={curCategory}
                className='form-control-lg'
                onChange= {handelChange}
                >
                <option value="" disabled> choose category to filter by</option>
                <option value="Clothing">Clothing</option>
                <option value="Electronics">Electronics</option>
                <option value="Books">Books</option>
                <option value="Food">Food</option>
                </select>

                 {isFiltering && (
                     <ProductList productList={filteredProducts} />
                     )}
        </div>
        );
    }

export default FilterByCategory;