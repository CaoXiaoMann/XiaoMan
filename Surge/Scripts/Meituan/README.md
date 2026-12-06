# 美团去广告/精简（Meituan/）

美团 App 去广告与精简模块，含拦截规则与脚本两部分。

## 文件说明

| 文件 | 类型 | 用途 |
|------|------|------|
| `Meituan.sgmodule` | 模块 | 美团去广告/精简入口：46 条拦截规则 + 8 个脚本引用（脚本自托管至本仓库） |
| `MT.js` | 脚本 | 美团响应处理脚本（去除广告/推荐等内容） |

## 引用

- 模块：`https://raw.githubusercontent.com/CaoXiaoMann/XiaoMan/main/Surge/Scripts/Meituan/Meituan.sgmodule`

## 注意事项

- 需开启 **HTTPS 解密（MITM）** 并信任证书，模块会自动追加美团相关域名。
- 上游来源：muktsoen/SurgeRules `MT.sgmodule`（每日自动同步）。
- 更新日期：2026-11-04
