import React, { useState, useEffect } from 'react';
import { blockchainAPI, Validator } from '../services/api';
import { config } from '../config';
import './Staking.css';

const Staking: React.FC = () => {
  const [validators, setValidators] = useState<Validator[]>([]);
  const [selectedValidator, setSelectedValidator] = useState<string>('');
  const [delegatorAddress, setDelegatorAddress] = useState('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    const fetchValidators = async () => {
      try {
        setFetching(true);
        setError(null);
        const validatorsList = await blockchainAPI.getValidators();
        setValidators(validatorsList);
        if (validatorsList.length > 0 && !selectedValidator) {
          setSelectedValidator(validatorsList[0].operator_address);
        }
      } catch (err: any) {
        console.error('获取验证者失败:', err);
        setError(err.message || '获取验证者失败');
        setValidators([]);
      } finally {
        setFetching(false);
      }
    };

    fetchValidators();
    // 只在组件挂载时执行一次，移除 selectedValidator 依赖避免无限循环
  }, []);

  const handleStake = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      if (!delegatorAddress || !selectedValidator || !amount) {
        throw new Error('请填写所有字段');
      }

      const command = `./build/newfengchaind tx staking delegate ${selectedValidator} ${amount}${config.denom} --chain-id ${config.chainId} --keyring-backend test --from ${delegatorAddress} --gas auto -y`;
      
      setSuccess(`请在终端执行以下命令完成质押（挖矿）：\n\n${command}`);
      
    } catch (err: any) {
      setError(err.message || '质押失败');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="staking">
        <div className="card">
          <div className="loading">加载验证者中...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="staking">
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">质押（挖矿）</h2>
        </div>
        <p className="description">
          通过质押代币给验证者来参与网络共识并获得奖励
        </p>

        {error && !validators.length && (
          <div className="alert alert-error" style={{ marginBottom: '24px' }}>
            错误: {error}
          </div>
        )}

        <div className="validators-section">
          <h3>可用验证者</h3>
          {validators.length === 0 ? (
            <div className="alert alert-error">暂无可用验证者</div>
          ) : (
            <div className="validators-grid">
              {validators.map((validator) => (
              <div
                key={validator.operator_address}
                className={`validator-card ${selectedValidator === validator.operator_address ? 'selected' : ''}`}
                onClick={() => setSelectedValidator(validator.operator_address)}
              >
                <div className="validator-header">
                  <div className="validator-moniker">{validator.moniker || 'Unknown Validator'}</div>
                  <span className={`badge badge-${validator.status?.toLowerCase().replace('bond_status_', '') || 'unknown'}`}>
                    {validator.status?.replace('BOND_STATUS_', '') || validator.status || 'UNKNOWN'}
                  </span>
                </div>
                <div className="validator-address">{validator.operator_address}</div>
                <div className="validator-stats">
                  <div className="stat">
                    <span className="stat-label">代币:</span>
                    <span className="stat-value">{(parseInt(validator.tokens) / 1000000).toFixed(2)}M</span>
                  </div>
                  <div className="stat">
                    <span className="stat-label">佣金:</span>
                    <span className="stat-value">
                      {validator.commission?.rate 
                        ? (parseFloat(validator.commission.rate) * 100).toFixed(2) + '%'
                        : '0.00%'}
                    </span>
                  </div>
                </div>
              </div>
              ))}
            </div>
          )}
        </div>

        <form onSubmit={handleStake} className="staking-form">
          <div className="form-group">
            <label>质押地址</label>
            <input
              type="text"
              value={delegatorAddress}
              onChange={(e) => setDelegatorAddress(e.target.value)}
              placeholder="newfeng1..."
              className="input"
              required
            />
          </div>
          <div className="form-group">
            <label>选择的验证者</label>
            <input
              type="text"
              value={selectedValidator}
              readOnly
              className="input readonly"
            />
          </div>
          <div className="form-group">
            <label>质押金额</label>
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
          <button type="submit" disabled={loading || !selectedValidator} className="btn btn-primary">
            {loading ? '处理中...' : '生成质押命令'}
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

export default Staking;
