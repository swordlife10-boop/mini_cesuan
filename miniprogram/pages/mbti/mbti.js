// pages/mbti/mbti.js
Page({
  data: {
    statusBarHeight: 0,
    navBarHeight: 0,
    searchKeyword: '',
    searchResult: null,
    hotDreams: ['蛇', '飞翔', '水', '死亡', '考试', '怀孕', '掉牙', '迷路', '火', '钱'],
    categories: [
      { id: 'animal', name: '动物', icon: '🐾' },
      { id: 'nature', name: '自然', icon: '🌳' },
      { id: 'person', name: '人物', icon: '👥' },
      { id: 'object', name: '物品', icon: '🎁' },
      { id: 'action', name: '行为', icon: '🏃' },
      { id: 'emotion', name: '情感', icon: '💭' },
      { id: 'place', name: '场所', icon: '🏠' },
      { id: 'event', name: '事件', icon: '⚡' }
    ],
    // 解梦数据库（示例数据）
    dreamDatabase: {
      '蛇': {
        keyword: '梦见蛇',
        interpretation: '梦见蛇，通常象征着内心的恐惧、焦虑或潜在的威胁。蛇也可能代表智慧、治愈和转化。如果梦中的蛇是友好的，可能预示着好运和新的开始；如果是攻击性的，则需要警惕周围的小人或危险。',
        fortune: '中吉。近期需要提高警惕，但整体运势平稳，会有贵人相助。'
      },
      '飞翔': {
        keyword: '梦见飞翔',
        interpretation: '梦见飞翔，象征着自由、超越和追求理想。这通常是一个积极的梦境，表示你渴望摆脱束缚，实现自己的抱负。飞得越高越顺利，预示着事业和生活将会有突破性进展。',
        fortune: '大吉。近期运势极佳，事业学业皆有突破，贵人运旺盛。'
      },
      '水': {
        keyword: '梦见水',
        interpretation: '水在梦中有多重含义。清澈的水代表纯洁和情感的流动，浑浊的水可能暗示困扰和不确定性。大水可能象征着情感的泛滥或生活的变动，平静的水面则预示着内心的平和。',
        fortune: '平吉。财运有起伏，情感生活需要平衡，保持冷静应对变化。'
      },
      '死亡': {
        keyword: '梦见死亡',
        interpretation: '梦见死亡并不是凶兆，反而常常象征着结束和新生。它可能代表某个阶段的结束，旧习惯的放弃，或是人生的重大转变。梦见自己死亡可能预示着重生和新的开始。',
        fortune: '转运。旧事物将离去，新机遇即将到来，是人生转折点。'
      },
      '考试': {
        keyword: '梦见考试',
        interpretation: '梦见考试通常反映了内心的焦虑和压力，可能是对工作、生活或人际关系的担忧。考试通过预示着顺利，考试失败则暗示需要更多准备。这个梦境提醒你要正视压力，做好准备。',
        fortune: '小吉。近期会面临考验，但只要充分准备就能顺利通过。'
      },
      '怀孕': {
        keyword: '梦见怀孕',
        interpretation: '梦见怀孕象征着新的开始、创造力和潜力的发展。对于女性，可能代表对母性的渴望；对于男性，可能意味着新计划或项目的孕育。这是一个充满希望的梦境。',
        fortune: '大吉。新的计划或项目将会成功，创造力旺盛，好运连连。'
      },
      '掉牙': {
        keyword: '梦见掉牙',
        interpretation: '梦见掉牙可能象征着失去、变化或成长。在传统解梦中，掉牙可能与亲人的健康有关。心理学角度认为，掉牙代表着对衰老的恐惧或对形象的担忧，也可能暗示着言语方面的问题。',
        fortune: '小凶。需要关注家人健康，注意言行，避免口舌是非。'
      },
      '迷路': {
        keyword: '梦见迷路',
        interpretation: '梦见迷路反映了现实生活中的困惑和迷茫，可能是对未来方向的不确定，或是在重要决策面前的犹豫。这个梦境提醒你需要冷静思考，寻找正确的方向。',
        fortune: '平。需要静下心来思考人生方向，贵人会在关键时刻出现指引。'
      },
      '火': {
        keyword: '梦见火',
        interpretation: '火在梦中是强大的象征，代表激情、愤怒、破坏或净化。温暖的火焰象征着希望和温暖，失控的大火可能警示着情绪失控或危机。控制火焰则预示着掌控力量的提升。',
        fortune: '中吉。事业运势旺盛，但要控制脾气，避免因冲动招致损失。'
      },
      '钱': {
        keyword: '梦见钱',
        interpretation: '梦见钱通常与价值感、自信和能力有关。捡到钱预示着好运，丢钱可能暗示着损失或不安全感。大量金钱可能象征着机遇，但也要警惕贪婪。关注现实中的财务状况和价值观。',
        fortune: '财运吉。近期有财运机会，但要谨慎理财，避免投机取巧。'
      }
    }
  },

  onLoad(options) {
    // 获取系统信息，计算导航栏高度
    try {
      const systemInfo = wx.getSystemInfoSync();
      const statusBarHeight = systemInfo.statusBarHeight || 0;
      const navBarHeight = statusBarHeight + 44;
      this.setData({
        statusBarHeight: statusBarHeight,
        navBarHeight: navBarHeight
      });
    } catch (error) {
      console.error('获取系统信息失败:', error);
      this.setData({
        statusBarHeight: 20,
        navBarHeight: 64
      });
    }
  },

  // 搜索输入
  onSearchInput(e) {
    this.setData({
      searchKeyword: e.detail.value
    });
  },

  // 搜索
  onSearch() {
    const keyword = this.data.searchKeyword.trim();
    if (!keyword) {
      wx.showToast({
        title: '请输入关键词',
        icon: 'none'
      });
      return;
    }

    // 在数据库中查找
    const result = this.data.dreamDatabase[keyword];
    
    if (result) {
      this.setData({
        searchResult: result
      });
    } else {
      // 模糊匹配
      let found = false;
      for (let key in this.data.dreamDatabase) {
        if (keyword.includes(key) || key.includes(keyword)) {
          this.setData({
            searchResult: this.data.dreamDatabase[key]
          });
          found = true;
          break;
        }
      }
      
      if (!found) {
        wx.showToast({
          title: '暂无该梦境解析',
          icon: 'none'
        });
        this.setData({
          searchResult: {
            keyword: keyword,
            interpretation: '抱歉，暂时没有找到关于"' + keyword + '"的解梦内容。梦境的含义因人而异，建议结合自身实际情况理解。一般来说，梦境反映了我们的潜意识和内心状态。',
            fortune: '平。梦境提示您关注内心感受，保持积极心态。'
          }
        });
      }
    }
  },

  // 点击标签
  onTagTap(e) {
    const keyword = e.currentTarget.dataset.keyword;
    this.setData({
      searchKeyword: keyword
    }, () => {
      this.onSearch();
    });
  },

  // 点击分类
  onCategoryTap(e) {
    const category = e.currentTarget.dataset.category;
    const categoryNames = {
      'animal': '动物类',
      'nature': '自然类',
      'person': '人物类',
      'object': '物品类',
      'action': '行为类',
      'emotion': '情感类',
      'place': '场所类',
      'event': '事件类'
    };
    
    wx.showToast({
      title: categoryNames[category] + '梦境解析开发中',
      icon: 'none',
      duration: 2000
    });
  }
});
