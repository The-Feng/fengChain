# NewFengChain

NewFengChain 是一個使用 Cosmos SDK 和 Ignite CLI 構建的區塊鏈項目。

## 項目狀態

✅ **構建成功** - 項目已成功使用 Ignite CLI 生成並構建

## 技術棧

- **Cosmos SDK**: v0.53.4
- **CometBFT**: v0.38.19
- **Go**: 1.24.10（通過 GOTOOLCHAIN 自動下載）
- **Ignite CLI**: v29.6.1-dev

## 快速開始

### 構建項目

```bash
# 使用 Go 1.24.10 構建
go1.24.10 build -o build/newfengchaind ./cmd/NewFengChaind

# 或使用 Makefile（需要設置 GOTOOLCHAIN=auto）
export GOTOOLCHAIN=auto
make install
```

### 初始化鏈

```bash
./build/newfengchaind init mynode --chain-id newfengchain-1
```

### 啟動鏈

```bash
./build/newfengchaind start
```

### 使用 Ignite CLI 開發

```bash
# 啟動開發環境（自動構建、初始化和啟動）
ignite chain serve
```

## 項目結構

```
NewFengChain/
├── app/              # 應用程序核心邏輯
├── cmd/              # 命令行工具
├── proto/            # Protocol Buffers 定義
├── testutil/         # 測試工具
└── docs/             # 文檔
```

## 功能需求

根據原始需求，項目需要實現以下功能：

1. ✅ **代幣生成** - 使用 Cosmos SDK 的 bank 模塊
2. ✅ **用戶創建** - 使用 Cosmos SDK 的 auth 模塊
3. ✅ **代幣轉賬** - 使用 Cosmos SDK 的 bank 模塊
4. ✅ **驗證者（礦工）** - 使用 Cosmos SDK 的 staking 模塊
5. ⏳ **區塊鏈瀏覽器** - 需要額外開發

## 下一步

1. 添加自定義模塊（如果需要）
2. 開發區塊鏈瀏覽器前端
3. 配置測試網絡
4. 部署主網

## 參考文檔

- [Ignite CLI 文檔](https://docs.ignite.com)
- [Cosmos SDK 文檔](https://docs.cosmos.network)
- [Ignite CLI GitHub](https://github.com/ignite/cli)
