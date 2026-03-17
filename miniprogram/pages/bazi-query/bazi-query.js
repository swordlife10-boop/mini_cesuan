// pages/query/query.js
const { solarToLunar, formatLunarDate } = require('../../utils/dateConverter');
const { calculateBazi, calculateWuxing, calculateDetailedBazi } = require('../../utils/baziCalculator');
const { getUsers, addUser, getUserById } = require('../../utils/userManager');
const { validateUserForm, getFirstError } = require('../../utils/validator');
const { getTodayWeather } = require('../../utils/weatherService');
const { calculateLiupan } = require('../../utils/liupanCalculator');

Page({
  data: {
    // 天气数据
    weatherData: {
      location: '深圳市福田区',
      temperature: '--',
      weather: '加载中',
      updateTime: ''
    },
    // 当前日期时间
    currentDateTime: '',
    // 用户列表
    userList: [],
    // 当前选中的用户ID
    selectedUserId: '',
    // 当前选中的用户信息
    selectedUserInfo: null,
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
    // 日期时间选择器数据
    dateTimeRange: [],
    dateTimeIndex: [30, 0, 0, 0], // 默认1990年1月1日0时
    // 排盘结果
    baziResult: null,
    // 是否正在计算
    isCalculating: false,
    // 当前显示的tab页签
    activeResultTab: 'bazi' // bazi, relation, wuxing, liupan
  },

  onLoad() {
    this.loadWeather();
    this.initDateTimePicker();
    this.updateDateTime();
    this.loadUserList();
    this.updateUsersWithEmoji(); // 为旧用户添加表情头像
    // 每秒更新时间
    this.timeInterval = setInterval(() => {
      this.updateDateTime();
    }, 1000);
  },

  onShow() {
    // 页面显示时刷新天气和时间
    this.loadWeather();
    this.updateDateTime();
    this.loadUserList(); // 刷新用户列表
  },

  onUnload() {
    // 页面卸载时清除定时器
    if (this.timeInterval) {
      clearInterval(this.timeInterval);
    }
  },

  // 更新当前日期时间
  updateDateTime() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const day = now.getDate();
    const hour = now.getHours();
    const minute = String(now.getMinutes()).padStart(2, '0');
    
    // 判断上午/下午
    const period = hour < 12 ? '上午' : '下午';
    // 转换为12小时制
    const hour12 = hour === 0 ? 12 : (hour > 12 ? hour - 12 : hour);
    const hourStr = String(hour12).padStart(2, '0');
    
    this.setData({
      currentDateTime: `${year}年${month}月${day}日${period} ${hourStr}:${minute}`
    });
  },

  // 加载天气数据
  loadWeather() {
    getTodayWeather().then(weather => {
      this.setData({ weatherData: weather });
    }).catch(err => {
      console.error('天气加载失败:', err);
    });
  },

  // 初始化日期时间选择器
  initDateTimePicker() {
    const currentYear = new Date().getFullYear();
    const years = [];
    const months = [];
    const days = [];
    const hours = [];

    // 生成年份数组（1900-当前年份+10）
    for (let i = 1900; i <= currentYear + 10; i++) {
      years.push(i + '年');
    }

    // 生成月份数组
    for (let i = 1; i <= 12; i++) {
      months.push(i + '月');
    }

    // 生成日期数组
    for (let i = 1; i <= 31; i++) {
      days.push(i + '日');
    }

    // 生成小时数组
    for (let i = 0; i < 24; i++) {
      hours.push(i + '时');
    }

    this.setData({
      dateTimeRange: [years, months, days, hours]
    });
  },

  // 日期时间选择器变化
  onDateTimeChange(e) {
    const val = e.detail.value;
    const { dateTimeRange } = this.data;
    
    const birthYear = parseInt(dateTimeRange[0][val[0]]);
    const birthMonth = parseInt(dateTimeRange[1][val[1]]);
    const birthDay = parseInt(dateTimeRange[2][val[2]]);
    const birthHour = parseInt(dateTimeRange[3][val[3]]);
    
    this.setData({
      dateTimeIndex: val,
      'formData.birthYear': birthYear,
      'formData.birthMonth': birthMonth,
      'formData.birthDay': birthDay,
      'formData.birthHour': birthHour,
      'formData.birthMinute': 0
    });
    
    // 更新显示的农历日期
    this.updateDisplayLunarDate();
  },

  // 表单输入处理
  onInputChange(e) {
    const { field } = e.currentTarget.dataset;
    const value = e.detail.value;
    
    // 处理单选框
    if (field === 'gender' || field === 'dateType') {
      this.setData({
        [`formData.${field}`]: value
      });
      
      // 如果是日期类型改变，更新显示的农历日期
      if (field === 'dateType') {
        this.updateDisplayLunarDate();
      }
      return;
    }
    
    // 处理普通输入
    this.setData({
      [`formData.${field}`]: value
    });
  },

  // 更新显示的农历日期
  updateDisplayLunarDate() {
    const { formData, selectedUserInfo } = this.data;
    
    // 如果没有选中用户或者日期不完整，不更新
    if (!selectedUserInfo || !formData.birthYear || !formData.birthMonth || !formData.birthDay) {
      return;
    }
    
    try {
      let lunarDate;
      if (formData.dateType === 'solar') {
        lunarDate = solarToLunar(formData.birthYear, formData.birthMonth, formData.birthDay);
      } else {
        lunarDate = { year: formData.birthYear, month: formData.birthMonth, day: formData.birthDay };
      }
      
      const lunarDateStr = formatLunarDate({ ...lunarDate, isLeapMonth: false });
      
      this.setData({
        'selectedUserInfo.displayLunarDate': lunarDateStr
      });
    } catch (error) {
      console.error('计算农历日期失败:', error);
    }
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

      // 计算详细八字
      const detailedBazi = calculateDetailedBazi({
        ...lunarDate,
        hour: birthHour,
        minute: birthMinute
      });

      // 计算五行
      const wuxing = calculateWuxing(detailedBazi);
      
      // 转换五行数据为数组格式
      const wuxingList = [
        { name: '金', count: wuxing.metal },
        { name: '木', count: wuxing.wood },
        { name: '水', count: wuxing.water },
        { name: '火', count: wuxing.fire },
        { name: '土', count: wuxing.earth }
      ];

      // 计算流盘信息
      const liupan = calculateLiupan(detailedBazi, this.data.formData.gender, birthYear);

      const baziResult = {
        ...detailedBazi,
        wuxingList,
        lunarDate: formatLunarDate({ ...lunarDate, isLeapMonth: false }),
        liupan  // 添加流盘信息
      };

      this.setData({
        baziResult,
        isCalculating: false
      });

      // 保存到全局数据，供AI解析使用
      const app = getApp();
      app.globalData.latestBaziResult = {
        ...baziResult,
        userInfo: this.data.formData
      };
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
    } catch (error) {
      wx.showToast({
        title: error.message,
        icon: 'none'
      });
    }
  },

  // 功能按钮点击事件
  onMBTITest() {
    // 跳转到MBTI测试小程序
    wx.navigateToMiniProgram({
      appId: 'wx1234567890abcdef', // 需要替换为实际的appId
      path: 'pages/index/index', // 目标小程序页面路径
      extraData: {
        from: '八字测算小程序'
      },
      envVersion: 'release', // 正式版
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
  },

  onConstellationTest() {
    wx.showToast({
      title: '星座测试功能开发中',
      icon: 'none'
    });
  },

  onMentalTest() {
    wx.showToast({
      title: '心理健康测试功能开发中',
      icon: 'none'
    });
  },

  onAskQuestion() {
    wx.showToast({
      title: '问一问功能开发中',
      icon: 'none'
    });
  },

  // 加载用户列表
  loadUserList() {
    const users = getUsers();
    this.setData({
      userList: users
    });
  },

  // 添加用户
  onAddUser() {
    wx.navigateTo({
      url: '/pages/user-edit/user-edit'
    });
  },

  // 选择用户
  onSelectUser(e) {
    const userId = e.currentTarget.dataset.userId;
    const user = getUserById(userId);
    
    if (user) {
      // 计算农历日期用于显示
      let lunarDate;
      if (user.dateType === 'solar') {
        lunarDate = solarToLunar(user.birthYear, user.birthMonth, user.birthDay);
      } else {
        lunarDate = { year: user.birthYear, month: user.birthMonth, day: user.birthDay };
      }
      const lunarDateStr = formatLunarDate({ ...lunarDate, isLeapMonth: false });
      
      // 更新选中用户和显示的农历日期
      this.setData({
        selectedUserId: userId,
        selectedUserInfo: {
          ...user,
          displayLunarDate: lunarDateStr
        },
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

  // 切换结果tab
  onResultTabChange(e) {
    const tab = e.currentTarget.dataset.tab;
    this.setData({
      activeResultTab: tab
    });
  },

  onBack() {
    wx.navigateBack();
  },

  // 为已存在的用户添加表情头像
  updateUsersWithEmoji() {
    try {
      const STORAGE_KEY = 'bazi_users';
      const users = wx.getStorageSync(STORAGE_KEY) || [];
      
      let updated = false;
      const updatedUsers = users.map(user => {
        if (!user.emoji) {
          updated = true;
          return {
            ...user,
            emoji: this.generateRandomEmoji()
          };
        }
        return user;
      });
      
      if (updated) {
        wx.setStorageSync(STORAGE_KEY, updatedUsers);
        this.loadUserList(); // 重新加载用户列表
      }
    } catch (error) {
      console.error('更新用户表情失败:', error);
    }
  },

  // 随机生成表情
  generateRandomEmoji() {
    const emojis = [
      '😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣', '🥲', '😊',
      '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰', '😘', '😗', '😙',
      '😚', '😋', '😛', '😝', '😜', '🤪', '🤨', '🧐', '🤓', '😎',
      '🥸', '🤩', '🥳', '😏', '😒', '😞', '😔', '😟', '😕', '🙁',
      '☹️', '😮', '😯', '😲', '🥺', '🥵', '🥶', '😳', '🥴', '😱',
      '😨', '😰', '😬', '😩', '😢', '😭', '😤', '😠', '😡', '🤬',
      '🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🦝', '🐻', '🐼', '🐻‍❄️',
      '🐨', '🐯', '🦁', '🐮', '🐷', '🐽', '🐸', '🐵', '🙈', '🙉',
      '🙊', '🐒', '🐔', '🐧', '🐦', '🐤', '🐣', '🐥', '🦆', '🦢',
      '🦉', '🦤', '🦩', '🦚', '🦜', '🦕', '🦥', '🦖', '🐺', '🐉'
    ];
    return emojis[Math.floor(Math.random() * emojis.length)];
  }
});
