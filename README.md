# Disco 镜球开关

![开关的日光和舞厅状态](preview.jpg)

用支持 WebGL 2 的浏览器打开下载后的 `index.html` 即可体验。Three.js、着色器、配乐和音效都已内嵌，可以离线使用，也可将这一份文件放到静态站点根目录。

点击、触摸、左右拖动都可以控制开关。按 Tab 选中后，空格或回车切换，左右方向键或 Home、End 直接选择一端。操作系统开启减少动态效果时，开关保留拖动，停用持续旋转。

## 修改与构建

使用 Node.js 22，在仓库根目录执行以下命令，重新生成 `index.html`。

```sh
npm install
npm run build
```

- page.html 包含页面结构、无障碍开关和样式。
- main.js 管理交互、位置、旋转角和光照过渡。开关行程用 0 到 1 表示，暗化按 smoothstep(0.32, 0.88, position) 的目标值跟随，时间常数为 7/60 秒。
- common.glsl 定义球面网格、坐标变换和三组灯光方向。坐标长度以球半径为 1，向右、向下为正。
- wall.glsl 绘制墙面、内凹轨道、接触阴影和投影。
- ball.glsl 从可见球面重建每个镜片的朝向，近似环境反射并绘制高光。
- reflect.vert.glsl 根据镜片法线求反射方向和墙面交点，利用相邻方向估计光斑变形。reflect.frag.glsl 计算边缘和柔光。
- build.mjs 将着色器和本地 Three.js 模块打包进 HTML。

## 内槽和声音

上侧槽壁和弧形端面分别接收镜片投影。投影按照各面方向压缩、倾斜，以 innerWall 控制在凹槽阴影内。这是实时近似，未进行完整场景光线追踪。

audio.js 在首次操作时开启 Web Audio，拖动时平滑改变低通滤波器和音量。中途反向保持同一个播放源，关到底后淡出并释放。页面隐藏时暂停音频。

Afterglow.wav 为 Sound 生成的原创纯器乐，剪成约 16 秒的循环。sweep.wav 与 latch.wav 是用 Sound 单独生成的原创滑动声和落位轻响，分段后调整了响度和包络。构建会把三个文件都内嵌在 HTML 中，无需外部网络或原视频。

Three.js 授权见 THREE-LICENSE.txt。
