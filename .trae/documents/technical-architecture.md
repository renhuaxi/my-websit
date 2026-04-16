# 技术架构文档

## 技术栈

### 核心
- **HTML5**: 语义化标签，SEO 友好
- **TailwindCSS**: 实用优先的 CSS 框架
- **Vanilla JavaScript**: 原生 JS，无需构建工具

### 构建工具
- 无需构建工具，纯静态网站
- 使用 CDN 引入 TailwindCSS

## 项目结构

```
my-website/
├── index.html              # 首页
├── about.html              # 关于我们
├── services.html           # 产品服务
├── contact.html            # 联系我们
├── css/
│   └── styles.css          # 自定义样式
├── js/
│   ├── main.js             # 主逻辑
│   ├── carousel.js         # 轮播图组件
│   └── animations.js       # 动画效果
├── images/                 # 图片资源
└── .trae/documents/        # 项目文档
```

## 组件设计

### 1. 导航栏组件 (Navbar)
- 固定定位
- 响应式菜单
- 当前页面高亮
- 滚动背景变化

### 2. 轮播图组件 (Carousel)
- 自动播放
- 指示器
- 触摸滑动
- 渐变过渡

### 3. 卡片组件 (Card)
- 产品卡片
- 团队卡片
- Hover 效果

### 4. 表单组件 (ContactForm)
- 验证逻辑
- 提交反馈
- 错误提示

## 动画实现

### CSS 动画
- `@keyframes` 定义动画
- `transition` 过渡效果
- `transform` GPU 加速

### 滚动动画
- Intersection Observer API
- 元素进入视口时触发
- 延迟和 stagger 效果

### 交互反馈
- 按钮 hover: scale + glow
- 卡片 hover: translateY + shadow
- 链接 hover: color transition

## 响应式策略

### 断点
```css
sm: 640px   /* 小屏手机 */
md: 768px   /* 大屏手机/小平板 */
lg: 1024px  /* 平板/小桌面 */
xl: 1280px  /* 标准桌面 */
```

### 布局适配
- 移动端：单列布局
- 平板：双列布局
- 桌面：多列网格

## 性能优化

### 图片
- 使用 WebP 格式
- 懒加载实现
- 响应式图片 srcset

### CSS
- Tailwind 按需加载
- 关键 CSS 内联

### JavaScript
- 模块化组织
- 事件委托
- 防抖节流

## 代码规范

### HTML
- 语义化标签
- 正确的 heading 层次
- alt 属性完整

### CSS
- BEM 命名规范
- 避免 !important
- 使用 CSS 变量

### JavaScript
- ES6+ 语法
- 函数式编程
- 错误处理

## 文件依赖

### index.html
- Tailwind CDN
- styles.css
- main.js
- carousel.js
- animations.js

### 其他页面
- 共享导航和页脚
- 相同 CSS/JS 文件
