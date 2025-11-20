import React, { useState, useEffect } from 'react';
import { blockchainAPI, Validator } from '../services/api';
import './Validators.css';

const Validators: React.FC = () => {
  const [validators, setValidators] = useState<Validator[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchValidators = async () => {
      try {
        const validatorsList = await blockchainAPI.getValidators();
        setValidators(validatorsList);
        setError(null);
      } catch (err: any) {
        setError(err.message || '获取验证者失败');
      } finally {
        setLoading(false);
      }
    };

    fetchValidators();
    const interval = setInterval(fetchValidators, 30000);

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return <div className="loading">加载中...</div>;
  }

  if (error) {
    return <div className="error">错误: {error}</div>;
  }

  return (
    <div className="validators">
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">验证者列表</h2>
          <div className="validator-count">共 {validators.length} 个验证者</div>
        </div>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>验证者</th>
                <th>状态</th>
                <th>质押代币</th>
                <th>佣金率</th>
                <th>地址</th>
              </tr>
            </thead>
            <tbody>
              {validators.map((validator) => (
                <tr key={validator.operator_address}>
                  <td>
                    <div className="validator-name">
                      {validator.moniker || 'Unknown Validator'}
                    </div>
                  </td>
                  <td>
                    <span className={`badge badge-${validator.status?.toLowerCase().replace('bond_status_', '') || 'unknown'}`}>
                      {validator.status?.replace('BOND_STATUS_', '') || validator.status || 'UNKNOWN'}
                    </span>
                  </td>
                  <td>
                    <span className="tokens">
                      {(parseInt(validator.tokens) / 1000000).toFixed(2)}M
                    </span>
                  </td>
                  <td>
                    <span className="commission">
                      {validator.commission?.rate 
                        ? (parseFloat(validator.commission.rate) * 100).toFixed(2) + '%'
                        : '0.00%'}
                    </span>
                  </td>
                  <td>
                    <span className="address-text" title={validator.operator_address}>
                      {validator.operator_address.substring(0, 20)}...
                    </span>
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

export default Validators;
