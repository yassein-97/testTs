import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { NavLink, useNavigate, useParams } from 'react-router-dom'
import test from '../assets/test.jpg';

export default function Home() {

  // const { catName } = useParams();
  const navigate = useNavigate();
  let [categories,setCategories] = useState([]);
  let [meals,setMeals] = useState([]);

  async function getAllMeals(categoryName){
    if(categoryName){
      let {data} = await axios.get(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoryName}`);
    // console.log(data.meals);
    setMeals(data.meals); 
    return ;
    }
    let {data} = await axios.get("https://www.themealdb.com/api/json/v1/1/search.php?s=");
    // console.log(data.meals);
    setMeals(data.meals); 
  }

  async function getAllCat(){
    let {data} = await axios.get("https://www.themealdb.com/api/json/v1/1/categories.php");
    // console.log(data.categories);
    setCategories(data.categories);
  }

  useEffect(()=>{
    getAllCat();
    getAllMeals();
  },[])


  return (
    <>
      <div className='bg-rose-50 min-h-screen p-5'>
      <h1 className="text-4xl font-bold bg-linear-to-r from-orange-400 via-[#ca1023c4] to-[#c90519] bg-clip-text text-transparent ">
        Learn, Cook, Eat Your Food 
      </h1>
      <div className='mt-5 '>
        <select className="block md:hidden w-full p-2 border rounded" onChange={(e)=>{getAllMeals(e.target.value)}}>
          <option>All</option>
          {categories.map((card) => (
            <option key={card.strCategory} value={card.strCategory} >
              {card.strCategory}
            </option>
          ))}
        </select>

        <ul className='hidden md:flex gap-y-6 gap-x-3 flex-wrap '> 
          <li><NavLink to="/" className='border-2 border-black/50 py-1 px-3 rounded-2xl hover:bg-white hover:shadow-gray-500 shadow-md duration-300 text-2xl mb-5'>All</NavLink></li>
          {categories.map(cat =><li key={cat.idCategory} ><NavLink onClick={(e)=>{getAllMeals(e.target.innerHTML)}} to={`/category/${cat.strCategory}`} className='border-2 border-black/50 py-1 px-3 rounded-2xl hover:bg-white hover:shadow-gray-500 shadow-md duration-300 text-2xl'>{cat.strCategory}</NavLink></li>
        )}
          </ul>
      </div>

      <div className='mt-30 flex flex-wrap '>
        {meals.map(meal=><div key={meal.idMeal} className='w-full md:w-1/4 px-3 py-10'>
            <div className='flex items-center flex-col gap-3 bg-white p-5 rounded-4xl hover:shadow-md shadow-gray-500 duration-300 hover:scale-105 group '>
              <img src={meal.strMealThumb} className='rounded-full w-50 m-auto -mt-20 group-hover:rotate-360 duration-300' alt={meal.strMeal} />
              <h2 className=''>{meal.strMeal}</h2>
              <button onClick={()=>{navigate(`/mealdetails/${meal.idMeal}`)}} className='bg-green-600 px-3 py-1 text-white rounded-2xl text-2xl'>View Recipe</button>
            </div>
          </div>)}
          
      </div>
      </div>
    </>
  )
}
