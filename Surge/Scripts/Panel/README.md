# 面板集合（Panel/）

Surge 面板与检测脚本集合，提供 IP 纯净度检测、内存面板、IP 归属/风险分、内存与流量实时监控等功能。

## 文件说明

每个面板由一个 `.sgmodule`（面板定义 + MITM/脚本引用）+ 同名 `.js`（处理逻辑）组成：

| 模块 | 脚本 | 用途 |
|------|------|------|
| `IP-Quality.sgmodule` | `IP-Quality.js` | IP 纯净度检测：多源并发检测指定策略组节点的出口 IP 纯净度（Scamalytics 真实评分 + 黑名单/代理检测，无 key 降级 ip-api 估算） |
| `SurgeMemoryPanel.sgmodule` | `surge-memory-panel.js` | Surge 内存面板：在策略选择视图用横线进度条显示引擎当前占用与峰值 |
| `panel_ipinfo.sgmodule` | `panel_ipinfo.js` | IP 纯净度面板：出口 IP 归属、ISP、ASN、机房/住宅类型、Scamalytics 风险分、代理/VPN 检测、黑名单状态 |
| `panel_monitor.sgmodule` | `panel_monitor.js` | 内存/流量实时监控：Surge 内存占用、运行时长、HTTP 请求/DNS 缓存/封禁数、本机流量、版本信息 |

## 引用

模块从 URL 导入（一键安装）：

```
https://raw.githubusercontent.com/CaoXiaoMann/XiaoMan/main/Surge/Scripts/Panel/<模块名>.sgmodule
```

## 注意事项

- 各面板需开启 **HTTPS 解密（MITM）** 并信任证书。
- IP 纯净度检测类面板（`IP-Quality` / `panel_ipinfo`）建议搭配规则法，把检测域名指向指定策略组（见 [../../Rule/IPCheck/IPCheck.list](../../Rule/IPCheck/IPCheck.list)）。
- 更新日期：2026-11-12
