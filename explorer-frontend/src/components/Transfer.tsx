import React, { useState } from 'react';
import { config } from '../config';
import './Transfer.css';

const Transfer: React.FC = () => {
  const [fromAddress, setFromAddress] = useState('');
  const [toAddress, setToAddress] = useState('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleTransfer = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      if (!fromAddress || !toAddress || !amount) {
        throw new Error('请填写所有字段');
      }

      const command = `./build/newfengchaind tx bank send ${fromAddress} ${toAddress} ${amount}${config.denom} --chain-id ${config.chainId} --keyring-backend test --gas auto -y`;
      
      setSuccess(`请在终端执行以下命令完成转账：\n\n${command}`);
      
    } catch (err: any) {
      setError(err.message || '转账失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="transfer">
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">转账</h2>
        </div>
        <form onSubmit={handleTransfer} className="transfer-form">
          <div className="form-group">
            <label>发送地址</label>
            <input
              type="text"
              value={fromAddress}
              onChange={(e) => setFromAddress(e.target.value)}
              placeholder="newfeng1..."
              className="input"
              required
            />
          </div>
          <div className="form-group">
            <label>接收地址</label>
            <input
              type="text"
              value={toAddress}
              onChange={(e) => setToAddress(e.target.value)}
              placeholder="newfeng1..."
              className="input"
              required
            />
          </div>
          <div className="form-group">
            <label>金额</label>
            <div className="amount-input-wrapper">
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="1000"
                min="0"
                step="0.000001"
                className="input"
                required
              />
              <span className="denom">{config.denom}</span>
            </div>
          </div>
          <button type="submit" disabled={loading} className="btn btn-primary">
            {loading ? '处理中...' : '生成转账命令'}
          </button>
        </form>

        {error && <div className="alert alert-error">{error}</div>}
        {success && (
          <div className="alert alert-success">
            <pre>{success}</pre>
          </div>
        )}
      </div>
    </div>
  );
};

export default Transfer;
