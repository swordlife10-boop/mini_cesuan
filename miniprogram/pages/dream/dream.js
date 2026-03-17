// pages/dream/dream.js
Page({
  data: {
    searchKeyword: '',
    searchResult: null,
    hotDreams: ['蛇', '飞翔', '水', '掉牙', '考试', '追赶', '死亡', '怀孕'],
    categories: [
      { id: 'animal', name: '动物', icon: '🐍' },
      { id: 'plant', name: '植物', icon: '🌲' },
      { id: 'nature', name: '自然', icon: '🌊' },
      { id: 'building', name: '建筑', icon: '🏠' },
      { id: 'person', name: '人物', icon: '👤' },
      { id: 'food', name: '食物', icon: '🍎' },
      { id: 'action', name: '行为', icon: '🏃' },
      { id: 'emotion', name: '情绪', icon: '❤️' }
    ],
    cultureItems: [
      { id: 'fengshui', name: '风水', icon: '☯️' },
      { id: 'bazi', name: '八字', icon: '📿' },
      { id: 'zhouyi', name: '周易', icon: '☰' },
      { id: 'xingzuo', name: '星座', icon: '♈' },
      { id: 'shouxian', name: '手相', icon: '✋' },
      { id: 'minjian', name: '民俗', icon: '🏮' },
      { id: 'minsu', name: '民俗', icon: '🎎' },
      { id: 'wenhua', name: '文化', icon: '📜' }
    ]
  },

  onLoad() {
    // 页面加载时的逻辑
  },

  onSearchInput(e) {
    this.setData({
      searchKeyword: e.detail.value
    });
  },

  onSearch() {
    const keyword = this.data.searchKeyword.trim();
    if (!keyword) {
      wx.showToast({
        title: '请输入梦境关键词',
        icon: 'none'
      });
      return;
    }

    // 跳转到对话页面
    wx.navigateTo({
      url: '/pages/dream-chat/dream-chat'
    });
  },

  onTagTap(e) {
    const keyword = e.currentTarget.dataset.keyword;
    this.setData({
      searchKeyword: keyword
    });
    this.onSearch();
  },

  onCategoryTap(e) {
    const categoryId = e.currentTarget.dataset.category;
    wx.showToast({
      title: '分类功能开发中',
      icon: 'none'
    });
  },

  onCultureTap(e) {
    const cultureId = e.currentTarget.dataset.id;
    const cultureNames = {
      'fengshui': '风水',
      'bazi': '八字',
      'zhouyi': '周易',
      'xingzuo': '星座',
      'shouxian': '手相',
      'minjian': '民俗',
      'minsu': '民俗',
      'wenhua': '文化'
    };
    wx.showToast({
      title: cultureNames[cultureId] + '功能开发中',
      icon: 'none'
    });
  },

  onBack() {
    wx.navigateBack();
  }
});
