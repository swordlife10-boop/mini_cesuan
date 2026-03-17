// pages/user-edit/user-edit.js
const { addUser, getUserById, updateUser, deleteUser } = require('../../utils/userManager');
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
    },
    // 时间选择器数据
    dateTimeIndex: [0, 0, 0, 0, 0],
    dateTimeRange: []
  },

  onLoad(options) {
    const { mode, userId } = options;
    this.setData({ mode });

    // 初始化时间选择器
    this.initDateTimeRange();

    if (mode === 'edit' && userId) {
      this.setData({ userId });
      this.loadUser(userId);
    } else {
      // 新增模式，初始化为当前时间
      const now = new Date();
      this.setData({
        'formData.birthYear': now.getFullYear(),
        'formData.birthMonth': now.getMonth() + 1,
        'formData.birthDay': now.getDate(),
        'formData.birthHour': now.getHours(),
        'formData.birthMinute': now.getMinutes()
      });
      this.updateDateTimeIndex();
    }
  },

  // 初始化时间选择器范围
  initDateTimeRange() {
    const years = [];
    for (let i = 1900; i <= 2100; i++) {
      years.push(i + '年');
    }
    
    const months = [];
    for (let i = 1; i <= 12; i++) {
      months.push(i + '月');
    }
    
    const days = [];
    for (let i = 1; i <= 31; i++) {
      days.push(i + '日');
    }
    
    const hours = [];
    for (let i = 0; i <= 23; i++) {
      hours.push(i + '时');
    }
    
    const minutes = [];
    for (let i = 0; i <= 59; i++) {
      minutes.push(i + '分');
    }
    
    this.setData({
      dateTimeRange: [years, months, days, hours, minutes]
    });
  },

  // 更新时间选择器索引
  updateDateTimeIndex() {
    const { birthYear, birthMonth, birthDay, birthHour, birthMinute } = this.data.formData;
    this.setData({
      dateTimeIndex: [
        birthYear - 1900,
        birthMonth - 1,
        birthDay - 1,
        birthHour,
        birthMinute
      ]
    });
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
      this.updateDateTimeIndex();
    }
  },

  onInputChange(e) {
    const { field } = e.currentTarget.dataset;
    this.setData({
      [`formData.${field}`]: e.detail.value
    });
  },

  // 姓名输入
  onNameInput(e) {
    this.setData({
      'formData.name': e.detail.value
    });
  },

  // 性别变化
  onGenderChange(e) {
    this.setData({
      'formData.gender': e.detail.value
    });
  },

  // 日期类型变化
  onDateTypeChange(e) {
    this.setData({
      'formData.dateType': e.detail.value
    });
  },

  // 时间选择器列变化
  onDateTimeColumnChange(e) {
    const { column, value } = e.detail;
    const dateTimeIndex = this.data.dateTimeIndex;
    dateTimeIndex[column] = value;
    this.setData({ dateTimeIndex });
  },

  // 时间选择器确认
  onDateTimeChange(e) {
    const values = e.detail.value;
    this.setData({
      dateTimeIndex: values,
      'formData.birthYear': 1900 + values[0],
      'formData.birthMonth': values[1] + 1,
      'formData.birthDay': values[2] + 1,
      'formData.birthHour': values[3],
      'formData.birthMinute': values[4]
    });
  },

  onSave() {
    console.log('=== onSave called ===');
    console.log('formData:', JSON.stringify(this.data.formData, null, 2));
    console.log('mode:', this.data.mode);
    
    // 检查必填字段
    const { name, gender, dateType, birthYear, birthMonth, birthDay, birthHour, birthMinute } = this.data.formData;
    console.log('字段检查:', { name, gender, dateType, birthYear, birthMonth, birthDay, birthHour, birthMinute });
    
    if (!name || name.trim() === '') {
      wx.showToast({ title: '请输入姓名', icon: 'none' });
      return;
    }
    
    const validation = validateUserForm(this.data.formData);
    console.log('validation result:', JSON.stringify(validation, null, 2));
    
    if (!validation.isValid) {
      const errorMsg = getFirstError(validation.errors);
      console.log('validation failed:', errorMsg, 'errors:', validation.errors);
      wx.showToast({
        title: errorMsg || '表单验证失败',
        icon: 'none',
        duration: 2000
      });
      return;
    }

    try {
      if (this.data.mode === 'add') {
        console.log('adding user...');
        const result = addUser(this.data.formData);
        console.log('user added successfully:', result);
      } else {
        console.log('updating user...');
        updateUser(this.data.userId, this.data.formData);
        console.log('user updated successfully');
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
      console.error('save failed:', error);
      wx.showToast({
        title: error.message || '保存失败',
        icon: 'none',
        duration: 2000
      });
    }
  },

  onCancel() {
    wx.navigateBack();
  },

  // 删除用户
  onDelete() {
    wx.showModal({
      title: '确认删除',
      content: '确定要删除此用户吗？删除后无法恢复。',
      confirmColor: '#FF4D4F',
      success: (res) => {
        if (res.confirm) {
          try {
            deleteUser(this.data.userId);
            wx.showToast({
              title: '删除成功',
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
        }
      }
    });
  }
});
