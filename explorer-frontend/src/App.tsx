import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import './App.css';
import Dashboard from './components/Dashboard';
import Blocks from './components/Blocks';
import BlockDetail from './components/BlockDetail';
import Transfer from './components/Transfer';
import Staking from './components/Staking';
import AccountInfo from './components/AccountInfo';
import Validators from './components/Validators';
import SearchBar from './components/SearchBar';

function Navigation() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-icon">⛓</span>
          <span className="logo-text">NewFengChain Explorer</span>
        </Link>
        <div className="nav-menu">
          <Link 
            to="/" 
            className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}
          >
            概览
          </Link>
          <Link 
            to="/blocks" 
            className={location.pathname === '/blocks' ? 'nav-link active' : 'nav-link'}
          >
            区块
          </Link>
          <Link 
            to="/validators" 
            className={location.pathname === '/validators' ? 'nav-link active' : 'nav-link'}
          >
            验证者
          </Link>
          <Link 
            to="/transfer" 
            className={location.pathname === '/transfer' ? 'nav-link active' : 'nav-link'}
          >
            转账
          </Link>
          <Link 
            to="/staking" 
            className={location.pathname === '/staking' ? 'nav-link active' : 'nav-link'}
          >
            质押
          </Link>
        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        <div className="main-container">
          <div className="content-wrapper">
            <SearchBar />
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/blocks" element={<Blocks />} />
              <Route path="/block/:height" element={<BlockDetail />} />
              <Route path="/account/:address" element={<AccountInfo />} />
              <Route path="/validators" element={<Validators />} />
              <Route path="/transfer" element={<Transfer />} />
              <Route path="/staking" element={<Staking />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
