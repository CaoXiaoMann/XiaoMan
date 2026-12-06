# iRingo WeatherKit 天气增强（WeatherKit/）

iRingo WeatherKit 天气增强模块（adapted from iRingo WeatherKit v3.0.9，自托管）。解锁全部天气功能、替换空气质量数据、添加下一小时降水数据。

## 文件说明

| 文件 | 类型 | 用途 |
|------|------|------|
| `WeatherKit.sgmodule` | 模块 | 天气增强入口：URL Rewrite 把 Apple 天气请求改写到自托管脚本 |
| `response.bundle.js` | 脚本 | 响应处理脚本（iRingo WeatherKit 打包版），改写天气数据 |

## 引用

- 模块：`https://raw.githubusercontent.com/CaoXiaoMann/XiaoMan/main/Surge/Scripts/WeatherKit/WeatherKit.sgmodule`

## 注意事项

- 支持 iOS 18 / macOS 15 / watchOS 11。
- 需开启 **HTTPS 解密（MITM）** 并信任证书，模块会自动追加天气相关域名。
- 更新日期：2026-11-01
