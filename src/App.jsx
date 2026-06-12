import React from 'react';
import { BrowserRouter,Routes, Route} from 'react-router-dom';
import Navbar from './components/Navbar';
import Shop from './pages/Shop';
import './App.css';

function App() {
  return (
    <div>
      <BrowserRouter>
        {/* Navbar Routes ke bahar hai, isliye har page par dikhega */}
        <Navbar />
        
        {/* Routes ke andar URL ke hisaab se page badlenge */}
        <Routes>
          <Route path="/" element={<Shop />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;