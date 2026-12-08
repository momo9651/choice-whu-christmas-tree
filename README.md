# 树上的圣诞相册 · 3D Christmas Tree Photo Wall

> **A zero-backend, privacy-first 3D interactive Christmas tree & nebula photo wall.**  
> Download or clone this repository, double-click `start.bat` (Windows) or `start.command` (macOS), and upload your own photos & music right in the browser (persisted locally via IndexedDB) — or drop images into `photos/` and run `node scripts/sync-photos.mjs` to deploy your own static site on GitHub Pages.

<p align="center">
  <img src="./docs/preview-tree.png" alt="3D 圣诞树照片墙预览" width="49%">
  <img src="./docs/preview-nebula.png" alt="星云散开形态预览" width="49%">
</p>

---

## 项目特点

- **纯净全屏树景**：支持 **圣诞树、星云、爱心、土星环、星河螺旋** 5 种 3D 粒子形态旋涡错峰变换；左上角以暖金小卡片按「标题 → 寄语逐行 → 落款」逐字显现开场祝福、多行寄语与署名，其余操作集中在边角图标（按钮名称与状态支持读屏读取）。
- **下载即用、零构建依赖**：纯原生 HTML / CSS / ES Modules 静态站点，内置 Three.js `0.128.0`。无需打包编译，仓库根目录双击脚本即可一键启动本地服务。
- **开箱即用的可商用默认音乐**：默认播放 **TRG Banks – Christmas Town**（CC0 1.0，可商用、无需署名，详见 [ATTRIBUTION.md](./ATTRIBUTION.md)）。
- **两种方式换上你的照片与音乐**：
  1. **网页可视化自定义（零代码，浏览器本地持久化）**：点击右下角自定义图标，可随时**一键替换全部示例图、追加照片（优先排在正面）、拖入图片、置顶排序、单张移除、清空或更换背景音乐**；所有改动保存在当前浏览器的 IndexedDB 中，刷新不会丢失，也可一键恢复仓库默认。
  2. **替换文件夹并同步（适合 Fork 自部署 GitHub Pages）**：直接把任意文件名与数量的照片放进 `photos/`（默认音乐可在 `config.js` 中指向 `assets/` 里的新曲目），运行零依赖同步脚本即可生成缩略图并更新 `index.html`，直接推送到你的 GitHub 仓库即可公开访问。
- **自动启用摄像头手势 + 鼠键触控双支持**：
  - 摄像头手势（在 `localhost` 或 `HTTPS` 下打开页面默认尝试自动启用，也可点击右上角相机图标手动开关）：**握拳**成树、**张手**散成星云并移动旋转、**手势 1** 变爱心、**手势 2** 变土星环、**手势 3** 变星河螺旋；拇指与食指半捏合出现跟手光点瞄准，捏住将照片放大至中央，松手回飞原位。
  - 普通浏览：鼠标悬停相框高亮、点击从 3D 相框位置飞出居中看大图、拖拽惯性旋转、滚轮或双指缩放、双击复位视角；点击自定义弹窗缩略图也可直接查看大图（3D 不可用时同样支持）。

---

## 快速开始（本地运行）

### 方式 A：下载源码压缩包后双击启动（推荐）

