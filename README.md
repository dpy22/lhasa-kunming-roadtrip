# 拉萨到昆明｜滇藏自驾路书

[查看队友共享版](https://dpy22.github.io/lhasa-kunming-roadtrip/)

计划使用 2026 年 12 月 29 日 11:30 至 2027 年 1 月 10 日 11:30 的租车窗口。主线从拉萨出发，经林芝、墨脱、丽江、大理、南涧，后半程走昆明 → 会泽 → 曲靖 → 昆明。1 月 6 日晚在南涧见朋友并住宿，7 日午间经停昆明，7、8 日两晚住会泽，9 日下午到曲靖住一晚，10 日上午到昆明站还车。

逐日安排、沿线景点、山路通行备选与核对来源都在 `index.html`。如调整日期或住宿，同时更新页面的路线总览、关键时间、逐日安排和备选方案。公开仓库只放行程，具体交接点和联系信息请在队内同步。

本地可直接打开 `index.html`。也可以在本目录运行 `python3 -m http.server 8000`，再打开 [本地预览](http://localhost:8000)。GitHub Pages 从 `main` 分支根目录发布，推送后会更新共享链接。

## 地图

[路线地图](https://dpy22.github.io/lhasa-kunming-roadtrip/#map) 可切换全程和逐日视图。各日使用的点位和道路路径在 `map-data.js`，坐标为 WGS84，顺序为纬度、经度。市区住宿和河谷等范围用代表点标出，选停景点单独标记。

- 道路和多数点位来自 OpenStreetMap。路线按行程经停地核对。[地图数据](https://www.openstreetmap.org/copyright) · [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) · [BRouter](https://github.com/abrensch/brouter) · [Project OSRM](https://project-osrm.org/)
- 高程数据获取于 2026 年 12 月 3 日，河湖为公共领域数据。[Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) · [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/)
- 地图组件使用随仓库发布的 Leaflet 1.9.4。[Leaflet 许可](assets/leaflet/LICENSE)

## 素材

封面的 `assets/snow-road.webp` 和 `assets/snow-road-mobile.webp` 由内置 ImageGen 生成。标题字体是 Noto Serif SC 字符子集，许可见 [字体许可证](assets/OFL-Noto-Serif-SC.txt)。

沿途看点的照片经缩放并转存为 WebP，沿用各图的原许可。

| 文件 | 作者与原图 | 许可 |
| --- | --- | --- |
| `assets/ranwu.webp` | [邢福君](https://commons.wikimedia.org/wiki/File:%E7%84%B6%E4%B9%8C%E6%B9%96_2013_%289527239709%29.jpg) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |
| `assets/meili.webp` | [Kevin Poh](https://commons.wikimedia.org/wiki/File:Meili_Snow_Mountain,_Deqin_County,_Yunnan.jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| `assets/lijiang.webp` | [CEphoto, Uwe Aranas](https://commons.wikimedia.org/wiki/File:Lijiang_Yunnan_Old-town-03.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `assets/erhai.webp` | [钉钉](https://commons.wikimedia.org/wiki/File:Erhai_Lake_%26_Cangshan.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |

<details>
<summary>封面生成提示</summary>

Use case: photorealistic-natural. Asset: wide panoramic photographic background for a shared Chinese winter road-trip guide, without any lettering or interface. In the eastern Tibetan Hengduan Mountains, look down from a roadside bluff across a layered alpine river valley on a clear winter morning. A realistic paved two-lane Chinese mountain highway (one continuous roadway with a thin yellow center line, unbroken paved surface) starts near the lower right edge, makes one long elegant S curve across the lower-right third and recedes into the central distance. Conifer forest and gray-green talus, distant snowbound ridgelines and muted soft gray-blue clouds. The brighter snow summits are on the upper center and upper right, warm light touching just their crests. The left half should have clean dark evergreen-gray shadowed slopes, low local contrast, suitable for a white text overlay; prioritize the focal highway and snow ridge in the central-right half so both survive a wide banner crop. Editorial location photography, atmospheric but crisp, subtle natural film grain, deep blue-green shadows, natural unsaturated snow whites. Landscape 3:2 with generous edges for panoramic cropping. No cars, people, signs, text, logos, watermark, diagram, template, border, or interface.

</details>
