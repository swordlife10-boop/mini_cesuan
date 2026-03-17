# MBTI小程序跳转配置说明

## 概述
已为"MBTI测试"按钮添加跳转到其他小程序的功能。

## 链接信息
- 短链接：`#小程序://MBTI测试丨16型人格分析/6mndAefP3Nvivoa`

## 需要获取的信息

### 1. 获取目标小程序的AppID
由于提供的是短链接，需要通过以下步骤获取实际的AppID：

**方法一：联系MBTI测试小程序开发者**
- 直接联系目标小程序的开发者或运营方
- 请求他们提供小程序的AppID

**方法二：通过微信公众平台**
1. 在微信中打开目标小程序
2. 点击右上角"..."
3. 查看小程序详情
4. 可以看到小程序名称和相关信息

### 2. 配置步骤

#### Step 1: 在微信公众平台配置
1. 登录[微信公众平台](https://mp.weixin.qq.com)
2. 进入您的小程序管理后台
3. 设置 -> 第三方设置 -> 小程序跳转
4. 添加要跳转的小程序AppID

#### Step 2: 修改代码中的AppID
找到文件：`miniprogram/pages/query/query.js`

将第243行的占位AppID替换为实际AppID：
```javascript
wx.navigateToMiniProgram({
  appId: 'wx1234567890abcdef', // ← 替换为MBTI测试小程序的真实AppID
  path: 'pages/index/index',   // ← 可能需要调整为目标页面路径
  // ...
});
```

#### Step 3: 测试跳转
1. 在微信开发者工具中编译
2. 点击"MBTI测试"按钮
3. 确认能否正常跳转

## 当前代码实现

```javascript
onMBTITest() {
  // 跳转到MBTI测试小程序
  wx.navigateToMiniProgram({
    appId: 'wx1234567890abcdef', // 需要替换为实际的appId
    path: 'pages/index/index',   // 目标小程序页面路径
    extraData: {
      from: '八字测算小程序'
    },
    envVersion: 'release',       // 正式版
    success: () => {
      console.log('跳转成功');
    },
    fail: (err) => {
      console.error('跳转失败:', err);
      wx.showToast({
        title: '打开小程序失败',
        icon: 'none'
      });
    }
  });
}
```

## 可能遇到的问题

### 问题1: "跳转失败，该小程序未关联"
**解决方法**：
在微信公众平台配置跳转关联（见上述Step 1）

### 问题2: "appId不存在"
**解决方法**：
确认目标小程序的AppID是否正确

### 问题3: "path路径错误"
**解决方法**：
联系目标小程序开发者，确认正确的页面路径

## 注意事项

1. **关联限制**：一个小程序最多可跳转10个其他小程序
2. **环境版本**：
   - `develop`: 开发版
   - `trial`: 体验版
   - `release`: 正式版（推荐）
3. **用户授权**：首次跳转需要用户确认

## 临时解决方案

如果暂时无法获取AppID，可以使用以下临时方案：

```javascript
onMBTITest() {
  // 方案1: 复制小程序路径到剪贴板
  wx.setClipboardData({
    data: '#小程序://MBTI测试丨16型人格分析/6mndAefP3Nvivoa',
    success: () => {
      wx.showToast({
        title: '已复制小程序链接，请在微信中打开',
        icon: 'success',
        duration: 3000
      });
    }
  });
}
```

## 后续TODO

- [ ] 获取MBTI测试小程序的真实AppID
- [ ] 在微信公众平台配置跳转关联
- [ ] 替换代码中的占位AppID
- [ ] 测试跳转功能
- [ ] 优化错误提示文案
