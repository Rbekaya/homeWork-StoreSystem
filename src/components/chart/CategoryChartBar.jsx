import React from 'react';

function ChartBarr({ productList = [] }) {

  const categories = {};

  productList.forEach((product) => {
    categories[product.category]
      ? categories[product.category]++
      : categories[product.category] = 1;
  });

  const values = Object.values(categories);
  const maxValue = Math.max(...values, 1);

  return (
    <>
      <h2 className='text-light m-3 border-bottom'>
        Products chart
      </h2>

      <div
        className="d-flex justify-content-center align-items-end gap-4 mt-4"
        style={{ height: '300px' }}
      >

        {Object.keys(categories).map((key) => {

          const height = (categories[key] / maxValue) * 250;

          return (
            <div
              key={key}
              className="d-flex flex-column align-items-center justify-content-end"
            >

              {/* BAR */}
              <div
                className="bg-success rounded shadow"
                style={{
                  width: '40px',
                  height: `${height}px`,
                  transition: '0.3s'
                }}
              />

              {/* LABEL */}
              <div className="text-light text-center mt-2 fs-5">
                {key}
              </div>

              <p className="text-light text-center">
                {categories[key]} products
              </p>

            </div>
          );
        })}

      </div>
    </>
  );
}

export default ChartBarr;