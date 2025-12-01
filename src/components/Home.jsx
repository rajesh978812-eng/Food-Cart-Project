import { useState } from 'react'
import products from "../assets/products.json";
import { Product } from "./Product";
import "./Home.css";
export const Home = () => {
  const [items] = useState(products);
  return (
    <div className='product-container'>
      {items.map((product) => (
        <Product key={product.id} product={product}/>
       ))}
    </div>
  );
};
