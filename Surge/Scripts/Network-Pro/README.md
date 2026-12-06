# 网络诊断雷达（Network-Pro/）

Surge 版网络诊断雷达面板，移植自 Egern「Network-Pro」。用 Surge Panel + 文字/emoji 输出当前代理的出口 IP、归属地、ISP、纯净度、延迟、NAT 等信息。

## 文件说明

| 文件 | 类型 | 用途 |
|------|------|------|
| `Network-Pro.sgmodule` | 模块 | 面板入口（当前使用版本）：MITM、Panel 与脚本引用 |
| `Network-Pro-v3.js` | 脚本 | 历史版本 v3 |
| `Network-Pro-v4.js` | 脚本 | 历史版本 v4 |
| `Network-Pro-v5.js` | 脚本 | 历史版本 v5（2026-11-15 更新） |
| `Network-Pro-v6.js` | 脚本 | 历史版本 v6 |

> 模块默认引用 `Network-Pro-v6.js`；v3–v6 为迭代保留版本，便于回滚对比。

## 引用

- 模块：`https://raw.githubusercontent.com/CaoXiaoMann/XiaoMan/main/Surge/Scripts/Network-Pro/Network-Pro.sgmodule`

## 注意事项

- 需开启 **HTTPS 解密（MITM）** 并信任证书。
- Egern 版脚本见 [../../../Egern/Scripts/Network-Pro/](../../../Egern/Scripts/Network-Pro/)。
- 更新日期：2026-11-15
