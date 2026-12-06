# 闲鱼去广告（Goofish/）

闲鱼 App 去广告模块，基于 QuGuangGao（去广告）通用处理框架。

## 文件说明

| 文件 | 类型 | 用途 |
|------|------|------|
| `Goofish.sgmodule` | 模块 | 闲鱼去广告入口：声明 MITM、脚本引用与去广告规则 |
| `goofish.js` | 脚本 | 闲鱼响应体处理脚本（去除信息流广告等） |
| `qgg-ops.js` | 脚本 | QuGuangGao 通用处理脚本，复刻 Loon 的 `response.json.delete` / `json.replace` / `body.mock` / `body.replace` 操作 |

## 引用

- 模块：`https://raw.githubusercontent.com/CaoXiaoMann/XiaoMan/main/Surge/Scripts/Goofish/Goofish.sgmodule`
- 脚本由模块通过 `argument` 传入 base64url 编码的操作表，无需单独在 `[Script]` 配置。

## 注意事项

- 需开启 **HTTPS 解密（MITM）** 并信任证书，模块会自动追加闲鱼相关域名。
- 更新日期：2026-11-04
