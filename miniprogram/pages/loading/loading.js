// pages/loading/loading.js
Page({
  data: {
    appName: '个人运势测算'
  },

  onLoad() {
    console.log('Loading页加载');
    
    // 2秒后跳转到查询页
    setTimeout(() => {
      wx.switchTab({
        url: '/pages/query/query'
      });
    }, 2000);
  }
});
