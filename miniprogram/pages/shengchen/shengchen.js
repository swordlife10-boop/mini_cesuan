// pages/shengchen/shengchen.js
const { solarToLunar, formatLunarDate } = require('../../utils/dateConverter');
const { calculateDetailedBazi, calculateWuxing } = require('../../utils/baziCalculator');
const { calculateLiupan } = require('../../utils/liupanCalculator');
const { getUsers, getUserById } = require('../../utils/userManager');
const { validateUserForm, getFirstError } = require('../../utils/validator');

Page({
  data: {
    userList: [],
    selectedUserId: '',
    selectedUserInfo: null,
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
    dateTimeRange: [],
    dateTimeIndex: [30, 0, 0, 0],
    baziResult: null,
    isCalculating: false,
    activeResultTab: 'bazi'
  },

  onLoad() {
    this.initDateTimePicker();
    this.loadUserList();
  },

  onShow() {
    this.loadUserList();
  },

  initDateTimePicker() {
    const currentYear = new Date().getFullYear();
    const years = [];
    const months = [];
    const days = [];
    const hours = [];

    for (let i = 1900; i <= currentYear + 10; i++) {
      years.push(i + '年');
    }
    for (let i = 1; i <= 12; i++) {
      months.push(i + '月');
    }
    for (let i = 1; i <= 31; i++) {
      days.push(i + '日');
    }
    for (let i = 0; i < 24; i++) {
      hours.push(i + '时');
    }

    this.setData({
      dateTimeRange: [years, months, days, hours]
    });
  },

  loadUserList() {
    const users = getUsers();
    this.setData({ userList: users });
  },

  onAddUser() {
    wx.navigateTo({
      url: '/pages/user-edit/user-edit'
    });
  },

  onSelectUser(e) {
    const userId = e.currentTarget.dataset.userId;
    const user = getUserById(userId);
    
    if (user) {
      let lunarDate;
      if (user.dateType === 'solar') {
        lunarDate = solarToLunar(user.birthYear, user.birthMonth, user.birthDay);
      } else {
        lunarDate = { year: user.birthYear, month: user.birthMonth, day: user.birthDay };
      }
      const lunarDateStr = formatLunarDate({ ...lunarDate, isLeapMonth: false });
      
      this.setData({
        selectedUserId: userId,
        selectedUserInfo: { ...user, displayLunarDate: lunarDateStr },
        formData: {
          name: user.name,
          gender: user.gender,
          dateType: user.dateType,
          birthYear: user.birthYear,
          birthMonth: user.birthMonth,
          birthDay: user.birthDay,
          birthHour: user.birthHour,
          birthMinute: user.birthMinute
        },
        dateTimeIndex: [
          user.birthYear - 1900,
          user.birthMonth - 1,
          user.birthDay - 1,
          user.birthHour
        ]
      });
    }
  },

  onDateTimeChange(e) {
    const val = e.detail.value;
    const { dateTimeRange } = this.data;
    
    this.setData({
      dateTimeIndex: val,
      'formData.birthYear': parseInt(dateTimeRange[0][val[0]]),
      'formData.birthMonth': parseInt(dateTimeRange[1][val[1]]),
      'formData.birthDay': parseInt(dateTimeRange[2][val[2]]),
      'formData.birthHour': parseInt(dateTimeRange[3][val[3]])
    });
  },

  onInputChange(e) {
    const { field } = e.currentTarget.dataset;
    const value = e.detail.value;
    
    if (field === 'gender' || field === 'dateType') {
      this.setData({ [`formData.${field}`]: value });
    } else {
      this.setData({ [`formData.${field}`]: value });
    }
  },

  onQuery() {
    const validation = validateUserForm(this.data.formData);
    if (!validation.isValid) {
      wx.showToast({ title: getFirstError(validation.errors), icon: 'none' });
      return;
    }

    this.setData({ isCalculating: true });

    try {
      const { dateType, birthYear, birthMonth, birthDay, birthHour, birthMinute, gender } = this.data.formData;
      
      let lunarDate;
      if (dateType === 'solar') {
        lunarDate = solarToLunar(birthYear, birthMonth, birthDay);
      } else {
        lunarDate = { year: birthYear, month: birthMonth, day: birthDay };
      }

      const detailedBazi = calculateDetailedBazi({
        ...lunarDate,
        hour: birthHour,
        minute: birthMinute
      });

      const wuxing = calculateWuxing(detailedBazi);
      const wuxingList = [
        { name: '金', count: wuxing.metal },
        { name: '木', count: wuxing.wood },
        { name: '水', count: wuxing.water },
        { name: '火', count: wuxing.fire },
        { name: '土', count: wuxing.earth }
      ];

      const liupan = calculateLiupan(detailedBazi, gender, birthYear);

      this.setData({
        baziResult: {
          ...detailedBazi,
          wuxingList,
          lunarDate: formatLunarDate({ ...lunarDate, isLeapMonth: false }),
          liupan
        },
        isCalculating: false
      });
    } catch (error) {
      console.error('计算失败:', error);
      wx.showToast({ title: '计算失败:' + error.message, icon: 'none' });
      this.setData({ isCalculating: false });
    }
  },

  onResultTabChange(e) {
    this.setData({ activeResultTab: e.currentTarget.dataset.tab });
  },

  onBack() {
    wx.navigateBack();
  }
});