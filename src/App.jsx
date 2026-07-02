import React from 'react'
import Header from './components/Header'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import ProductDetails from './components/Home/ProductDetails'
import ErrorPage from './pages/ErrorPage'
import Contact from './pages/Contact'
import  CartContext  from './context/CartContext'
import Wishlist from './pages/Wishlist'
import Cart from './pages/Cart'
const App = () => {
  return (
    <>
    <CartContext>
        <Header/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/product/:id' element={<ProductDetails/>}/>
          <Route path='*' element={<ErrorPage/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/wishlist' element={<Wishlist/>}/>
          <Route path='/cart' element={<Cart/>}/>
        </Routes>
      </CartContext>  
    </>
  )
}

export default App