import React from "react";
import Counter from "./counter"
import BgChanger from "./BgChanger"
import InputHandler from "./InputHandler";
import {Routes,Route} from 'react-router-dom'
import Navbar from "./Navbar";

function App() {
  return (
    <div>
      <Navbar />
      <h1>MainComponent</h1>
      
      <Routes>
      <Route path="/Counter" element={<Counter />} />
      <Route path="/BgChanger" element={<BgChanger />} />
      <Route path="/InputHandler" element={<InputHandler />} />
      </Routes>
    </div>
    
  )
}
export default App