1. 在仓库页面点击 **Code → Download ZIP** 并解压（或 `git clone` 到本地）。
2. 确保本机已安装 [Node.js](https://nodejs.org/) 或 [Python](https://www.python.org/)（任意一种即可）：
   - **Windows**：双击根目录的 `start.bat`
   - **macOS**：双击根目录的 `start.command`（如提示来源不明，右键点击并选择“打开”一次即可）
3. 脚本会自动在 `127.0.0.1` 启动静态服务并打开 `http://localhost:8000/`（若端口被占用会自动顺延）。因为是 `localhost` 环境，摄像头手势也可正常启用。

### 方式 B：命令行启动

```powershell
# 使用内置零依赖 Node 服务（自动探测可用端口并打开浏览器）
node scripts/serve.mjs

# 或使用 Python 静态服务
python -m http.server 8000 --bind 127.0.0.1
```

---

## 如何换上自己的照片与音乐

### 方法 1：直接在网页里自定义（推荐个人本地使用）

打开页面后，点击右下角左侧的 **自定义图标（滑块图标）**：
- **替换照片**：选择你的照片后自动替换当前所有示例照片（如未选中有效图片则保留原状）。
- **追加照片 / 拖拽上传**：向树上追加更多照片，或直接把本地图片拖入自定义窗口（自定义照片上限 60 张，单张 ≤ 15 MB）。
- **单张移除 / 清空**：点击缩略图右上角 `×` 移除单张，或一键清空。
- **更换音乐**：选择本地音频文件（≤ 30 MB）替换默认配乐。
- **恢复默认**：随时一键清除浏览器本地修改，回到仓库初始示例照片与音乐。

> 说明：网页内的自定义修改存储在当前浏览器的 **IndexedDB** 中，只保存在你自己的电脑/浏览器里，不会上传到任何服务器。

### 方法 2：替换 `photos/` 目录并同步（推荐部署到自己的 GitHub Pages）

如果你想把**定制好照片的圣诞树**部署成在线网页发给朋友：

1. Fork 本仓库（或将本地源码推送到你自己的 GitHub 仓库）。
2. 删除 `photos/` 里的示例图片，放入你自己的照片（支持 `.jpg`、`.jpeg`、`.png`、`.webp`、`.avif`、`.gif`，支持中文或带空格的文件名）。
3. 如需更换默认音乐，把音频文件放进 `assets/`，再修改 `config.js` 中 `musicConfig.defaultSrc` 指向它；**开场祝福、寄语与署名**同样在 `config.js` 的 `siteConfig` 中修改（占位符 `{name}`、`{sender}` 会自动替换），保存后刷新页面即可生效。
4. 在仓库根目录运行零依赖同步脚本：

```powershell
node scripts/sync-photos.mjs
```

脚本会自动：
- 按自然顺序扫描 `photos/` 下的图片；
- 为新增或更新的图片生成缩略图到 `assets/thumbs/`（优先调用本机 Python Pillow 生成 WebP，macOS 下回退 `sips`，Windows 下回退 PowerShell `System.Drawing`，均不可用时直接引用原图），并清理已删除照片对应的旧缩略图；
- 更新 `index.html` 中 `<!-- PHOTOS:START -->` 与 `<!-- PHOTOS:END -->` 之间的默认照片清单。
5. 提交变更并在 GitHub 仓库设置 **Settings → Pages** 从默认分支根目录发布，即可通过你自己的 GitHub Pages 链接（HTTPS）完整体验包括摄像头手势在内的所有功能。

---

## 交互说明

| 操作方式 | 触发位置 / 动作 | 效果 |
| :--- | :--- | :--- |
| 鼠标 / 触屏 | 拖动 / 滚轮缩放 / 双击 / 点照片 | 旋转与推拉视角、双击复位、悬停高亮并从 3D 相框飞出看大图 |
| 形态切换 | 右上角形态图标 | 在 **圣诞树 → 星云 → 爱心 → 土星环 → 星河螺旋** 间循环切换 |
| 相机手势 | 打开即自动开启 / 右上角相机图标 | 需在 `localhost` 或 `HTTPS` 下使用，首次按需从 jsDelivr 加载 MediaPipe Hands `0.4.1675469240` |
| ↳ 握拳 | 五指收拢握拳 | 聚拢回六层圣诞树 |
| ↳ 张开手掌 | 五指张开并上下左右移动 | 散开为星云并控制场景旋转 |
| ↳ 手势 1 | 仅竖起食指 | 变换为立体 **爱心** 形态 |
| ↳ 手势 2 | 竖起食指与中指 | 变换为 **土星环** 形态 |
| ↳ 手势 3 | 竖起食指、中指与无名指 | 变换为三臂 **星河螺旋** 形态 |
| ↳ 捏合看图 | 拇指与食指半捏合瞄准，捏住确认 | 出现带蓄力环的跟手光点高亮照片，捏住放大居中，松手回到原位 |
| 自定义与音乐 | 右下角自定义 / 音乐图标 | 管理与置顶照片（点击缩略图也可查看大图） / 播放或暂停背景音乐 |

> 隐私与资源生命周期：关闭手势、打开自定义面板、切换至后台或关闭页面时，页面会立即停止并释放摄像头视频流。

---

## 修改开场祝福与署名

页面左上角的祝福卡片由根目录 `config.js` 驱动，改完保存、刷新即可生效，无需重新构建：

| 字段 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `recipientName` | 收礼人称呼 | `亲爱的你` |
| `greetingTemplate` | 开场祝福标题，可用 `{name}` | `Merry Christmas, {name}` |
| `blessingLines` | 多行寄语（数组，建议 2–4 句） | `这一年，谢谢你的陪伴` 等 3 句 |
| `senderName` | 署名 | `想念你的人` |
| `senderSignoff` | 落款，可用 `{sender}` | `— {sender}，愿你被这个冬天温柔以待` |

默认音乐同样在 `config.js` 的 `musicConfig` 中配置：`defaultSrc` 指向 `assets/bgm-trg-banks-christmas-town.mp3`，`defaultLabel` 是自定义面板中显示的名称。`assets/` 内还备有 HoliznaCC0、TRG Banks 与 Ondrosik 的其他曲目，改 `defaultSrc` 即可切换，清单见 [ATTRIBUTION.md](./ATTRIBUTION.md)。

开场祝福会按「标题 → 每行寄语 → 落款」逐字显现。速度在 `src/main.js` 的 `GREETING_TIMING` 中调整：`start` 是开场等待，`titleStep` / `lineStep` / `signoffStep` 是各段逐字间隔，`titleGap` / `lineGap` / `signoffGap` 是段间停顿（单位毫秒）。标题使用本地自托管的马善政楷书，寄语使用霞鹜文楷，字体许可见 [ATTRIBUTION.md](./ATTRIBUTION.md)。

---

## 目录结构

```text
.
├─ index.html              # 页面入口、默认相册清单（PHOTOS 同步区）与自定义弹窗
├─ config.js               # 开场祝福 / 寄语 / 署名与默认音乐配置
├─ ATTRIBUTION.md          # 素材来源与许可（含默认 CC0 音乐）
├─ start.bat               # Windows 双击启动脚本
├─ start.command           # macOS 双击启动脚本
├─ music.mp3               # 旧版音乐（来源不明，页面已不再引用）
├─ assets/
│  ├─ bgm-trg-banks-christmas-town.mp3 # 默认背景音乐（TRG Banks Christmas Town，CC0）
│  ├─ bgm-*.mp3            # 其他备选 CC0 曲目（HoliznaCC0 / TRG Banks / Ondrosik）
│  ├─ fonts/               # 自托管 OFL 字体（马善政楷书 / 霞鹜文楷）
│  ├─ site.css             # 全屏暗夜暖金样式与纯 CSS 图标
│  ├─ star.png             # 站点图标
│  ├─ tree-poster.webp     # WebGL 不可用时的静态降级图
│  └─ thumbs/              # 对应照片的缩略图目录
├─ photos/                 # 默认照片目录（支持放入自定义照片后运行同步脚本）
├─ scripts/
│  ├─ serve.mjs            # 零依赖 Node 静态服务（支持 Range 请求与自动找端口）
│  └─ sync-photos.mjs      # 扫描 photos/ 生成缩略图并更新 index.html
├─ src/
│  ├─ main.js              # 应用入口、手势桥接、相册与自定义面板逻辑
│  ├─ scene.js             # Three.js 六层圣诞树、星云着色器与动态照片排布
│  ├─ photos.js            # 照片与音频集合管理（默认 + IndexedDB 自定义）
│  ├─ storage.js           # IndexedDB 本地持久化封装
│  ├─ gestures.js          # 手势姿势与捏合选图状态机
│  ├─ camera.js            # 摄像头授权与 MediaPipe Hands 生命周期管理
│  └─ vendor/              # 内置 Three.js 0.128.0 模块与许可证
└─ tests/
   ├─ gestures.test.mjs    # 手势状态机单元测试
   └─ sync-photos.test.mjs # 照片目录同步脚本单元测试
```

---

## 测试与验证

在仓库根目录运行自动化单元测试（需 Node.js 20+）：

```powershell
node --test tests/*.test.mjs
```

---

## 素材与开源协议

- 本项目代码采用 [MIT License](./LICENSE) 开源。
- 默认背景音乐为 **TRG Banks – Christmas Town**，采用 **CC0 1.0** 许可，可商用且无需署名；其他备选曲目、字体许可与来源说明见 [ATTRIBUTION.md](./ATTRIBUTION.md)。
- 仓库默认自带的 12 张示例照片为暖冬主题原创与 CC0 公共领域摄影作品，仅作开箱展示使用，欢迎随时替换为你的照片。
- 仓库内置 Three.js `0.128.0`（MIT License，详见 [src/vendor/THREE-LICENSE.txt](./src/vendor/THREE-LICENSE.txt)）。
