
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';


import Hero from  './components/Hero';
import Faq from './components/Faq';
import Bloque2 from  './components/Bloque2';
import Slidemed from  './components/Slidemed';






function App() {
  return (
    <Router>
      <Routes>
        <Route 
          path="/" 
          element={
            <>
              
             
              <Hero />
              <Bloque2 />
              <Slidemed />
              <Faq />
              
          
            </>
          } 
        />
        {/* Otras rutas si querés */}
      </Routes>
    </Router>
  );
}


export default App;
