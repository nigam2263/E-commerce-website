import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, } from 'react-router-dom';
import Home  from   './components/Home';
import Header  from   './components/Header';
import Footer  from   './components/Footer';
import Contect  from   './components/Contect';
import About  from   './components/About';
import Login  from   './components/Login';
import Signup  from   './components/Signup';
import Product from   './components/Product';

import './index.css';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  

  <BrowserRouter>
      <Routes>
    <Route path="/" element={<Header />}>
    <Route index element={<Home />} />
    <Route path="/contect" element={<Contect />} />
    <Route path="/about" element={<About/>} />
    <Route path="/login" element={<Login/>} />
    <Route path="/signup" element={<Signup/>} />
    <Route path="/product" element={<Product/>} />

        </Route>
      </Routes>

 <Footer/>

    </BrowserRouter>

);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
