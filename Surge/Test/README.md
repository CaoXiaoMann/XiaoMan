# 测试/调试脚本（Test/）

存放用于测试和调试的脚本与模块，**非正式发布内容**，主要用于验证 DualSubs YouTube 双语字幕功能的请求/响应处理逻辑。

## 文件说明

| 文件 | 类型 | 用途 |
|------|------|------|
| `DualSubs.YouTube.sgmodule` | 模块 | DualSubs YouTube 双语字幕模块（测试副本） |
| `request.bundle.js` | 脚本 | DualSubs 请求处理脚本（打包版，用于本地调试） |
| `response.bundle.js` | 脚本 | DualSubs 响应处理脚本（打包版，用于本地调试） |

> 正式使用的 DualSubs 模块见 [../Scripts/DualSubs/](../Scripts/DualSubs/)。本目录仅作调试与版本比对用途。

## 说明

- `request.bundle.js` / `response.bundle.js` 为体积较大的打包文件（各约 70–80 KB），请勿直接编辑。
- 更新日期：2026-11-29
