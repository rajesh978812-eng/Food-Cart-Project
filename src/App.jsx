import './App.css'
import { Header } from './components/Header'
import { BrowserRouter, Routes, Route} from "react-router-dom";
import { Home } from './components/Home';
import { Viewcart } from './components/Viewcart';
import { useState} from 'react';
import { cartContext } from './components/cartContext';
import { PaymentSuccess } from "./components/PaymentSuccess";
function App() {
  const [cart,setCart]=useState([]);
  return (
    <cartContext.Provider value={{cart,setCart}}>
    <BrowserRouter>
      <Header cart={cart}/>
      <div className='container'>
       <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/Cart" element={<Viewcart/>}/>
        <Route path="/payment-success" element={<PaymentSuccess />} />
       </Routes>
      </div>
    </BrowserRouter>
    </cartContext.Provider>
  )
}

export default App
