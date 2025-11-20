# REST API 使用示例

## API 端點

鏈的 REST API 運行在：`http://localhost:1317`

## 常用 API 查詢

### 1. 查詢鏈信息

```bash
# 節點信息
curl http://localhost:1317/cosmos/base/tendermint/v1beta1/node_info

# 同步狀態
curl http://localhost:1317/cosmos/base/tendermint/v1beta1/syncing

# 最新區塊
curl http://localhost:1317/cosmos/base/tendermint/v1beta1/blocks/latest
```

### 2. 查詢區塊

```bash
# 查詢特定高度的區塊
curl http://localhost:1317/cosmos/base/tendermint/v1beta1/blocks/1

# 查詢最新區塊
curl http://localhost:1317/cosmos/base/tendermint/v1beta1/blocks/latest
```

### 3. 查詢賬戶

```bash
# 查詢賬戶信息（替換 {address}）
curl http://localhost:1317/cosmos/auth/v1beta1/accounts/{address}

# 查詢賬戶餘額（替換 {address}）
curl http://localhost:1317/cosmos/bank/v1beta1/balances/{address}
```

### 4. 查詢驗證者

```bash
# 查詢所有驗證者
curl http://localhost:1317/cosmos/staking/v1beta1/validators

# 查詢特定驗證者（替換 {validator_addr}）
curl http://localhost:1317/cosmos/staking/v1beta1/validators/{validator_addr}
```

### 5. 查詢交易

```bash
# 查詢交易（替換 {hash}）
curl http://localhost:1317/cosmos/tx/v1beta1/txs/{hash}
```

## 使用 curl 的完整示例

```bash
# 獲取驗證者地址
VALIDATOR_ADDRESS=$(./build/newfengchaind keys show validator -a --keyring-backend test)

# 查詢餘額
curl http://localhost:1317/cosmos/bank/v1beta1/balances/$VALIDATOR_ADDRESS

# 查詢最新區塊高度
curl -s http://localhost:1317/cosmos/base/tendermint/v1beta1/blocks/latest | jq '.block.header.height'
```

## 使用 JavaScript/TypeScript

```javascript
// 查詢最新區塊高度
async function getLatestBlockHeight() {
  const response = await fetch('http://localhost:1317/cosmos/base/tendermint/v1beta1/blocks/latest');
  const data = await response.json();
  return data.block.header.height;
}

// 查詢賬戶餘額
async function getBalance(address) {
  const response = await fetch(`http://localhost:1317/cosmos/bank/v1beta1/balances/${address}`);
  const data = await response.json();
  return data.balances;
}

// 查詢驗證者
async function getValidators() {
  const response = await fetch('http://localhost:1317/cosmos/staking/v1beta1/validators');
  const data = await response.json();
  return data.validators;
}
```

## 使用 Python

```python
import requests

# 查詢最新區塊高度
def get_latest_block_height():
    response = requests.get('http://localhost:1317/cosmos/base/tendermint/v1beta1/blocks/latest')
    return response.json()['block']['header']['height']

# 查詢賬戶餘額
def get_balance(address):
    response = requests.get(f'http://localhost:1317/cosmos/bank/v1beta1/balances/{address}')
    return response.json()['balances']
```

## 區塊鏈瀏覽器開發

使用這些 API 端點，您可以輕鬆開發一個區塊鏈瀏覽器：

1. **顯示當前區塊高度** - 使用 `/blocks/latest`
2. **顯示區塊列表** - 使用 `/blocks/{height}`
3. **顯示交易** - 使用 `/txs/{hash}`
4. **顯示賬戶信息** - 使用 `/accounts/{address}` 和 `/balances/{address}`
5. **顯示驗證者** - 使用 `/validators`

