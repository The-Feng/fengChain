import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { blockchainAPI, Account } from '../services/api';
import './AccountInfo.css';

const AccountInfo: React.FC = () => {
  const { address } = useParams<{ address: string }>();
  const [account, setAccount] = useState<Account | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAccount = async () => {
      if (!address) {
        setLoading(false);
        return;
      }

      try {
        const accountData = await blockchainAPI.getAccount(address);
        setAccount(accountData);
        setError(null);
      } catch (err: any) {
        setError(err.message || '获取账户信息失败');
      } finally {
        setLoading(false);
      }
    };

    fetchAccount();
    const interval = setInterval(fetchAccount, 10000);

    return () => clearInterval(interval);
  }, [address]);

  if (loading) {
    return <div className="loading">加载中...</div>;
  }

  if (error) {
    return <div className="error">错误: {error}</div>;
  }

  if (!account) {
    return (
      <div className="card">
        <div className="error">未找到账户</div>
      </div>
    );
  }

  return (
    <div className="account-info">
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">账户信息</h2>
        </div>
        <div className="account-details">
          <div className="detail-item">
            <span className="detail-label">地址</span>
            <span className="detail-value address">{account.address}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">账户号</span>
            <span className="detail-value">{account.account_number}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">序列号</span>
            <span className="detail-value">{account.sequence}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">余额</span>
            <div className="balances">
              {account.balances.length > 0 ? (
                account.balances.map((balance, index) => (
                  <div key={index} className="balance-item">
                    <span className="balance-amount">
                      {(parseInt(balance.amount) / 1000000).toFixed(6)}
                    </span>
                    <span className="balance-denom">{balance.denom}</span>
                  </div>
                ))
              ) : (
                <span className="no-balance">0 newfeng</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountInfo;
