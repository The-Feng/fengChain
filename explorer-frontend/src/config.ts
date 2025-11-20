// 區塊鏈配置
export const config = {
  chainId: 'newfengchain-1',
  rpcUrl: 'http://localhost:26657',
  restUrl: 'http://localhost:1317',
  denom: 'newfeng',
  prefix: 'newfeng',
};

// API 端點
export const apiEndpoints = {
  nodeInfo: `${config.restUrl}/cosmos/base/tendermint/v1beta1/node_info`,
  latestBlock: `${config.restUrl}/cosmos/base/tendermint/v1beta1/blocks/latest`,
  block: (height: number) => `${config.restUrl}/cosmos/base/tendermint/v1beta1/blocks/${height}`,
  balances: (address: string) => `${config.restUrl}/cosmos/bank/v1beta1/balances/${address}`,
  account: (address: string) => `${config.restUrl}/cosmos/auth/v1beta1/accounts/${address}`,
  validators: `${config.restUrl}/cosmos/staking/v1beta1/validators`,
  validator: (address: string) => `${config.restUrl}/cosmos/staking/v1beta1/validators/${address}`,
  tx: (hash: string) => `${config.restUrl}/cosmos/tx/v1beta1/txs/${hash}`,
  txs: `${config.restUrl}/cosmos/tx/v1beta1/txs`,
};

