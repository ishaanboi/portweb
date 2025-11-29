import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import CyberpunkPortfolio from './components/CyberpunkPortfolio';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<CyberpunkPortfolio />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
