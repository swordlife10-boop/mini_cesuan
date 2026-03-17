// pages/interpret/interpret.js
Page({
  data: {
    interpretations: []
  },

  onLoad() {
    this.loadInterpretations();
  },

  onShow() {
    this.loadInterpretations();
  },

  // 加载解读列表
  loadInterpretations() {
    // TODO: 从本地存储或云端获取解读记录
    const savedResults = wx.getStorageSync('baziResults') || [];
    this.setData({
      interpretations: savedResults
    });
  },

  // 查看详细解读
  onViewDetail(e) {
    const { index } = e.currentTarget.dataset;
    const interpretation = this.data.interpretations[index];
    
    wx.showModal({
      title: interpretation.name + ' 的命盘解读',
      content: '详细解读功能开发中...',
      showCancel: false
    });
  }
});
