# Bookmark Sync v0.10.0（实验版）

Edge / Safari Stay 共用加密书签库。OneDrive 与百度网盘是可选同步源（一次只启用一个），不要求全盘权限。原有百度网盘配置仍可使用。

## OneDrive 首次注册（每个应用仅一次）

1. 在 https://entra.microsoft.com/ 的 Microsoft Entra ID → 应用注册中创建应用，账户类型选择支持个人 Microsoft 账户。
2. Authentication → Advanced settings → Allow public client flows 设为 Yes。使用设备授权流程，不需要 Client Secret。
3. API permissions → Microsoft Graph → Delegated permissions，添加 Files.ReadWrite.AppFolder、offline_access。不添加 Files.ReadWrite 或 Files.ReadWrite.All。若默认 User.Read 不使用，可移除。
4. 将 Application (client) ID 填入 Bookmark Sync 设置，点击连接，同步密码至少八字符。只在微软官方页面输入界面显示的设备授权码，完成授权后返回收藏夹。仅授权自己的账户和应用专用目录。
5. 以后新设备使用设备配对即可自动导入相同 Client ID 和账号标识。每设备必须独立授权，不复制 OAuth 令牌。

## 设备配对

旧设备先完成同步，在同步中心生成加密二维码（有效期十分钟）。新设备安装脚本后，用系统相机扫码并打开 Bookmark Sync 页面，或在设置粘贴配对链接；支持 BarcodeDetector 的浏览器还可以导入二维码图片。输入原同步密码并确认，OneDrive 进入微软授权流程；百度网盘自动填写应用凭据及目录，仍需获取本机授权码。配对二维码包含经原同步密码加密的配置，不包含访问令牌、刷新令牌或同步密码。链接在有效期内可以重复使用，非服务端一次性配对；请勿公开或截图分享，使用强同步密码。飞书配置使用云端加密设置同步。

切换服务前导出加密备份。目标目录为空时尝试将旧书签库迁移到目标服务；目标已有不同 vault ID 则停止。旧云端文件与本机加密备份保留。新设备配对不创建缺失的云端书签库。多源同时镜像暂不支持。OneDrive 服务端条件写入及真实客户端兼容性仍需联调；不要同时进行大批量编辑。无需购买服务器。

## 安装

手机端：https://raw.githubusercontent.com/LuQiRay/UserScripts/main/Bookmark-Sync/Bookmark-Sync.user.js
Edge：GitHub Actions 的 Build Bookmark Sync Edge 构建产物，解压覆盖原扩展固定目录并重新加载。
