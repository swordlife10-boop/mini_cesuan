// miniprogram/app.js
App({
  globalData: {
    // 当前选中的用户信息
    currentUser: null,
    // 已保存用户列表（缓存）
    userList: [],
    // 最近一次计算的排盘结果
    latestBaziResult: null
  },

  onLaunch() {
    console.log('小程序启动');
    
    // 初始化本地存储
    this.initStorage();
  },

  onShow() {
    console.log('小程序显示');
  },

  onHide() {
    console.log('小程序隐藏');
  },

  /**
   * 初始化本地存储
   */
  initStorage() {
    try {
      // 检查是否有用户数据
      const users = wx.getStorageSync('bazi_users');
      if (users) {
        this.globalData.userList = users;
        console.log('加载用户数据:', users.length, '个用户');
      } else {
        // 初始化空数组
        wx.setStorageSync('bazi_users', []);
        this.globalData.userList = [];
        console.log('初始化用户数据存储');
      }
    } catch (error) {
      console.error('初始化存储失败:', error);
      this.globalData.userList = [];
    }
  }
});
