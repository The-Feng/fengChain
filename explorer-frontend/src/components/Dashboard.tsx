import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { blockchainAPI, Block } from '../services/api';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const [latestBlock, setLatestBlock] = useState<Block | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const block = await blockchainAPI.getLatestBlock();
        setLatestBlock(block);
        setError(null);
      } catch (err: any) {
        setError(err.message || '获取数据失败');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 5000);

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return <div className="loading">加载中...</div>;
  }

  if (error) {
    return <div className="error">错误: {error}</div>;
  }

  return (
    <div className="dashboard">
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">区块链概览</h2>
        </div>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-label">当前区块高度</div>
            <div className="stat-value">
              {latestBlock?.height || '0'}
            </div>
            {latestBlock && (
              <Link to={`/block/${latestBlock.height}`} className="stat-link">
                查看详情 →
              </Link>
            )}
          </div>
          <div className="stat-card">
            <div className="stat-label">最新区块时间</div>
            <div className="stat-value time">
              {latestBlock?.time 
                ? new Date(latestBlock.time).toLocaleString('zh-CN', { hour12: false })
                : 'N/A'}
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-label">区块交易数</div>
            <div className="stat-value">
              {latestBlock?.tx_count || 0}
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-label">区块哈希</div>
            <div className="stat-value hash">
              {latestBlock?.hash 
                ? `${latestBlock.hash.substring(0, 20)}...`
                : 'N/A'}
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">快速操作</h2>
        </div>
        <div className="quick-actions">
          <Link to="/blocks" className="action-card">
            <div className="action-icon">📦</div>
            <div className="action-title">浏览区块</div>
            <div className="action-desc">查看所有区块</div>
          </Link>
          <Link to="/validators" className="action-card">
            <div className="action-icon">⚡</div>
            <div className="action-title">验证者</div>
            <div className="action-desc">查看验证者列表</div>
          </Link>
          <Link to="/transfer" className="action-card">
            <div className="action-icon">💸</div>
            <div className="action-title">转账</div>
            <div className="action-desc">发送代币</div>
          </Link>
          <Link to="/staking" className="action-card">
            <div className="action-icon">⛏️</div>
            <div className="action-title">质押挖矿</div>
            <div className="action-desc">参与网络共识</div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
