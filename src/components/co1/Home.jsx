import React, { useEffect, useState } from "react";
import { fetchCategories } from "./api/mealdb";
import LoadingSpinner from "./LoadingSpinner";
function Home() {
  const [foods, setFoods] = useState([]);
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });
  const [categories, setcategories] = useState([]);
  const [loading,setLoading] = useState(true);
  useEffect(() => {
    fetch("https://food-api-six.vercel.app/foods")   // online API
      .then((res) => res.json())
      .then((data) => setFoods(data))
      .catch((err) => console.log("API Error:", err));
  }, []);
  useEffect(() => {
    fetchCategories()
      .then((res) => setcategories(res.data.categories))
      .catch((err) => console.log(err))
      .finally(()=>{
        setLoading(false);
      })
  }, []);
    if (loading) return <LoadingSpinner/>;
    
  const addToCart = (item) => {
    const newCart = [...cart, item];
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
    alert(item.name + " added to cart");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Food Items</h1>

      <a href="/cart">Go to Cart ({cart.length})</a>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "20px",
        marginTop: "20px"
      }}>
        {foods.map((food) => (
          <div key={food.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              borderRadius: "10px",
              textAlign: "center"
            }}
          >
            <img src={food.image} width="150" alt="food" />
            <h3>{food.name}</h3>
            <p>₹{food.price}</p>
            <button onClick={() => addToCart(food)}>
              Add to Cart
            </button>
          </div>
        ))}
         <div>
          {categories.map((cat) => (
            <a key={cat.idCategory}>
              <img src={cat.strCategoryThumb} alt={cat.strCategory} />
            </a>
          ))}
          </div>
      </div>
    </div>
  );
}

export default Home;
