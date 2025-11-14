import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Dashboard from './pages/Dashboard/Dashboard';
import MLSurprise from './pages/MLSurprise/MLSurprise';
import Backtest from './pages/Backtest/Backtest';
import TopPicks from './pages/TopPicks/TopPicks';
import Signals from './pages/Signals/Signals';
import StockDetail from './pages/StockDetail/StockDetail';
import './App.scss';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/ml-surprise" element={<MLSurprise />} />
          <Route path="/backtest" element={<Backtest />} />
          <Route path="/top-picks" element={<TopPicks />} />
          <Route path="/signals" element={<Signals />} />
          <Route path="/stocks/:symbol" element={<StockDetail />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
