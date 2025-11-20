import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { blockchainAPI, Block } from '../services/api';
import './BlockDetail.css';

const BlockDetail: React.FC = () => {
  const { height } = useParams<{ height: string }>();
  const [block, setBlock] = useState<Block | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBlock = async () => {
      if (!height) return;

      try {
        const blockData = await blockchainAPI.getBlock(parseInt(height));
        setBlock(blockData);
        setError(null);
      } catch (err: any) {
        setError(err.message || '获取区块详情失败');
      } finally {
        setLoading(false);
      }
    };

    fetchBlock();
  }, [height]);

  if (loading) {
    return <div className="loading">加载中...</div>;
  }

  if (error) {
    return <div className="error">错误: {error}</div>;
  }

  if (!block) {
    return <div className="error">区块不存在</div>;
  }

  return (
    <div className="block-detail">
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">区块详情</h2>
          <Link to="/blocks" className="btn btn-secondary">
            返回区块列表
          </Link>
        </div>
        <div className="detail-content">
          <div className="detail-section">
            <div className="detail-item">
              <span className="detail-label">区块高度</span>
              <span className="detail-value">#{block.height}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">区块哈希</span>
              <span className="detail-value hash">{block.hash}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">时间</span>
              <span className="detail-value">
                {new Date(block.time).toLocaleString('zh-CN', { hour12: false })}
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">交易数</span>
              <span className="detail-value">{block.tx_count}</span>
            </div>
          </div>
        </div>
      </div>

      {parseInt(block.height) > 1 && (
        <div className="navigation-links">
          <Link 
            to={`/block/${parseInt(block.height) - 1}`} 
            className="btn btn-secondary"
          >
            ← 上一个区块
          </Link>
          <Link 
            to={`/block/${parseInt(block.height) + 1}`} 
            className="btn btn-secondary"
          >
            下一个区块 →
          </Link>
        </div>
      )}
    </div>
  );
};

export default BlockDetail;

