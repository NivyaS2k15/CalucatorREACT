//  import React from 'react';
// import logo from './logo.svg';
//  import './App.css';
//  import Calculator from './Calculator/Calculator';


//  function App() {
//   return (
//     <div className="App">
//       <Calculator/>
//     </div>


 
    
//   );
// }

// export default App;


//new




import { useState } from 'react';

import ReactDOM from 'react-dom/client';

import { BrowserRouter, Route, Routes } from "react-router-dom";

import Home from './home/Home';

import Layout from './layout/Layout';
import NoPage from "./nopage/NoPage";

 

 

import React from 'react';

import Calculator from './Calculator/Calculator';

import './App.css';

 

 

const  App = () =>{

 

  return (

    <div>

      <BrowserRouter>

        <Routes>

          <Route path="/" element={<Layout />}>

            <Route index element={<Home />} />

            <Route path="calculator" element={<Calculator />} />
            <Route path="*" element={<NoPage />} />

           

          </Route>

        </Routes>

      </BrowserRouter>

    </div>

  )

 

};

// return (

  //   <div className="App">

  //     <Calculator />

  //   </div>

  // );

 

export default App;

 
