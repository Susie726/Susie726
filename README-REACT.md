# 车系PK对比卡片 - React Demo

一个现代化的车系PK对比卡片React应用，用于展示懂车帝的车辆对比功能。

## 功能特点

- ✅ 双车对比展示（理想L6 vs 特斯拉Model Y）
- ✅ 懂车分评分系统突出显示
- ✅ 响应式设计，完美支持移动端和桌面端
- ✅ 四大维度详细解析（价格、空间、智能、操控）
- ✅ 现代化UI设计，渐变和动画效果
- ✅ React组件化开发

## 项目结构

```
car-comparison-react-demo/
├── public/
│   └── index.html          # HTML模板
├── src/
│   ├── App.js              # 主应用组件
│   ├── index.js            # 应用入口
│   ├── index.css           # 全局样式
│   ├── CarComparison.jsx   # 车系对比组件
│   └── CarComparison.css   # 组件样式
├── package.json            # 项目配置和依赖
└── README-REACT.md         # 项目说明
```

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm start
```

应用将在 [http://localhost:3000](http://localhost:3000) 自动打开。

### 3. 构建生产版本

```bash
npm run build
```

构建后的文件将位于 `build/` 目录。

## 技术栈

- **React 18** - UI框架
- **React Hooks** - 状态管理
- **CSS3** - 样式和动画
- **响应式设计** - 移动端适配

## 组件说明

### CarComparison 组件

主要对比卡片组件，包含：

- **CarItem 子组件** - 单个车辆信息展示
- **DimensionCard 子组件** - 维度解析卡片
- 懂车分突出显示
- 交互按钮

## 自定义修改

### 修改车辆数据

编辑 `src/CarComparison.jsx` 中的 `carData` 状态：

```javascript
const [carData] = useState({
  leftCar: {
    name: '你的车型',
    price: '价格区间',
    score: 4.5,
    image: '图片URL'
  },
  // ...
});
```

### 修改维度说明

编辑 `src/CarComparison.jsx` 中的 `dimensions` 数组。

### 修改样式

编辑 `src/CarComparison.css` 文件来调整颜色、尺寸等样式。

## 浏览器支持

- Chrome (最新版)
- Firefox (最新版)
- Safari (最新版)
- Edge (最新版)

## License

MIT
