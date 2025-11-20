import axios from 'axios';
import { apiEndpoints } from '../config';

// 區塊鏈數據類型
export interface Block {
  height: string;
  hash: string;
  time: string;
  tx_count: number;
}

export interface Transaction {
  hash: string;
  height: string;
  time: string;
  messages: any[];
  fee: any;
}

export interface Account {
  address: string;
  balances: Balance[];
  account_number: string;
  sequence: string;
}

export interface Balance {
  denom: string;
  amount: string;
}

export interface Validator {
  operator_address: string;
  moniker: string;
  status: string;
  tokens: string;
  commission: {
    commission_rates?: {
      rate: string;
    };
    rate?: string; // 兼容旧格式
  };
  description?: {
    moniker?: string;
  };
}

// API 服務類
class BlockchainAPI {
  // 獲取節點信息
  async getNodeInfo() {
    const response = await axios.get(apiEndpoints.nodeInfo);
    return response.data;
  }

  // 獲取最新區塊
  async getLatestBlock() {
    const response = await axios.get(apiEndpoints.latestBlock);
    const block = response.data.block;
    return {
      height: block.header.height,
      hash: block.header.last_commit_hash || block.header.data_hash,
      time: block.header.time,
      tx_count: block.data?.txs?.length || 0,
    };
  }

  // 獲取特定區塊
  async getBlock(height: number): Promise<Block> {
    const response = await axios.get(apiEndpoints.block(height));
    const block = response.data.block;
    return {
      height: block.header.height,
      hash: block.header.last_commit_hash || block.header.data_hash,
      time: block.header.time,
      tx_count: block.data?.txs?.length || 0,
    };
  }

  // 獲取賬戶餘額
  async getBalances(address: string): Promise<Balance[]> {
    try {
      const response = await axios.get(apiEndpoints.balances(address));
      return response.data.balances || [];
    } catch (error: any) {
      if (error.response?.status === 404) {
        return [];
      }
      throw error;
    }
  }

  // 獲取賬戶信息
  async getAccount(address: string): Promise<Account | null> {
    try {
      const [accountResponse, balancesResponse] = await Promise.all([
        axios.get(apiEndpoints.account(address)),
        this.getBalances(address),
      ]);

      const account = accountResponse.data.account;
      return {
        address,
        balances: balancesResponse,
        account_number: account.account_number || '0',
        sequence: account.sequence || '0',
      };
    } catch (error: any) {
      if (error.response?.status === 404) {
        return null;
      }
      throw error;
    }
  }

  // 獲取所有驗證者
  async getValidators(): Promise<Validator[]> {
    try {
      const response = await axios.get(apiEndpoints.validators, {
        timeout: 10000, // 10秒超时
      });
      const validators = response.data.validators || [];
      
      // 處理驗證者數據，確保 moniker 和 commission 正確解析
      return validators.map((validator: any) => ({
        ...validator,
        moniker: validator.description?.moniker || validator.moniker || 'Unknown',
        commission: {
          ...validator.commission,
          rate: validator.commission?.commission_rates?.rate || validator.commission?.rate || '0',
        },
      }));
    } catch (error: any) {
      console.error('获取验证者列表失败:', error);
      throw new Error(error.response?.data?.message || error.message || '获取验证者失败');
    }
  }

  // 獲取特定驗證者
  async getValidator(address: string): Promise<Validator> {
    const response = await axios.get(apiEndpoints.validator(address));
    const validator = response.data.validator;
    
    // 處理驗證者數據，確保 moniker 和 commission 正確解析
    return {
      ...validator,
      moniker: validator.description?.moniker || validator.moniker || 'Unknown',
      commission: {
        ...validator.commission,
        rate: validator.commission?.commission_rates?.rate || validator.commission?.rate || '0',
      },
    };
  }

  // 獲取交易
  async getTx(hash: string): Promise<Transaction> {
    const response = await axios.get(apiEndpoints.tx(hash));
    const tx = response.data.tx_response;
    return {
      hash: tx.txhash,
      height: tx.height,
      time: tx.timestamp,
      messages: tx.tx.body.messages,
      fee: tx.tx.auth_info.fee,
    };
  }

  // 廣播交易（用於轉賬和質押）
  async broadcastTx(txBytes: string, mode: 'BROADCAST_MODE_SYNC' | 'BROADCAST_MODE_ASYNC' | 'BROADCAST_MODE_BLOCK' = 'BROADCAST_MODE_SYNC') {
    const response = await axios.post(
      `${apiEndpoints.txs}?mode=${mode}`,
      { tx_bytes: txBytes },
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
    return response.data;
  }
}

export const blockchainAPI = new BlockchainAPI();

