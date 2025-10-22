/**
 * 八字计算模块
 * 根据农历生辰计算八字四柱和五行
 */

const { Lunar } = require('lunar-javascript');

/**
 * 计算八字四柱
 * @param {Object} lunarDate - 农历日期对象 {year, month, day, hour, minute}
 * @returns {Object} 八字对象 {yearPillar, monthPillar, dayPillar, hourPillar}
 */
function calculateBazi(lunarDate) {
  // 参数验证
  if (!lunarDate || typeof lunarDate !== 'object') {
    throw new Error('lunarDate必须为对象');
  }

  const { year, month, day, hour, minute } = lunarDate;

  if (year == null || month == null || day == null || hour == null) {
    throw new Error('缺少必填参数');
  }

  if (typeof year !== 'number' || typeof month !== 'number' || 
      typeof day !== 'number' || typeof hour !== 'number') {
    throw new Error('参数类型错误');
  }

  try {
    // 使用lunar-javascript库计算八字
    const lunar = Lunar.fromYmd(year, month, day);
    lunar.setHour(hour);
    if (minute != null) {
      lunar.setMinute(minute);
    }

    // 获取八字
    const eightChar = lunar.getEightChar();

    return {
      yearPillar: {
        heavenlyStem: eightChar.getYearGan(),
        earthlyBranch: eightChar.getYearZhi()
      },
      monthPillar: {
        heavenlyStem: eightChar.getMonthGan(),
        earthlyBranch: eightChar.getMonthZhi()
      },
      dayPillar: {
        heavenlyStem: eightChar.getDayGan(),
        earthlyBranch: eightChar.getDayZhi()
      },
      hourPillar: {
        heavenlyStem: eightChar.getTimeGan(),
        earthlyBranch: eightChar.getTimeZhi()
      }
    };
  } catch (error) {
    throw new Error(`八字计算失败: ${error.message}`);
  }
}

/**
 * 计算五行统计
 * @param {Object} bazi - 八字对象
 * @returns {Object} 五行统计 {metal, wood, water, fire, earth}
 */
function calculateWuxing(bazi) {
  // 天干五行映射
  const ganWuxing = {
    '甲': 'wood', '乙': 'wood',
    '丙': 'fire', '丁': 'fire',
    '戊': 'earth', '己': 'earth',
    '庚': 'metal', '辛': 'metal',
    '壬': 'water', '癸': 'water'
  };

  // 地支五行映射
  const zhiWuxing = {
    '子': 'water', '丑': 'earth',
    '寅': 'wood', '卯': 'wood',
    '辰': 'earth', '巳': 'fire',
    '午': 'fire', '未': 'earth',
    '申': 'metal', '酉': 'metal',
    '戌': 'earth', '亥': 'water'
  };

  // 初始化五行计数
  const wuxing = {
    metal: 0,  // 金
    wood: 0,   // 木
    water: 0,  // 水
    fire: 0,   // 火
    earth: 0   // 土
  };

  // 统计四柱八字的五行
  const pillars = ['yearPillar', 'monthPillar', 'dayPillar', 'hourPillar'];
  
  pillars.forEach(pillar => {
    const { heavenlyStem, earthlyBranch } = bazi[pillar];
    
    // 统计天干五行
    if (ganWuxing[heavenlyStem]) {
      wuxing[ganWuxing[heavenlyStem]]++;
    }
    
    // 统计地支五行
    if (zhiWuxing[earthlyBranch]) {
      wuxing[zhiWuxing[earthlyBranch]]++;
    }
  });

  return wuxing;
}

/**
 * 获取五行属性名称
 * @param {string} wuxingKey - 五行键名
 * @returns {string} 五行中文名
 */
function getWuxingName(wuxingKey) {
  const names = {
    metal: '金',
    wood: '木',
    water: '水',
    fire: '火',
    earth: '土'
  };
  return names[wuxingKey] || '';
}

module.exports = {
  calculateBazi,
  calculateWuxing,
  getWuxingName
};
