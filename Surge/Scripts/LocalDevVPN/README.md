# 侧载签名回环（LocalDevVPN/）

Surge 版 LocalDevVPN 模块，用于侧载签名回环（本地开发/调试用 IP Rewrite 回环）。

## 文件说明

| 文件 | 类型 | 用途 |
|------|------|------|
| `LocalDevVPN.sgmodule` | 模块 | 侧载签名回环：通过 `[IP Rewrite]` 把指定 IP（如 `10.7.0.1`）做 reflect 回环，用于本地设备联调 |

## 引用

- 模块：`https://raw.githubusercontent.com/CaoXiaoMann/XiaoMan/main/Surge/Scripts/LocalDevVPN/LocalDevVPN.sgmodule`

## 说明

- 核心规则：`10.7.0.1 = reflect`
- 仅在需要本地侧载/联调时启用，日常使用可关闭。
- 更新日期：2026-11-29
