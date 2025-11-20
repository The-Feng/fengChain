# NewFengChain 快速開始指南

## ✅ 構建狀態

項目已成功構建！可執行文件位於：`build/newfengchaind`

## 快速開始

### 1. 初始化鏈

```bash
cd NewFengChain
./build/newfengchaind init mynode --chain-id newfengchain-1
```

### 2. 創建驗證者密鑰

```bash
./build/newfengchaind keys add validator --keyring-backend test
```

### 3. 添加創世賬戶

```bash
# 獲取驗證者地址
VALIDATOR_ADDRESS=$(./build/newfengchaind keys show validator -a --keyring-backend test)

# 添加創世賬戶並分配代幣
./build/newfengchaind genesis add-genesis-account $VALIDATOR_ADDRESS 1000000000000newfeng --keyring-backend test
```

### 4. 創建創世交易

```bash
./build/newfengchaind genesis gentx validator 1000000newfeng \
  --chain-id newfengchain-1 \
  --keyring-backend test
```

### 5. 收集創世交易

```bash
./build/newfengchaind genesis collect-gentxs
```

### 6. 啟動鏈

```bash
./build/newfengchaind start
```

## 使用 Ignite CLI 開發

如果您想使用 Ignite CLI 的開發模式（自動重載、熱更新等）：

```bash
ignite chain serve
```

這會自動：
- 安裝依賴
- 構建項目
- 初始化鏈
- 啟動節點

## 常用命令

### 查詢鏈狀態

```bash
# 查詢鏈信息
./build/newfengchaind query tendermint-validator-set

# 查詢賬戶餘額
./build/newfengchaind query bank balances <address>
```

### 創建交易

```bash
# 轉賬
./build/newfengchaind tx bank send <from> <to> 1000newfeng --chain-id newfengchain-1 --keyring-backend test
```

### 創建新賬戶

```bash
./build/newfengchaind keys add alice --keyring-backend test
```

## 注意事項

1. **Go 版本**：項目需要 Go 1.24.10。如果系統沒有，Go 會自動下載（通過 GOTOOLCHAIN=auto）

2. **構建命令**：使用 `go1.24.10 build` 或設置 `GOTOOLCHAIN=auto` 後使用 `go build`

3. **數據目錄**：默認數據目錄為 `~/.newfengchain`

## 下一步

- 開發自定義模塊
- 配置區塊鏈瀏覽器
- 設置測試網絡
- 部署主網
