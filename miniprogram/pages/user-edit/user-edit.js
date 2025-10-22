// pages/user-edit/user-edit.js
const { addUser, getUserById, updateUser } = require('../../utils/userManager');
const { validateUserForm, getFirstError } = require('../../utils/validator');

Page({
  data: {
    mode: 'add', // add-新增, edit-编辑
    userId: '',
    formData: {
      name: '',
      gender: 'male',
      dateType: 'lunar',
      birthYear: 1990,
      birthMonth: 1,
      birthDay: 1,
      birthHour: 0,
      birthMinute: 0
    }
  },

  onLoad(options) {
    const { mode, userId } = options;
    this.setData({ mode });

    if (mode === 'edit' && userId) {
      this.setData({ userId });
      this.loadUser(userId);
    }
  },

  loadUser(userId) {
    const user = getUserById(userId);
    if (user) {
      this.setData({
        formData: {
          name: user.name,
          gender: user.gender,
          dateType: user.dateType,
          birthYear: user.birthYear,
          birthMonth: user.birthMonth,
          birthDay: user.birthDay,
          birthHour: user.birthHour,
          birthMinute: user.birthMinute
        }
      });
    }
  },

  onInputChange(e) {
    const { field } = e.currentTarget.dataset;
    this.setData({
      [`formData.${field}`]: e.detail.value
    });
  },

  onSave() {
    const validation = validateUserForm(this.data.formData);
    if (!validation.isValid) {
      wx.showToast({
        title: getFirstError(validation.errors),
        icon: 'none'
      });
      return;
    }

    try {
      if (this.data.mode === 'add') {
        addUser(this.data.formData);
      } else {
        updateUser(this.data.userId, this.data.formData);
      }
      
      wx.showToast({
        title: '保存成功',
        icon: 'success',
        success: () => {
          setTimeout(() => {
            wx.navigateBack();
          }, 1500);
        }
      });
    } catch (error) {
      wx.showToast({
        title: error.message,
        icon: 'none'
      });
    }
  },

  onCancel() {
    wx.navigateBack();
  }
});
