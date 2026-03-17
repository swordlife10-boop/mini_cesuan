// pages/dream-chat/dream-chat.js
const { interpretDream } = require('../../utils/dreamService');

Page({
  data: {
    messages: [],
    inputValue: '',
    isLoading: false,
    scrollToView: ''
  },

  onLoad() {
    // 页面加载时初始化
  },

  // 输入框内容变化
  onInputChange(e) {
    this.setData({
      inputValue: e.detail.value
    });
  },

  // 发送消息
  async onSend() {
    const content = this.data.inputValue.trim();
    if (!content) {
      wx.showToast({
        title: '请输入梦境内容',
        icon: 'none'
      });
      return;
    }

    // 添加用户消息
    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: content,
      time: this.formatTime()
    };

    this.setData({
      messages: [...this.data.messages, userMessage],
      inputValue: '',
      isLoading: true,
      scrollToView: `msg-${userMessage.id}`
    });

    try {
      // 调用解梦服务
      const interpretation = await interpretDream(content);

      // 添加AI回复
      const aiMessage = {
        id: Date.now() + 1,
        type: 'ai',
        content: interpretation,
        time: this.formatTime()
      };

      this.setData({
        messages: [...this.data.messages, aiMessage],
        isLoading: false,
        scrollToView: `msg-${aiMessage.id}`
      });
    } catch (error) {
      this.setData({ isLoading: false });
      wx.showToast({
        title: '解梦失败，请重试',
        icon: 'none'
      });
    }
  },

  // 格式化时间
  formatTime() {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  },

  // 返回上一页
  onBack() {
    wx.navigateBack();
  }
});
