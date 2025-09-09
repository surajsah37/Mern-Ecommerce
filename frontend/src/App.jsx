import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Home from './Pages/Home'
import Collection from './pages/Collection';
import About from './Pages/About'
import Contact from './Pages/Contact'
import Product from './pages/product'
import Cart from './Pages/Cart'
import Login from './Pages/login'
import PlaceOrder from './pages/placeorder'
import Order from './pages/order'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import SearchBar from './Components/searchBar'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';





const App = () => {
  return (
    <div className='px-4 sm:px-[5pw] md:px-[7vw] lg:px-[9vw]'>
       <ToastContainer />
      <Navbar/>
       <SearchBar/>
      <Routes>
           <Route path='/' element={<Home/>} />

           <Route path='/collection' element={<Collection />} />


           <Route path='/about' element={<About/>} />
            <Route path='/contact' element={<Contact/>} />


            <Route path='/product/:productId' element={<Product />} />
            <Route path='/cart' element={<Cart/>} />
            <Route path='/login' element={<Login/>} />
            <Route path='/place-order' element={<PlaceOrder/>} />
            <Route path='/orders' element={<Order/>} />
      </Routes>
      <Footer/>
    </div>
  ) 
}

export default App
