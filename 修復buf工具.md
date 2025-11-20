# 修復 buf 工具問題

## 問題

運行 `ignite chain serve` 時出現錯誤：
```
no required module provides package github.com/bufbuild/buf/cmd/buf
```

## 解決方案

### 1. 安裝 buf 工具

```bash
go1.24.10 install github.com/bufbuild/buf/cmd/buf@latest
```

### 2. 確保 buf 在 PATH 中

```bash
# 檢查 GOPATH
go env GOPATH

# 將 GOPATH/bin 添加到 PATH
export PATH=$(go env GOPATH)/bin:$PATH

# 驗證安裝
buf --version
```

### 3. 永久添加到 PATH（可選）

將以下行添加到 `~/.zshrc` 或 `~/.bash_profile`：

```bash
export PATH=$(go env GOPATH)/bin:$PATH
```

然後重新加載：
```bash
source ~/.zshrc  # 或 source ~/.bash_profile
```

### 4. 重新運行 Ignite

```bash
cd /Users/gjf/Desktop/project/jcyd-34/NewFengChain
ignite chain serve
```

## 替代方案：直接啟動鏈

如果 Ignite 仍有問題，可以直接啟動鏈：

```bash
# 1. 創建驗證者密鑰（如果還沒有）
./build/newfengchaind keys add validator --keyring-backend test

# 2. 添加創世賬戶
VALIDATOR_ADDRESS=$(./build/newfengchaind keys show validator -a --keyring-backend test)
./build/newfengchaind genesis add-genesis-account $VALIDATOR_ADDRESS 1000000000000newfeng --keyring-backend test

# 3. 創建創世交易
./build/newfengchaind genesis gentx validator 1000000newfeng --chain-id newfengchain-1 --keyring-backend test

# 4. 收集創世交易
./build/newfengchaind genesis collect-gentxs

# 5. 啟動鏈
./build/newfengchaind start
```

