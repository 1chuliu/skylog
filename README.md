# SkyLog 云航 · 无人机飞行日志

面向无人机学习者的中文响应式仪表盘。用原生 HTML、CSS 和 JavaScript 编写，可直接部署到 AWS Amplify Hosting，无需安装依赖。

## 本地运行

```bash
cd ~/workspace/aws-amplify-app
python3 -m http.server 8080 --directory public
```

浏览器访问 http://localhost:8080 。

## 演示流程

1. 首次访问自动载入模拟飞行和考证进度。概览展示累计时长、架次和去重地点数。切换近 7 天、近 30 天或近 6 个自然月，悬停或点按柱形查看分钟数。
2. 点击“记录飞行”，输入日期、地点、机型、飞行分钟数和可选备注。进入“飞行日志”搜索记录，用铅笔编辑或叉号删除。统计随之更新。
3. 在“考证进度”勾选学习任务，查看完成比例与下一步。CAAC 清单是个人学习示例，具体考试要求以官方发布为准。
4. 选择天气城市或手动刷新。天气来自 [Open-Meteo](https://open-meteo.com/)，显示北京时间。遇降水、雾、雷暴或风速、阵风达到 8 m/s 时给出暂缓提示。城市级数据和演示阈值无法判定现场是否适飞。
5. 日志末尾的“清除示例数据”会保留新增或已编辑的记录及用户修改过的进度。示例地点不代表允许飞行。

日志、进度和所选城市保存在当前浏览器同源的 `localStorage`，键名为 `skylog-v1`。清理站点数据会丢失记录。不同设备、浏览器或域名之间不自动同步。天气请求只使用预设城市坐标，网络不可用时仍可管理日志。

## AWS Amplify Hosting 部署

- **手动部署** 在 Amplify 控制台创建应用，选择无 Git 提供商的手动部署，上传 `skylog-amplify.zip`。压缩包根目录应直接包含 `index.html`。修改代码后，可在项目根目录运行 `zip -j skylog-amplify.zip public/*` 重新打包。
- **Git 持续部署** 将本目录作为仓库根目录，连接 Amplify Hosting 并选择分支。仓库中的 `amplify.yml` 检查入口文件并发布 `public/`。保存并部署，无需环境变量。页面使用哈希导航，无需配置路由重写。

## 文件

`public/index.html` 定义页面，`style.css` 负责布局，`sky.svg` 是本地插画。`app.js` 包含日志、统计、学习清单及天气逻辑，可修改 `steps` 和 `cities`。图标数据来自 [Lucide](https://lucide.dev/)，许可见 `public/LUCIDE-LICENSE.txt`。
