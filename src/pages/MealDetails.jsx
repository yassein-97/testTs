import React, { useEffect, useState } from "react";
import img from "../assets/test.jpg";
import axios from "axios";
import { useParams } from "react-router-dom";

export default function MealDetails() {
  const { mealId } = useParams();

  let [meal, setMeal] = useState(null);

  function collectIngredients(meal) {
    const list = [];

    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];

      if (ingredient && ingredient.trim() !== "") {
        list.push({ ingredient, measure });
      }
    }

    return list;
  }

  async function getMealDetails() {
    let { data } = await axios.get(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`
    );
    console.log(data.meals);
    setMeal(data.meals[0]);
  }

  useEffect(() => {
    getMealDetails();
  }, [mealId]);

  //   useEffect(()=>{},[meal])

  if (!meal) {
    return <p className="p-10">Loading...</p>;
  }

  return (
    <>
      {/* {console.log(meal.strMeal)} */}
      <section className="p-10 min-h-screen bg-rose-50">
        <div className="flex flex-wrap md:flex-row flex-col">
          <h1 className="w-full ms-5 text-5xl font-bold">{meal.strMeal}</h1>
          <div className="flex-4 p-5">
            <div>
              
              <img
                src={meal.strMealThumb}
                className="w-full"
                alt={meal.strMeal}
              />
              <button>
                <i className="fa-brands fa-youtube"></i> Youtube
              </button>
              <button>
                <i className="fa-solid fa-globe"></i> source
              </button>
            </div>
          </div>
          <div className="flex-4 p-5">
            <div>
              <p>{meal.strInstructions}</p>
            </div>
          </div>
          <div className="flex-4  p-5">
            <div className=" bg-white rounded-2xl p-4">
              <h3>Ingredients</h3>
              <ul className="space-y-4">
                {collectIngredients(meal).map((item, index) => (
                  <li
                    key={index}
                    className="flex justify-between items-center p-2 rounded-lg"
                  >
                    <span>{item.ingredient}</span>
                    <span>{item.measure}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
