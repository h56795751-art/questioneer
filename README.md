# AI 聊天工具市场调查问卷系统

这是从上传的 Word 问卷整理出的完整本地问卷系统，包含四语问卷前台、二维码访问、条件跳转、管理员登录、数据表格、详情查看、筛选、柱状图统计和 Excel 导出。

## 运行方式

```powershell
node server.js
```

也可以使用：

```powershell
npm.cmd start
```

启动后访问：

- 问卷前台：http://localhost:3000/
- 管理员后台：http://localhost:3000/admin

默认管理员账号：

- 账号：admin
- 密码：Ritsumeikan2026!

生产部署时建议使用环境变量修改账号密码：

```powershell
$env:ADMIN_USER="your-admin"
$env:ADMIN_PASSWORD="your-strong-password"
node server.js
```

## 手机扫码

服务启动后，首页会自动生成二维码。手机和电脑在同一局域网时，二维码会优先使用局域网地址，扫码即可填写。进入问卷后可选择中文、日本語、English、한국어。

## 数据存储

提交数据会自动保存到：

```text
data/responses.json
```

Excel 导出由后台生成 `.xls` 文件，可直接用 Excel 打开。
