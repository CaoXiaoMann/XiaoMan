# 黑料不打烊去广告（HeiLiaoBuDaYang/）

「黑料不打烊」站点去广告模块，去除首页/列表/详情页广告、横幅、弹窗，并保护视频与正文内容（参考 luestr 油猴脚本）。

## 文件说明

| 文件 | 类型 | 用途 |
|------|------|------|
| `HeiLiaoBuDaYang.sgmodule` | 模块 | 去广告入口：MITM 域名、脚本引用与拦截规则 |
| `HeiLiaoBuDaYang.js` | 脚本 | Surge/Loon 响应处理脚本（去除广告、保护视频正文） |
| `HeiLiaoBuDaYang.user.js` | 脚本 | 油猴（Tampermonkey）用户脚本版本，可在浏览器端使用 |

## 引用

- 模块：`https://raw.githubusercontent.com/CaoXiaoMann/XiaoMan/main/Surge/Scripts/HeiLiaoBuDaYang/HeiLiaoBuDaYang.sgmodule`

## 注意事项

- 需开启 **HTTPS 解密（MITM）** 并信任证书。
- `HeiLiaoBuDaYang.js`（脚本版，2026-11-15 更新）与 `.user.js`（油猴版）逻辑同源，按使用场景二选一即可。
- 更新日期：2026-11-15
