// pages/query/query.js
const { solarToLunar, formatLunarDate } = require('../../utils/dateConverter');
const { calculateBazi, calculateWuxing } = require('../../utils/baziCalculator');
const { getUsers, addUser } = require('../../utils/userManager');
const { validateUserForm, getFirstError } = require('../../utils/validator');

Page({
  data: {
    // 输入模式: temp-临时输入, saved-已保存用户
    inputMode: 'temp',
    // 用户列表
    userList: [],
    // 选中的用户ID
    selectedUserId: '',
    // 表单数据
    formData: {
      name: '',
      gender: '',
      dateType: 'lunar',
      birthYear: 1990,
      birthMonth: 1,
      birthDay: 1,
      birthHour: 0,
      birthMinute: 0
    },
    // 排盘结果
    baziResult: null,
    // 是否正在计算
    isCalculating: false
  },

  onLoad() {
    this.loadUsers();
  },

  onShow() {
    this.loadUsers();
  },

  // 加载用户列表
  loadUsers() {
    const users = getUsers();
    this.setData({ userList: users });
  },

  // 切换输入模式
  onInputModeChange(e) {
    this.setData({ inputMode: e.detail.value });
  },

  // 选择已保存用户
  onUserSelect(e) {
    const userId = e.detail.value;
    if (userId) {
      const user = this.data.userList.find(u => u.id === userId);
      if (user) {
        this.setData({
          selectedUserId: userId,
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
    }
  },

  // 表单输入处理
  onInputChange(e) {
    const { field } = e.currentTarget.dataset;
    this.setData({
      [`formData.${field}`]: e.detail.value
    });
  },

  // 查询八字
  onQuery() {
    // 表单验证
    const validation = validateUserForm(this.data.formData);
    if (!validation.isValid) {
      wx.showToast({
        title: getFirstError(validation.errors),
        icon: 'none'
      });
      return;
    }

    this.setData({ isCalculating: true });

    try {
      const { dateType, birthYear, birthMonth, birthDay, birthHour, birthMinute } = this.data.formData;
      
      // 日期转换
      let lunarDate;
      if (dateType === 'solar') {
        lunarDate = solarToLunar(birthYear, birthMonth, birthDay);
      } else {
        lunarDate = { year: birthYear, month: birthMonth, day: birthDay };
      }

      // 计算八字
      const bazi = calculateBazi({
        ...lunarDate,
        hour: birthHour,
        minute: birthMinute
      });

      // 计算五行
      const wuxing = calculateWuxing(bazi);

      this.setData({
        baziResult: {
          ...bazi,
          wuxing,
          lunarDate: formatLunarDate({ ...lunarDate, isLeapMonth: false })
        },
        isCalculating: false
      });
    } catch (error) {
      console.error('计算失败:', error);
      wx.showToast({
        title: '计算失败:' + error.message,
        icon: 'none'
      });
      this.setData({ isCalculating: false });
    }
  },

  // 保存用户
  onSaveUser() {
    try {
      addUser(this.data.formData);
      wx.showToast({
        title: '保存成功',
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
});
