# 微信小程序 - 个人运势测算

基于微信小程序的八字排盘工具,提供个人运势测算服务。

## 项目信息

- **版本**: v1.0 (本地存储版本)
- **技术栈**: 微信小程序原生框架
- **数据存储**: 本地存储 (wx.storage)

## 功能特性

### v1.0 核心功能
- ✅ 输入用户信息,展示八字排盘
- ✅ 支持公历/农历日期输入
- ✅ 自动计算天干地支、五行信息
- ✅ 八字排盘结果可下载、可分享
- ✅ 支持本地存储用户信息
- ✅ 用户信息增删改查管理

## 目录结构

```
.
├── docs/                      # 项目文档
│   ├── requirements/          # 需求文档
│   ├── design/                # 设计文档
│   └── testing/               # 测试文档
├── miniprogram/               # 小程序源码
│   ├── pages/                 # 页面文件
│   │   ├── loading/           # Loading页
│   │   ├── query/             # 查询页
│   │   ├── profile/           # 个人中心页
│   │   └── user-edit/         # 用户编辑页
│   ├── utils/                 # 工具模块
│   │   ├── dateConverter.js   # 日期转换
│   │   ├── baziCalculator.js  # 八字计算
│   │   ├── userManager.js     # 用户管理
│   │   └── validator.js       # 表单验证
│   ├── components/            # 自定义组件
│   ├── assets/                # 资源文件
│   │   ├── images/            # 图片
│   │   └── icons/             # 图标
│   ├── app.js                 # 小程序入口
│   ├── app.json               # 小程序配置
│   └── app.wxss               # 全局样式
├── test/                      # 测试文件
│   ├── utils/                 # 工具模块测试
│   └── fixtures/              # 测试数据
├── package.json               # 项目配置
├── project.config.json        # 小程序项目配置
└── README.md                  # 项目说明
```

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 使用微信开发者工具打开项目

1. 打开微信开发者工具
2. 选择"导入项目"
3. 选择本项目目录
4. AppID选择"测试号"或填入自己的AppID

### 3. 运行测试

```bash
npm test
```

## 开发指南

### TDD测试驱动开发

本项目采用TDD (测试驱动开发)方式:

1. **先写测试用例** - 在`test/`目录下编写测试
2. **运行测试(失败)** - 执行`npm test`查看失败
3. **编写代码** - 实现功能使测试通过
4. **重构优化** - 保持测试通过的情况下优化代码

### 测试文档

- [测试计划](./docs/testing/test-plan.md)
- [测试用例](./docs/testing/test-cases.md)
- [测试数据集](./docs/testing/test-data.md)

### 设计规范

#### 色彩规范
- 主色调: `#FF6B9D` (活泼粉红)
- 辅助色1: `#C2E9FB` (浅蓝)
- 辅助色2: `#FFC371` (橙黄)
- 文字主色: `#333333`
- 文字辅色: `#999999`

#### 间距规范
- xs: 8rpx
- sm: 16rpx
- md: 24rpx
- lg: 32rpx
- xl: 48rpx

## 文档

- [需求文档 v1.0](./docs/requirements/v1.0-requirements.md)
- [设计文档 v1.0](./docs/design/v1.0-design.md)
- [测试文档](./docs/testing/README.md)

## 版本规划

### v1.0 (当前版本)
- 本地存储版本
- 核心功能实现
- 无需登录

### v1.1 (规划中)
- 云端存储版本
- 微信登录
- 数据同步
- v1.0数据迁移

## 技术栈

- 微信小程序原生框架
- lunar-javascript (农历库)
- Jest (测试框架)

## 许可证

MIT
