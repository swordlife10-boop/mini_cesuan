// pages/ai-chat/ai-chat.js
// 直接定义数据，避免模块引入问题
const baziPool = [
  '甲木', '乙木', '丙火', '丁火', '戊土', '己土', '庚金', '辛金', '壬水', '癸水',
  '子水', '丑土', '寅木', '卯木', '辰土', '巳火', '午火', '未土', '申金', '酉金', '戌土', '亥水',
  '比肩', '劫财', '食神', '伤官', '偏财', '正财', '七杀', '正官', '偏印', '正印',
  '长生', '沐浴', '冠带', '临官', '帝旺', '衰', '病', '死', '墓', '绝', '胎', '养',
  '天乙贵人', '文昌', '驿马', '桃花', '华盖', '羊刃', '孤辰', '寡宿'
];

const mbtiPool = [
  'INTJ', 'INTP', 'ENTJ', 'ENTP',
  'INFJ', 'INFP', 'ENFJ', 'ENFP',
  'ISTJ', 'ISFJ', 'ESTJ', 'ESFJ',
  'ISTP', 'ISFP', 'ESTP', 'ESFP'
];

const constellationPool = [
  '白羊座', '金牛座', '双子座', '巨蟹座', 
  '狮子座', '处女座', '天秤座', '天蝎座',
  '射手座', '摩羯座', '水瓶座', '双鱼座'
];

const aiResponseMap = {
  'bazi_甲木': '甲木如参天大树，挺拔向上。代表开拓进取、积极向上的精神。甲木之人多有领导才能，善于规划，但有时过于刚直，需要学会柔和变通。',
  'mbti_INTJ': 'INTJ（建筑师）是天生的战略家，具有强大的逻辑思维和独立思考能力。',
  'constellation_白羊座': '白羊座（3.21-4.19）是十二星座之首，充满活力和冒险精神。'
};

Page({
  data: {
    // 三个固定栏目
    sections: [
      {
        title: '八字排盘',
        key: 'bazi',
        items: [],
        pool: baziPool
      },
      {
        title: 'MBTI性格',
        key: 'mbti',
        items: [],
        pool: mbtiPool
      },
      {
        title: '星座',
        key: 'constellation',
        items: [],
        pool: constellationPool
      }
    ],
    // 对话消息列表
    chatMessages: [],
    // 消息ID计数器
    messageIdCounter: 1,
    // 滚动到的视图ID
    scrollIntoView: ''
  },

  onLoad(options) {
    // 初始化每个栏目的随机项
    this.initAllSections();
  },

  /**
   * 初始化所有栏目的随机项
   */
  initAllSections() {
    const sections = this.data.sections.map(section => ({
      ...section,
      items: this.getRandomItems(section.pool, 3)
    }));
    this.setData({ sections });
  },

  /**
   * 从池中随机抽取指定数量的不重复项
   */
  getRandomItems(pool, count) {
    const shuffled = [...pool].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, Math.min(count, pool.length));
  },

  /**
   * 刷新指定栏目
   */
  onRefreshSection(e) {
    const { index } = e.currentTarget.dataset;
    const sections = [...this.data.sections];
    const section = sections[index];
    
    // 获取新的随机项（确保与当前不同）
    let newItems = this.getRandomItems(section.pool, 3);
    let attempts = 0;
    while (JSON.stringify(newItems) === JSON.stringify(section.items) && attempts < 10) {
      newItems = this.getRandomItems(section.pool, 3);
      attempts++;
    }
    
    sections[index].items = newItems;
    this.setData({ sections });
  },

  /**
   * 点击标签
   */
  onTagTap(e) {
    const { sectionKey, content } = e.currentTarget.dataset;
    
    // 生成映射键
    const mapKey = `${sectionKey}_${content}`;
    
    // 获取AI回复，如果没有则生成默认回复
    let aiResponse = aiResponseMap[mapKey];
    
    if (!aiResponse) {
      // 生成默认回复
      if (sectionKey === 'bazi') {
        aiResponse = `${content}在八字命理中具有独特的含义和影响力。它代表着某种特质、能量或命运走向，在个人命盘中发挥着重要作用。建议结合具体八字排盘进行综合分析。`;
      } else if (sectionKey === 'mbti') {
        aiResponse = `${content}性格类型具有独特的特征和优势。每种类型都有其独特的思维方式、交往风格和行为模式。了解自己的性格类型有助于更好地认识自我，发挥优势。`;
      } else if (sectionKey === 'constellation') {
        aiResponse = `${content}是黄道十二星座之一，具有独特的性格特征和命运走向。星座不仅影响个人性格，还与情感、事业等多方面相关。了解星座特点可以帮助我们更好地理解自己和他人。`;
      } else {
        aiResponse = `${content}的相关解析内容正在完善中，敬请期待...`;
      }
    }
    
    // 添加用户消息
    const userMessage = {
      id: this.data.messageIdCounter++,
      type: 'user',
      content: content
    };
    
    // 添加AI回复消息
    const aiMessage = {
      id: this.data.messageIdCounter++,
      type: 'ai',
      content: aiResponse
    };
    
    // 更新消息列表
    const chatMessages = [...this.data.chatMessages, userMessage, aiMessage];
    this.setData({ 
      chatMessages,
      messageIdCounter: this.data.messageIdCounter
    });
    
    // 滚动到最新消息
    setTimeout(() => {
      this.setData({
        scrollIntoView: `msg-${aiMessage.id}`
      });
    }, 100);
  },


});
