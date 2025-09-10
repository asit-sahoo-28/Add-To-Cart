import React, { useState } from 'react'
import "./Addtocart.css"
const recipesData = [
  {
    id: 1,
    name: "Vegetarian Stir-Fry",
    cuisine: "Asian",
    rating: 4.7,
    reviews: 26,
    image: "https://tse2.mm.bing.net/th/id/OIP.J5Uz0XPMaqWOfewcvtGjqgAAAA?pid=Api&P=0&h=180",
  },
  {
    id: 2,
    name: "Chocolate Chip Cookies",
    cuisine: "American",
    rating: 4.9,
    reviews: 13,
    image: "https://tse2.mm.bing.net/th/id/OIP.xDSFQ2HaDcE2s5wFAuW5mAHaFF?pid=Api&P=0&h=180",
  },
  {
    id: 3,
    name: "Pasta Carbonara",
    cuisine: "Italian",
    rating: 4.3,
    reviews: 42,
    image: "https://tse2.mm.bing.net/th/id/OIP.B9S9jeqqYC7G3SJPYXZzgQHaE8?pid=Api&P=0&h=180",
  },
  {
    id: 4,
    name: "Paneer Butter Masala",
    cuisine: "Indian",
    rating: 4.5,
    reviews: 35,
    image: "https://tse4.mm.bing.net/th/id/OIP.QaeQzTwArt9AcUnONgv13wHaJq?pid=Api&P=0&h=180",
  },
];



const Addtocart = () => {
    const [ratingFilter,setRatingFilter]=useState(4.0)
    const [cartCount,setCartCount]=useState(0);

  const filteredRecipes=recipesData.filter((recipe)=>recipe.rating>=ratingFilter);

  const averageRating=
        filteredRecipes.length >0 
        ?(
            filteredRecipes.reduce((sum,r)=>sum +r.rating,0)/filteredRecipes.length
        ).toFixed(2)
        :"0.00";
   
 const handleAddToCart=()=>{
    setCartCount(cartCount + 1);
 }


  return (
    <div className='App'>
        <h2>Recipe Explorer</h2>
        <div className="filtered-cart">
            <label>
                Filter by rating:{" "}
                <select value={ratingFilter} 
                onChange={(e)=>setRatingFilter(parseFloat(e.target.value))}
                >
            <option value={4.0}>4.0+</option>
            <option value={4.3}>4.3+</option>
            <option value={4.5}>4.5+</option>
            <option value={4.7}>4.7+</option>
            <option value={4.9}>4.9</option>

                </select>
            </label>
            <p>Cart Items:{cartCount}</p>
        </div>
        <h3>average Rating :{averageRating}({filteredRecipes.length} recipes)</h3>
        <div className="recepie-list">
            {filteredRecipes.map((recipe)=>(
                <div className="recipe-card" key={recipe.id}>
                    <img src={recipe.image} alt="" />
                    <h4>{recipe.name}</h4>
                    <p>Cusine:{recipe.cuisine}</p>
                    <p>Rating:{recipe.rating}({recipe.reviews} reviews)</p>
                    <button onClick={handleAddToCart}>Add To Cart</button>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Addtocart