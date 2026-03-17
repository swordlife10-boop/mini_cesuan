# 底部Tab Bar配置说明

## 概述
已完成底部Tab Bar的配置,替换了原有的四个固定按钮。

## 已完成的工作

### 1. 创建了3个新页面
- **MBTI测试** (`pages/mbti/mbti`)
- **星座运势** (`pages/constellation/constellation`)  
- **AI问一问** (`pages/ai-chat/ai-chat`)

### 2. 更新了app.json配置
新的Tab Bar包含5个标签页,从左到右顺序为:
1. 首页 (pages/query/query)
2. MBTI测试 (pages/mbti/mbti)
3. 星座运势 (pages/constellation/constellation)
4. AI问一问 (pages/ai-chat/ai-chat)
5. 个人 (pages/profile/profile)

### 3. 移除了首页底部的四个按钮
- 已删除固定在底部的4个功能按钮(MBTI测试、星座测试、心理健康测试、问一问)
- 移除了相关的CSS样式

## ⚠️ 需要完成的工作

### 添加Tab Bar图标

Tab Bar需要图标才能正常显示,请准备以下图标文件:

#### 图标规格
- **尺寸**: 81px × 81px (建议使用@2x图: 162px × 162px)
- **格式**: PNG格式
- **背景**: 透明背景
- **颜色**: 
  - 未选中图标: 灰色 (#999999)
  - 选中图标: 蓝色 (#4A90E2)

#### 需要的图标文件

在 `miniprogram/assets/icons/` 目录下创建以下图标:

```
miniprogram/assets/icons/
├── home.png              # 首页-未选中
├── home-active.png       # 首页-选中
├── mbti.png              # MBTI-未选中
├── mbti-active.png       # MBTI-选中
├── star.png              # 星座-未选中
├── star-active.png       # 星座-选中
├── chat.png              # AI聊天-未选中
├── chat-active.png       # AI聊天-选中
├── profile.png           # 个人-未选中
└── profile-active.png    # 个人-选中
```

#### 图标建议

1. **首页图标**: 🏠 房子图标
2. **MBTI图标**: 🧠 或 👤 人物/大脑图标
3. **星座图标**: ⭐ 或 🌟 星星图标
4. **AI聊天图标**: 💬 或 🤖 对话框/机器人图标
5. **个人图标**: 👤 或 😊 用户头像图标

### 临时解决方案

如果暂时没有图标,可以使用纯文字模式。修改 `app.json`:

```json
"tabBar": {
  "color": "#999999",
  "selectedColor": "#4A90E2",
  "backgroundColor": "#FFFFFF",
  "borderStyle": "white",
  "list": [
    {
      "pagePath": "pages/query/query",
      "text": "首页"
      // 暂时不配置图标
    },
    {
      "pagePath": "pages/mbti/mbti",
      "text": "MBTI测试"
    },
    {
      "pagePath": "pages/constellation/constellation",
      "text": "星座运势"
    },
    {
      "pagePath": "pages/ai-chat/ai-chat",
      "text": "AI问一问"
    },
    {
      "pagePath": "pages/profile/profile",
      "text": "个人"
    }
  ]
}
```

但是**强烈建议添加图标**,这样用户体验会更好。

## 当前配置

```json
"tabBar": {
  "color": "#999999",
  "selectedColor": "#4A90E2",
  "backgroundColor": "#FFFFFF",
  "borderStyle": "white",
  "list": [
    {
      "pagePath": "pages/query/query",
      "text": "首页",
      "iconPath": "assets/icons/home.png",
      "selectedIconPath": "assets/icons/home-active.png"
    },
    {
      "pagePath": "pages/mbti/mbti",
      "text": "MBTI测试",
      "iconPath": "assets/icons/mbti.png",
      "selectedIconPath": "assets/icons/mbti-active.png"
    },
    {
      "pagePath": "pages/constellation/constellation",
      "text": "星座运势",
      "iconPath": "assets/icons/star.png",
      "selectedIconPath": "assets/icons/star-active.png"
    },
    {
      "pagePath": "pages/ai-chat/ai-chat",
      "text": "AI问一问",
      "iconPath": "assets/icons/chat.png",
      "selectedIconPath": "assets/icons/chat-active.png"
    },
    {
      "pagePath": "pages/profile/profile",
      "text": "个人",
      "iconPath": "assets/icons/profile.png",
      "selectedIconPath": "assets/icons/profile-active.png"
    }
  ]
}
```

## 新页面说明

目前3个新页面都显示"功能开发中,敬请期待",后续可以根据需求开发具体功能:

- **MBTI测试**: 可以集成16型人格测试
- **星座运势**: 可以添加12星座每日/每周/每月运势
- **AI问一问**: 可以集成AI对话功能

## 测试步骤

1. 准备并添加图标文件到指定目录
2. 在微信开发者工具中编译小程序
3. 查看底部Tab Bar是否正常显示
4. 点击各个Tab测试页面切换
5. 确认选中状态和图标变化

## 注意事项

- Tab Bar至少需要2个,最多5个标签
- 所有Tab页面必须在pages数组中注册
- Tab页面不能使用`wx.navigateTo`跳转,只能用`wx.switchTab`
- Tab页面的导航栏标题在各自的json文件中配置
