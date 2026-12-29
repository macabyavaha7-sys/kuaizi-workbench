# 内容生产架构 · 筷子科技工作台

[打开 11 页交互演示](https://macabyavaha7-sys.github.io/kuaizi-workbench/)

一份独立整理的短视频生产需求研究。围绕批量日更、高质量创作和共享资产，讨论两类制作方式怎样复用素材，怎样估算云端生成费用和本地采购成本。页面中的平台案例用于说明流程，方案和预算均为试算。

## 浏览

- 使用滚轮、方向键或底部页码翻页。点画面可查看依据，按 Esc 关闭弹窗。
- [制作流程](https://macabyavaha7-sys.github.io/kuaizi-workbench/#make)和[矩阵管理](https://macabyavaha7-sys.github.io/kuaizi-workbench/#send)区分制作步骤与发布渠道。
- 在[高质量创作](https://macabyavaha7-sys.github.io/kuaizi-workbench/#quality)选择 Higgsfield 工作室，按需联网播放官方预览。播放取决于原站、网络和浏览器解码能力。可通过「官网出处」查看原页面。
- [积分预算](https://macabyavaha7-sys.github.io/kuaizi-workbench/#cloud)、[设备预算](https://macabyavaha7-sys.github.io/kuaizi-workbench/#rig)和[两地方案](https://macabyavaha7-sys.github.io/kuaizi-workbench/#sites13)均可交互试算。输入只在当前页面内计算。

## 本地预览

下载仓库并解压，保留文件结构，双击 `index.html` 即可。也可在仓库根目录执行 `python3 -m http.server 8000 --bind 127.0.0.1`，访问 <http://127.0.0.1:8000/>。无需构建、密钥或登录。

`index.html` 为页面结构，`styles.css` 为样式，`workbench.js` 包含内容、交互与测算逻辑，`assets/` 保存公开版配图。GitHub Pages 使用 main 分支根目录。

## 范围与许可

本项目由独立作者整理，与所列品牌没有隶属关系。产品、价格和设备表现请按实际使用条件核实。原始录屏、工作表、会议材料和第三方视频文件未随仓库分发。

原创网页代码按 [MIT 许可证](LICENSE) 开放。文稿、商标、第三方截图、示例作品及链接所指内容不在代码许可范围内，相关权利归原权利人所有。
