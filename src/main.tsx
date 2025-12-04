
import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './styles/index.css'
import AppShell from './shell/AppShell'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Product from './pages/Product'
import CartPage from './pages/CartPage'
import Checkout from './pages/Checkout'
import Orders from './pages/Orders'
import About from './pages/About'
import FAQ from './pages/FAQ'
import Contact from './pages/Contact'
import Recipes from './pages/Recipes'
import RecipeDetail from './pages/RecipeDetail'
import NotFound from './pages/NotFound'
import OrderHistory from './pages/OrderHistory'
import AdminProducts from './pages/AdminProducts'

const router = createBrowserRouter([
  { path: '/', element: <AppShell />, children: [
    { index: true, element: <Home /> },
    { path: 'shop', element: <Shop /> },
    { path: 'product/:id', element: <Product /> },
    { path: 'cart', element: <CartPage /> },
    { path: 'checkout', element: <Checkout /> },
    { path: 'orders', element: <Orders /> },
    { path: 'history', element: <OrderHistory /> },
    { path: 'admin/products', element: <AdminProducts /> },
    { path: 'about', element: <About /> },
    { path: 'faq', element: <FAQ /> },
    { path: 'contact', element: <Contact /> },
    { path: 'recipes', element: <Recipes /> },
    { path: 'recipes/:slug', element: <RecipeDetail /> },
    { path: '*', element: <NotFound /> }
  ]}
])

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode><RouterProvider router={router} /></React.StrictMode>
)
