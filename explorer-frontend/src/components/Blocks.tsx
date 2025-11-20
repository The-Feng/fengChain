import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { blockchainAPI, Block } from '../services/api';
import './Blocks.css';

const Blocks: React.FC = () => {
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [latestHeight, setLatestHeight] = useState<number>(0);

  useEffect(() => {
    const fetchBlocks = async () => {
      try {
        const latest = await blockchainAPI.getLatestBlock();
        const height = parseInt(latest.height);
        setLatestHeight(height);
        
        // 获取最近 20 个区块
        const blockPromises = [];
        for (let i = 0; i < 20 && height - i > 0; i++) {
          blockPromises.push(blockchainAPI.getBlock(height - i));
        }
        
        const fetchedBlocks = await Promise.all(blockPromises);
        setBlocks(fetchedBlocks);
        setError(null);
      } catch (err: any) {
        setError(err.message || '获取区块失败');
      } finally {
        setLoading(false);
      }
    };

    fetchBlocks();
    const interval = setInterval(fetchBlocks, 10000);

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return <div className="loading">加载中...</div>;
  }

  if (error) {
    return <div className="error">错误: {error}</div>;
  }

  return (
    <div className="blocks">
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">最新区块</h2>
          <div className="block-count">共 {blocks.length} 个区块</div>
        </div>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>区块高度</th>
                <th>时间</th>
                <th>交易数</th>
                <th>哈希</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {blocks.map((block) => (
                <tr key={block.height}>
                  <td>
                    <Link to={`/block/${block.height}`} className="block-link">
                      #{block.height}
                    </Link>
                  </td>
                  <td>
                    <span className="time-text">
                      {new Date(block.time).toLocaleString('zh-CN', { hour12: false })}
                    </span>
                  </td>
                  <td>
                    <span className="tx-count">{block.tx_count}</span>
                  </td>
                  <td>
                    <span className="hash-text" title={block.hash}>
                      {block.hash.substring(0, 16)}...
                    </span>
                  </td>
                  <td>
                    <Link to={`/block/${block.height}`} className="btn btn-primary btn-sm">
                      查看详情
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Blocks;
