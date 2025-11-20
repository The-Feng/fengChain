import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SearchBar.css';

const SearchBar: React.FC = () => {
  const [searchValue, setSearchValue] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const value = searchValue.trim();
    
    if (!value) return;

    // 判断是地址还是区块高度
    if (value.startsWith('newfeng')) {
      // 地址
      navigate(`/account/${value}`);
    } else if (/^\d+$/.test(value)) {
      // 区块高度
      navigate(`/block/${value}`);
    } else {
      // 可能是交易哈希
      alert('请输入有效的地址或区块高度');
    }
    
    setSearchValue('');
  };

  return (
    <div className="search-bar-container">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          className="search-input"
          placeholder="搜索地址、区块高度或交易哈希..."
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />
        <button type="submit" className="search-button">
          <span className="search-icon">🔍</span>
          搜索
        </button>
      </form>
    </div>
  );
};

export default SearchBar;

