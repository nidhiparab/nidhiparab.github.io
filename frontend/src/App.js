import './App.css';
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import PortfolioPage from './pages/PortfolioPage';

const enableSecondBrain =
  process.env.REACT_APP_ENABLE_SECOND_BRAIN === 'true';

let SecondBrainRoute = null;
if (enableSecondBrain) {
  const SecondBrainPage = require('./pages/SecondBrainPage').default;
  SecondBrainRoute = (
    <Route path="/second-brain" element={<SecondBrainPage />} />
  );
}

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PortfolioPage />} />
          {SecondBrainRoute}
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
