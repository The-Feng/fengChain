# 修复 API 连接问题

## 问题

前端无法连接到 REST API，错误：`ERR_CONNECTION_REFUSED`

## 原因

REST API 在配置文件中被禁用了：`enable = false`

## 解决方案

### 1. 启用 REST API

编辑配置文件 `~/.NewFengChain/config/app.toml`：

```toml
[api]

# Enable defines if the API server should be enabled.
enable = true  # 改为 true

# Swagger defines if swagger documentation should automatically be registered.
swagger = true

# Address defines the API server to listen on.
address = "tcp://0.0.0.0:1317"

# MaxOpenConnections defines the number of maximum open connections.
max-open-connections = 1000

# RPCReadTimeout defines the Tendermint RPC read timeout (in seconds).
rpc-read-timeout = 10

# RPCWriteTimeout defines the Tendermint RPC write timeout (in seconds).
rpc-write-timeout = 10

# RPCMaxBodyBytes defines the Tendermint RPC max body bytes.
rpc-max-body-bytes = 1000000

# EnableUnsafeCORS defines if CORS should be enabled (unsafe - use it at your own risk).
enabled-unsafe-cors = true  # 建议启用，允许前端跨域访问
```

### 2. 重启节点

```bash
# 停止当前节点（如果在运行）
pkill -f newfengchaind

# 重新启动
cd /Users/gjf/Desktop/project/jcyd-34/NewFengChain
./build/newfengchaind start
```

或使用 Ignite：

```bash
ignite chain serve
```

### 3. 验证 API 是否可用

```bash
curl http://localhost:1317/cosmos/base/tendermint/v1beta1/node_info
```

如果返回 JSON 数据，说明 API 已成功启用。

## 快速修复命令

```bash
# 启用 API
sed -i '' 's/^enable = false/enable = true/' ~/.NewFengChain/config/app.toml

# 启用 CORS（可选，但推荐）
sed -i '' 's/^enabled-unsafe-cors = false/enabled-unsafe-cors = true/' ~/.NewFengChain/config/app.toml

# 重启节点
pkill -f newfengchaind
cd /Users/gjf/Desktop/project/jcyd-34/NewFengChain
./build/newfengchaind start
```

## 验证

启动后，在浏览器中访问：

- REST API: http://localhost:1317/cosmos/base/tendermint/v1beta1/node_info
- 前端: http://localhost:3000

如果都能正常访问，说明问题已解决。

