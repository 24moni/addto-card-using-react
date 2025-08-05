import React from 'react';
import ProductCard from './ProductCard';

const products = [
  { id: 1, name: 'iPhone 14', price: 799 },
  { id: 2, name: 'MacBook Air', price: 1199 },
  { id: 3, name: 'AirPods Pro', price: 249 },
];

const ProductList = () => {
  return (
    <div>
      <h2>Products</h2>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;
