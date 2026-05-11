import React,{useState} from 'react';
import ProductList from '../products/ProductList.jsx';

function FilterByPrice({ productList = [] }) {

  const [curPrice, setCurPrice] = useState('');
  const [isFiltering, setIsFiltering] = useState(false);

  const handelChange = (e) =>{
      setCurPrice(e.target.value);
      setIsFiltering(true);
      };


  const filteredProducts = isFiltering ? productList.filter((p) => {

    if (curPrice === '' || curPrice === 'All') {
      return true;
    }

    if (curPrice === 'Free') {
      return p.price == 0 || p.price == null;
    }

    if (curPrice === '1-50') {
      return p.price >= 1 && p.price <= 50;
    }

    if (curPrice === '50-200') {
      return p.price > 50 && p.price <= 200;
    }

    if (curPrice === 'Above 200') {
      return p.price > 200;
    }

    return true;
  }): productList;

    return (
         <div>
              <label className='form-label text-light m-1 fs-3' htmlFor="selectPriceRange">Filter by price range: </label>
              <select
                 id="selectPriceRange"
                 value={curPrice}
                 className='form-control-lg'
                 onChange= {handelChange}
                 >
                <option value="" disabled>choose price range to filter by</option>
                <option value="All">All</option>
                <option value="Free">Free</option>
                <option value="1-50">1-50</option>
                <option value="50-200">50-200</option>
                <option value="Above 200">Above 200</option>
             </select>

             {isFiltering && (
                 <ProductList productList={filteredProducts} />
                 )
             }

         </div>
         );

}

export default FilterByPrice;