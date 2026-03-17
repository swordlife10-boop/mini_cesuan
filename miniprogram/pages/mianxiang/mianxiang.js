// pages/mianxiang/mianxiang.js
Page({
  data: {
    features: [
      { name: '五官分析', icon: '👁️', desc: '眼耳鼻口眉形状解读' },
      { name: '面相轮廓', icon: '📐', desc: '脸型与命运关联' },
      { name: '气色分析', icon: '✨', desc: '面部光泽与健康' },
      { name: '痣相解读', icon: '🔴', desc: '痣的位置与含义' }
    ]
  },

  onLoad() {
    console.log('面相页面加载');
  },

  onFeatureTap(e) {
    const { name } = e.currentTarget.dataset;
    wx.showToast({
      title: `${name}功能开发中`,
      icon: 'none'
    });
  },

  onUploadPhoto() {
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: () => {
        wx.showToast({
          title: '面相分析功能开发中',
          icon: 'none'
        });
      }
    });
  },

  onBack() {
    wx.navigateBack();
  }
});