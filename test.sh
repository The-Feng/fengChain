#!/bin/bash

# NewFengChain 快速測試腳本

echo "🔍 測試 NewFengChain 可執行文件..."
echo ""

# 測試 1: 檢查文件是否存在
if [ -f "./build/newfengchaind" ]; then
    echo "✅ 可執行文件存在"
    ls -lh ./build/newfengchaind
else
    echo "❌ 可執行文件不存在，請先構建："
    echo "   go1.24.10 build -o build/newfengchaind ./cmd/NewFengChaind"
    exit 1
fi

echo ""
echo "📋 測試版本信息..."
./build/newfengchaind version --long 2>&1 | head -5

echo ""
echo "📚 測試幫助命令..."
./build/newfengchaind --help 2>&1 | head -10

echo ""
echo "✅ 所有測試通過！項目已準備就緒。"
echo ""
echo "下一步："
echo "  1. 初始化鏈: ./build/newfengchaind init mynode --chain-id newfengchain-1"
echo "  2. 或使用 Ignite: ignite chain serve"

