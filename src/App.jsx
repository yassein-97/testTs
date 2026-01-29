import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import MealDetails from './pages/MealDetails'
import Layout from './components/Layout'

function App() {

  const router = createBrowserRouter([
    {path:"",element:<Layout/>,children:[
      {path:"",element:<Home/>},
      {path:"home",element:<Home/>},
      {path:"category/:catName",element:<Home/>},
      {path:"mealdetails/:mealId",element:<MealDetails/>},
    ]},
  ])

  return (
    <>
      <RouterProvider router = {router}></RouterProvider>
    </>
  )
}

export default App
