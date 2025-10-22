// pages/profile/profile.js
const { getUsers, deleteUser } = require('../../utils/userManager');

Page({
  data: {
    userList: []
  },

  onShow() {
    this.loadUsers();
  },

  loadUsers() {
    const users = getUsers();
    this.setData({ userList: users });
  },

  onAddUser() {
    wx.navigateTo({
      url: '/pages/user-edit/user-edit?mode=add'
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
            wx.showToast({
              title: '删除成功',
              icon: 'success'
            });
            this.loadUsers();
          } catch (error) {
            wx.showToast({
              title: error.message,
              icon: 'none'
            });
          }
        }
      }
    });
  },

  onQueryUser(e) {
    const { userid } = e.currentTarget.dataset;
    // 存储选中的用户ID到全局
    getApp().globalData.currentUser = this.data.userList.find(u => u.id === userid);
    wx.switchTab({
      url: '/pages/query/query'
    });
  }
});
