// pages/profile/profile.js
const { getUsers, getUserById, deleteUser } = require('../../utils/userManager');

Page({
  data: {
    userList: [],
    currentUser: null,
    stats: {
      calcCount: 0,
      favoriteCount: 0,
      dayCount: 1
    },
    assets: {
      coins: 0,
      rewards: 0
    }
  },

  onLoad() {
    this.loadUsers();
    this.loadStats();
    this.loadAssets();
  },

  onShow() {
    this.loadUsers();
    this.loadStats();
  },

  loadUsers() {
    const users = getUsers();
    this.setData({ 
      userList: users,
      currentUser: this.data.currentUser || (users.length > 0 ? users[0] : null)
    });
  },

  loadStats() {
    // 从本地存储读取统计数据
    const stats = wx.getStorageSync('user_stats') || { calcCount: 0, favoriteCount: 0, dayCount: 1 };
    // 保存用户数量等于用户列表长度
    const users = getUsers();
    stats.savedUserCount = users.length;
    this.setData({ stats });
  },

  loadAssets() {
    // 从本地存储读取资产数据
    const assets = wx.getStorageSync('user_assets') || { coins: 0, rewards: 0 };
    this.setData({ assets });
  },

  // 编辑个人信息
  onEditProfile() {
    if (this.data.currentUser) {
      wx.navigateTo({
        url: `/pages/user-edit/user-edit?mode=edit&userId=${this.data.currentUser.id}`
      });
    } else {
      wx.navigateTo({
        url: '/pages/user-edit/user-edit?mode=add'
      });
    }
  },

  // 选择用户
  onSelectUser(e) {
    const userId = e.currentTarget.dataset.userId;
    const user = getUserById(userId);
    if (user) {
      this.setData({ currentUser: user });
      wx.navigateTo({
        url: `/pages/user-edit/user-edit?mode=edit&userId=${userId}`
      });
    }
  },

  // 添加用户
  onAddUser() {
    wx.navigateTo({
      url: '/pages/user-edit/user-edit?mode=add'
    });
  },

  // 广告点击
  onAdClick() {
    wx.showToast({
      title: '会员功能开发中',
      icon: 'none'
    });
  },

  // 充值
  onRecharge() {
    wx.showToast({
      title: '充值功能开发中',
      icon: 'none'
    });
  },

  // 打赏明细
  onRewardDetail() {
    wx.showToast({
      title: '打赏明细功能开发中',
      icon: 'none'
    });
  },

  // 帮助
  onHelp() {
    wx.showToast({
      title: '帮助中心开发中',
      icon: 'none'
    });
  },

  // 意见反馈
  onFeedback() {
    wx.showToast({
      title: '反馈功能开发中',
      icon: 'none'
    });
  },

  // 联系客服
  onContact() {
    wx.showToast({
      title: '客服功能开发中',
      icon: 'none'
    });
  },

  onEditUser(e) {
    const { userid } = e.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/user-edit/user-edit?mode=edit&userId=${userid}`
    });
  },

  onDeleteUser(e) {
    const { userid } = e.currentTarget.dataset;
    wx.showModal({
      title: '确认删除',
      content: '确定要删除此用户吗？',
      success: (res) => {
        if (res.confirm) {
          try {
            deleteUser(userid);
            wx.showToast({ title: '删除成功', icon: 'success' });
            this.loadUsers();
          } catch (error) {
            wx.showToast({ title: error.message, icon: 'none' });
          }
        }
      }
    });
  },

  onQueryUser(e) {
    const { userid } = e.currentTarget.dataset;
    getApp().globalData.currentUser = this.data.userList.find(u => u.id === userid);
    wx.switchTab({ url: '/pages/query/query' });
  }
});
