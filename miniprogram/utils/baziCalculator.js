/**
 * 八字计算模块
 * 根据农历生辰计算八字四柱、五行、十神、纳音等
 */

const { solarToLunar, lunarToSolar } = require('./dateConverter');

// 天干
const heavenlyStems = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
// 地支
const earthlyBranches = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

// 天干五行属性
const stemElements = {
  '甲': '木', '乙': '木',
  '丙': '火', '丁': '火',
  '戊': '土', '己': '土',
  '庚': '金', '辛': '金',
  '壬': '水', '癸': '水'
};

// 地支五行属性
const branchElements = {
  '子': '水', '丑': '土',
  '寅': '木', '卯': '木',
  '辰': '土', '巳': '火',
  '午': '火', '未': '土',
  '申': '金', '酉': '金',
  '戌': '土', '亥': '水'
};

// 十神表（相对于日主）
const shiShenMap = {
  '同': '比肩',
  '生': '食神',
  '克': '正官',
  '被生': '正印',
  '被克': '正财'
};

// 纳音表
const nayin = {
  '甲子': '海中金', '乙丑': '海中金',
  '丙寅': '炉中火', '丁卯': '炉中火',
  '戊辰': '大林木', '己巳': '大林木',
  '庚午': '路旁土', '辛未': '路旁土',
  '壬申': '剑锋金', '癸酉': '剑锋金',
  '甲戌': '山头火', '乙亥': '山头火',
  '丙子': '涧下水', '丁丑': '涧下水',
  '戊寅': '城墙土', '己卯': '城墙土',
  '庚辰': '白腊金', '辛巳': '白腊金',
  '壬午': '杨柳木', '癸未': '杨柳木',
  '甲申': '泉中水', '乙酉': '泉中水',
  '丙戌': '屋上土', '丁亥': '屋上土',
  '戊子': '霹霹火', '己丑': '霹霹火',
  '庚寅': '松柏木', '辛卯': '松柏木',
  '壬辰': '长流水', '癸巳': '长流水',
  '甲午': '砂石金', '乙未': '砂石金',
  '丙申': '山下火', '丁酉': '山下火',
  '戊戌': '平地木', '己亥': '平地木',
  '庚子': '壁上土', '辛丑': '壁上土',
  '壬寅': '金箔金', '癸卯': '金箔金',
  '甲辰': '覆灯火', '乙巳': '覆灯火',
  '丙午': '天河水', '丁未': '天河水',
  '戊申': '大驿土', '己酉': '大驿土',
  '庚戌': '钗金金', '辛亥': '钗金金',
  '壬子': '桑柘木', '癸丑': '桑柘木',
  '甲寅': '大溪水', '乙卯': '大溪水',
  '丙辰': '沙中土', '丁巳': '沙中土',
  '戊午': '天上火', '己未': '天上火',
  '庚申': '石榴木', '辛酉': '石榴木',
  '壬戌': '大海水', '癸亥': '大海水'
};

// 地势（长生十二宫）
const diShi = {
  '水': ['长生', '沐浴', '冠带', '临官', '帝旺', '衰', '病', '死', '墓', '绝', '胎', '养'],
  '木': ['临官', '帝旺', '衰', '病', '死', '墓', '绝', '胎', '养', '长生', '沐浴', '冠带'],
  '火': ['帝旺', '衰', '病', '死', '墓', '绝', '胎', '养', '长生', '沐浴', '冠带', '临官'],
  '金': ['病', '死', '墓', '绝', '胎', '养', '长生', '沐浴', '冠带', '临官', '帝旺', '衰'],
  '土': ['帝旺', '衰', '病', '死', '墓', '绝', '胎', '养', '长生', '沐浴', '冠带', '临官']
};

// 地支藏干表
const zhiCangGan = {
  '子': ['癸'],
  '丑': ['己', '癸', '辛'],
  '寅': ['甲', '丙', '戊'],
  '卯': ['乙'],
  '辰': ['戊', '乙', '癸'],
  '巳': ['丙', '庚', '戊'],
  '午': ['丁', '己'],
  '未': ['己', '丁', '乙'],
  '申': ['庚', '壬', '戊'],
  '酉': ['辛'],
  '戌': ['戊', '辛', '丁'],
  '亥': ['壬', '甲']
};

// 地支六冲
const zhiChong = {
  '子': '午', '午': '子',
  '丑': '未', '未': '丑',
  '寅': '申', '申': '寅',
  '卯': '酉', '酉': '卯',
  '辰': '戌', '戌': '辰',
  '巳': '亥', '亥': '巳'
};

// 地支六合
const zhiHe = {
  '子': '丑', '丑': '子',
  '寅': '亥', '亥': '寅',
  '卯': '戌', '戌': '卯',
  '辰': '酉', '酉': '辰',
  '巳': '申', '申': '巳',
  '午': '未', '未': '午'
};

// 地支三合
const zhiSanHe = {
  '申子辰': '水',
  '亥卯未': '木',
  '寅午戌': '火',
  '巳酉丑': '金'
};

// 地支相刑
const zhiXing = {
  '子': ['卯'], '卯': ['子'],  // 子卯相刑
  '寅': ['巳', '申'], '巳': ['寅', '申'], '申': ['寅', '巳'],  // 寅巳申三刑
  '丑': ['戌', '未'], '戌': ['丑', '未'], '未': ['丑', '戌'],  // 丑戌未三刑
  '辰': ['辰'], '午': ['午'], '酉': ['酉'], '亥': ['亥']  // 自刑
};

// 地支相害
const zhiHai = {
  '子': '未', '未': '子',
  '丑': '午', '午': '丑',
  '寅': '巳', '巳': '寅',
  '卯': '辰', '辰': '卯',
  '申': '亥', '亥': '申',
  '酉': '戌', '戌': '酉'
};

// 地支相破
const zhiPo = {
  '子': '酉', '酉': '子',
  '丑': '辰', '辰': '丑',
  '寅': '亥', '亥': '寅',
  '卯': '午', '午': '卯',
  '巳': '申', '申': '巳',
  '未': '戌', '戌': '未'
};

// 天干合化
const ganHe = {
  '甲': { zhi: '己', hua: '土' },
  '己': { zhi: '甲', hua: '土' },
  '乙': { zhi: '庚', hua: '金' },
  '庚': { zhi: '乙', hua: '金' },
  '丙': { zhi: '辛', hua: '水' },
  '辛': { zhi: '丙', hua: '水' },
  '丁': { zhi: '壬', hua: '木' },
  '壬': { zhi: '丁', hua: '木' },
  '戊': { zhi: '癸', hua: '火' },
  '癸': { zhi: '戊', hua: '火' }
};

// 神煞查表
// 天乙贵人（以日干或年干查）
const tianYiGuiRen = {
  '甲': ['丑', '未'],
  '戊': ['丑', '未'],
  '乙': ['子', '申'],
  '己': ['子', '申'],
  '丙': ['亥', '酉'],
  '丁': ['亥', '酉'],
  '庚': ['午', '寅'],
  '辛': ['午', '寅'],
  '壬': ['卯', '巳'],
  '癸': ['卯', '巳']
};

// 文昌贵人（以日干查）
const wenChangGuiRen = {
  '甲': '巳',
  '乙': '午',
  '丙': '申',
  '丁': '酉',
  '戊': '申',
  '己': '酉',
  '庚': '亥',
  '辛': '子',
  '壬': '寅',
  '癸': '卯'
};

// 驿马（以日支或年支查）
const luMa = {
  '寅': '申',
  '午': '申',
  '戌': '申',
  '巳': '亥',
  '酉': '亥',
  '丑': '亥',
  '申': '寅',
  '子': '寅',
  '辰': '寅',
  '亥': '巳',
  '卯': '巳',
  '未': '巳'
};

// 学堂（以年干查）
const xueTang = {
  '甲': '巳',
  '乙': '午',
  '丙': '申',
  '丁': '酉',
  '戊': '申',
  '己': '酉',
  '庚': '亥',
  '辛': '子',
  '壬': '寅',
  '癸': '卯'
};

// 词馆（以年干查）
const ciGuan = {
  '甲': '午',
  '乙': '巳',
  '丙': '酉',
  '丁': '申',
  '戊': '酉',
  '己': '申',
  '庚': '子',
  '辛': '亥',
  '壬': '卯',
  '癸': '寅'
};

// 亡神（以年支或日支查）
const wangShen = {
  '寅': '巳',
  '午': '巳',
  '戌': '巳',
  '巳': '申',
  '酉': '申',
  '丑': '申',
  '申': '亥',
  '子': '亥',
  '辰': '亥',
  '亥': '寅',
  '卯': '寅',
  '未': '寅'
};

// 劫煞（以年支或日支查）
const jieSha = {
  '寅': '巳',
  '午': '巳',
  '戌': '巳',
  '巳': '寅',
  '酉': '寅',
  '丑': '寅',
  '申': '亥',
  '子': '亥',
  '辰': '亥',
  '亥': '申',
  '卯': '申',
  '未': '申'
};

// 灾煞（以年支或日支查）
const zaiSha = {
  '寅': '午',
  '午': '午',
  '戌': '午',
  '巳': '酉',
  '酉': '酉',
  '丑': '酉',
  '申': '子',
  '子': '子',
  '辰': '子',
  '亥': '卯',
  '卯': '卯',
  '未': '卯'
};

// 天德贵人（以月令查）
const tianDe = {
  '1': '丁', // 正月
  '2': '申',
  '3': '壬',
  '4': '辛',
  '5': '亥',
  '6': '甲',
  '7': '癸',
  '8': '寅',
  '9': '丙',
  '10': '乙',
  '11': '巳',
  '12': '庚'
};

// 月德贵人（以月令查）
const yueDe = {
  '1': '丙', // 正月
  '2': '甲',
  '3': '壬',
  '4': '庚',
  '5': '丙',
  '6': '甲',
  '7': '壬',
  '8': '庚',
  '9': '丙',
  '10': '甲',
  '11': '壬',
  '12': '庚'
};

// 天赦（以月令和日干支查）
const tianShe = {
  '春': ['戊寅'],  // 春季：戊寅日
  '夏': ['甲午'],  // 夏季：甲午日
  '秋': ['戊申'],  // 秋季：戊申日
  '冬': ['甲子']   // 冬季：甲子日
};

// 红艳（以日干查）
const hongYan = {
  '甲': '午',
  '乙': '申',
  '丙': '寅',
  '丁': '未',
  '戊': '辰',
  '己': '辰',
  '庚': '戌',
  '辛': '酉',
  '壬': '子',
  '癸': '申'
};

// 孤辰寡宿（以年支查）
const guChenGuaSu = {
  '寅': { guChen: '巳', guaSu: '丑' },
  '午': { guChen: '巳', guaSu: '丑' },
  '戌': { guChen: '巳', guaSu: '丑' },
  '巳': { guChen: '申', guaSu: '辰' },
  '酉': { guChen: '申', guaSu: '辰' },
  '丑': { guChen: '申', guaSu: '辰' },
  '申': { guChen: '亥', guaSu: '未' },
  '子': { guChen: '亥', guaSu: '未' },
  '辰': { guChen: '亥', guaSu: '未' },
  '亥': { guChen: '寅', guaSu: '戌' },
  '卯': { guChen: '寅', guaSu: '戌' },
  '未': { guChen: '寅', guaSu: '戌' }
};

// 羊刃（以日干查）
const yangRen = {
  '甲': '卯',
  '乙': '寅',
  '丙': '午',
  '丁': '巳',
  '戊': '午',
  '己': '巳',
  '庚': '酉',
  '辛': '申',
  '壬': '子',
  '癸': '亥'
};

// 将星（以年支或日支查）
const jiangXing = {
  '寅': '午',
  '午': '午',
  '戌': '午',
  '巳': '酉',
  '酉': '酉',
  '丑': '酉',
  '申': '子',
  '子': '子',
  '辰': '子',
  '亥': '卯',
  '卯': '卯',
  '未': '卯'
};

// 金舆（以日干查）
const jinYu = {
  '甲': '辰',
  '乙': '巳',
  '丙': '未',
  '丁': '申',
  '戊': '未',
  '己': '申',
  '庚': '戌',
  '辛': '亥',
  '壬': '丑',
  '癸': '寅'
};

/**
 * 获取年柱
 */
function getYearPillar(year) {
  // 从1900年开始计算（1900年是庚子年）
  const ganIndex = (year - 4) % 10;
  const zhiIndex = (year - 4) % 12;
  return {
    heavenlyStem: heavenlyStems[ganIndex],
    earthlyBranch: earthlyBranches[zhiIndex]
  };
}

/**
 * 获取月柱
 * 月柱由年干决定，使用五虎遁元起月法
 */
function getMonthPillar(year, month) {
  const yearGanIndex = (year - 4) % 10;
  // 五虎遁元起月表：甲己之年丙作首
  const monthGanBase = [2, 4, 6, 8, 0]; // 甲/己, 乙/庚, 丙/辛, 丁/壬, 戊/癸
  const ganIndex = (monthGanBase[yearGanIndex % 5] + month - 1) % 10;
  const zhiIndex = (month + 1) % 12; // 正月从寅开始
  
  return {
    heavenlyStem: heavenlyStems[ganIndex],
    earthlyBranch: earthlyBranches[zhiIndex]
  };
}

/**
 * 获取日柱
 * 使用公历计算（简化算法）
 */
function getDayPillar(year, month, day) {
  // 使用公历日期计算日柱（基准1900年1月1日为甲戌日）
  // 甲=0, 戌=10
  const baseDate = new Date(1900, 0, 1);
  const targetDate = new Date(year, month - 1, day);
  const days = Math.floor((targetDate - baseDate) / (24 * 60 * 60 * 1000));
  
  const ganIndex = (0 + days) % 10; // 1900-1-1是甲戌日，甲=0
  const zhiIndex = (10 + days) % 12; // 戌=10
  
  return {
    heavenlyStem: heavenlyStems[ganIndex],
    earthlyBranch: earthlyBranches[zhiIndex]
  };
}

/**
 * 获取时柱
 * 时柱由日干决定，使用五鼠遁元起时法
 */
function getHourPillar(dayGanIndex, hour) {
  // 时辰地支：子(23-1), 丑(1-3), 寅(3-5)...
  const zhiIndex = Math.floor((hour + 1) / 2) % 12;
  
  // 五鼠遁元起时表：甲己日甲子时
  const hourGanBase = [0, 2, 4, 6, 8]; // 甲/己, 乙/庚, 丙/辛, 丁/壬, 戊/癸
  const ganIndex = (hourGanBase[dayGanIndex % 5] + zhiIndex) % 10;
  
  return {
    heavenlyStem: heavenlyStems[ganIndex],
    earthlyBranch: earthlyBranches[zhiIndex]
  };
}

/**
 * 计算八字四柱
 * @param {Object} lunarDate - 农历日期对象 {year, month, day, hour, minute, isLeapMonth}
 * @returns {Object} 八字对象 {yearPillar, monthPillar, dayPillar, hourPillar}
 */
function calculateBazi(lunarDate) {
  // 参数验证
  if (!lunarDate || typeof lunarDate !== 'object') {
    throw new Error('lunarDate必须为对象');
  }

  const { year, month, day, hour, minute, isLeapMonth } = lunarDate;

  if (year == null || month == null || day == null || hour == null) {
    throw new Error('缺少必填参数');
  }

  if (typeof year !== 'number' || typeof month !== 'number' || 
      typeof day !== 'number' || typeof hour !== 'number') {
    throw new Error('参数类型错误');
  }

  try {
    const yearPillar = getYearPillar(year);
    const monthPillar = getMonthPillar(year, month);
    
    // 将农历转换为公历，然后计算日柱
    const solarDate = lunarToSolar(year, month, day, isLeapMonth || false);
    const dayPillar = getDayPillar(solarDate.year, solarDate.month, solarDate.day);
    
    const dayGanIndex = heavenlyStems.indexOf(dayPillar.heavenlyStem);
    const hourPillar = getHourPillar(dayGanIndex, hour);

    return {
      yearPillar,
      monthPillar,
      dayPillar,
      hourPillar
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

/**
 * 计算纳音
 * @param {string} gan - 天干
 * @param {string} zhi - 地支
 * @returns {string} 纳音
 */
function getNayin(gan, zhi) {
  return nayin[gan + zhi] || '';
}

/**
 * 计算地势
 * @param {string} gan - 天干
 * @param {string} zhi - 地支
 * @returns {string} 地势
 */
function getDiShi(gan, zhi) {
  const element = stemElements[gan];
  const zhiIndex = earthlyBranches.indexOf(zhi);
  return element && diShi[element] ? diShi[element][zhiIndex] : '';
}

/**
 * 计算十神
 * @param {string} dayGan - 日主天干
 * @param {string} targetGan - 目标天干
 * @returns {string} 十神
 */
function getShiShen(dayGan, targetGan) {
  const dayElement = stemElements[dayGan];
  const targetElement = stemElements[targetGan];
  
  const dayGanIndex = heavenlyStems.indexOf(dayGan);
  const targetGanIndex = heavenlyStems.indexOf(targetGan);
  
  // 判断阴阳
  const dayYinYang = dayGanIndex % 2;
  const targetYinYang = targetGanIndex % 2;
  
  const shishenNames = {
    '同阳': ['比肩', '食神', '偏财', '偏官', '偏印'],
    '同阴': ['比肩', '伤官', '正财', '正官', '正印'],
    '异阴阳': ['劫财', '伤官', '正财', '正官', '正印']
  };
  
  if (dayGan === targetGan) return '比肩';
  
  const wuxingRelation = getWuxingRelation(dayElement, targetElement);
  const yinyang = (dayYinYang === targetYinYang) ? '同' : '异';
  
  const relationMap = {
    '同': 0,
    '生': 1,
    '克': 2,
    '被克': 3,
    '被生': 4
  };
  
  const index = relationMap[wuxingRelation];
  if (yinyang === '同' && dayYinYang === 0) {
    return shishenNames['同阳'][index];
  } else if (yinyang === '同' && dayYinYang === 1) {
    return shishenNames['同阴'][index];
  } else {
    return shishenNames['异阴阳'][index];
  }
}

/**
 * 判断五行相生相克关系
 * @param {string} element1 - 五行1
 * @param {string} element2 - 五行2
 * @returns {string} 关系
 */
function getWuxingRelation(element1, element2) {
  if (element1 === element2) return '同';
  
  const shengMap = {
    '木': '火',
    '火': '土',
    '土': '金',
    '金': '水',
    '水': '木'
  };
  
  const keMap = {
    '木': '土',
    '土': '水',
    '水': '火',
    '火': '金',
    '金': '木'
  };
  
  if (shengMap[element1] === element2) return '生';
  if (shengMap[element2] === element1) return '被生';
  if (keMap[element1] === element2) return '克';
  if (keMap[element2] === element1) return '被克';
  
  return '';
}

/**
 * 计算详细八字信息
 * @param {Object} lunarDate - 农历日期对象
 * @returns {Object} 详细八字信息
 */
function calculateDetailedBazi(lunarDate) {
  const bazi = calculateBazi(lunarDate);
  const dayGan = bazi.dayPillar.heavenlyStem;
  const dayZhi = bazi.dayPillar.earthlyBranch;
  const yearGan = bazi.yearPillar.heavenlyStem;
  const yearZhi = bazi.yearPillar.earthlyBranch;
  const month = lunarDate.month;
  
  // 为每个柱添加详细信息
  const pillars = ['yearPillar', 'monthPillar', 'dayPillar', 'hourPillar'];
  const detailedPillars = {};
  
  pillars.forEach((pillarName, index) => {
    const pillar = bazi[pillarName];
    const gan = pillar.heavenlyStem;
    const zhi = pillar.earthlyBranch;
    
    // 获取藏干信息
    const cangGan = zhiCangGan[zhi] || [];
    const cangGanDetail = cangGan.map(cg => ({
      gan: cg,
      element: stemElements[cg],
      shiShen: getShiShen(dayGan, cg)
    }));
    
    // 计算神煞（传入完整参数）
    const pillarType = ['year', 'month', 'day', 'hour'][index];
    const shenShaList = getShenSha(gan, zhi, dayGan, dayZhi, yearGan, yearZhi, month, pillarType);
    
    detailedPillars[pillarName] = {
      ...pillar,
      ganElement: stemElements[gan],
      zhiElement: branchElements[zhi],
      nayin: getNayin(gan, zhi),
      diShi: getDiShi(gan, zhi),
      shiShen: getShiShen(dayGan, gan),
      cangGan: cangGanDetail,
      ziZuo: getDiShi(dayGan, zhi),  // 日干在此地支的地势
      shenSha: shenShaList  // 神煞列表
    };
  });
  
  // 计算空亡
  const kongWang = getKongWang(bazi.yearPillar.heavenlyStem, bazi.yearPillar.earthlyBranch);
  
  // 计算地支关系
  const zhiRelations = getZhiRelations([
    bazi.yearPillar.earthlyBranch,
    bazi.monthPillar.earthlyBranch,
    bazi.dayPillar.earthlyBranch,
    bazi.hourPillar.earthlyBranch
  ]);
  
  // 计算天干关系
  const ganRelations = getGanRelations([
    bazi.yearPillar.heavenlyStem,
    bazi.monthPillar.heavenlyStem,
    bazi.dayPillar.heavenlyStem,
    bazi.hourPillar.heavenlyStem
  ]);
  
  return {
    ...bazi,
    ...detailedPillars,
    dayMaster: dayGan,
    kongWang,
    zhiRelations,
    ganRelations
  };
}

/**
 * 计算空亡
 * @param {string} yearGan - 年干
 * @param {string} yearZhi - 年支
 * @returns {Array} 空亡地支
 */
function getKongWang(yearGan, yearZhi) {
  const ganIndex = heavenlyStems.indexOf(yearGan);
  const zhiIndex = earthlyBranches.indexOf(yearZhi);
  
  // 空亡计算：找到对应的甲子旬，然后找出缺少的两个地支
  const xunStartIndex = zhiIndex - ganIndex;
  const kongWangZhi = [];
  
  // 10天干配12地支，每旬空2个地支
  const missingIndex1 = (xunStartIndex + 10) % 12;
  const missingIndex2 = (xunStartIndex + 11) % 12;
  
  kongWangZhi.push(earthlyBranches[missingIndex1]);
  kongWangZhi.push(earthlyBranches[missingIndex2]);
  
  return kongWangZhi;
}

/**
 * 计算地支关系
 * @param {Array} zhiList - 地支数组
 * @returns {Object} 地支关系
 */
function getZhiRelations(zhiList) {
  const relations = {
    chong: [],  // 冲
    he: [],     // 合
    xing: [],   // 刑
    hai: [],    // 害
    po: []      // 破
  };
  
  // 检查两两组合
  for (let i = 0; i < zhiList.length; i++) {
    for (let j = i + 1; j < zhiList.length; j++) {
      const zhi1 = zhiList[i];
      const zhi2 = zhiList[j];
      
      // 冲
      if (zhiChong[zhi1] === zhi2) {
        relations.chong.push(`${zhi1}${zhi2}相冲`);
      }
      
      // 合
      if (zhiHe[zhi1] === zhi2) {
        relations.he.push(`${zhi1}${zhi2}合`);
      }
      
      // 刑
      if (zhiXing[zhi1] && zhiXing[zhi1].includes(zhi2)) {
        relations.xing.push(`${zhi1}刑${zhi2}`);
      }
      
      // 害
      if (zhiHai[zhi1] === zhi2) {
        relations.hai.push(`${zhi1}${zhi2}相害`);
      }
      
      // 破
      if (zhiPo[zhi1] === zhi2) {
        relations.po.push(`${zhi1}${zhi2}相破`);
      }
    }
  }
  
  return relations;
}

/**
 * 计算天干关系
 * @param {Array} ganList - 天干数组
 * @returns {Object} 天干关系
 */
function getGanRelations(ganList) {
  const relations = {
    he: []  // 合化
  };
  
  for (let i = 0; i < ganList.length; i++) {
    for (let j = i + 1; j < ganList.length; j++) {
      const gan1 = ganList[i];
      const gan2 = ganList[j];
      
      if (ganHe[gan1] && ganHe[gan1].zhi === gan2) {
        const hua = ganHe[gan1].hua;
        relations.he.push(`${gan1}${gan2}合化${hua}`);
      }
    }
  }
  
  return relations;
}

/**
 * 计算神煞
 * @param {string} gan - 天干
 * @param {string} zhi - 地支
 * @param {string} dayGan - 日干
 * @param {string} dayZhi - 日支
 * @param {string} yearGan - 年干
 * @param {string} yearZhi - 年支
 * @param {number} month - 月份
 * @param {string} pillarType - 柱类型 (year/month/day/hour)
 * @returns {Array} 神煞列表
 */
function getShenSha(gan, zhi, dayGan, dayZhi, yearGan, yearZhi, month, pillarType) {
  const shenShaList = [];
  
  // 天乙贵人（以日干查地支）
  if (tianYiGuiRen[dayGan] && tianYiGuiRen[dayGan].includes(zhi)) {
    shenShaList.push('天乙');
  }
  
  // 文昌贵人（以日干查地支）
  if (wenChangGuiRen[dayGan] === zhi) {
    shenShaList.push('文昌');
  }
  
  // 驿马（以年支或日支查）
  if (luMa[yearZhi] === zhi || luMa[dayZhi] === zhi) {
    shenShaList.push('驿马');
  }
  
  // 学堂（以年干查）
  if (xueTang[yearGan] === zhi) {
    shenShaList.push('学堂');
  }
  
  // 词馆（以年干查）
  if (ciGuan[yearGan] === zhi) {
    shenShaList.push('词馆');
  }
  
  // 亡神（以年支或日支查）
  if (wangShen[yearZhi] === zhi || wangShen[dayZhi] === zhi) {
    shenShaList.push('亡神');
  }
  
  // 劫煞（以年支或日支查）
  if (jieSha[yearZhi] === zhi || jieSha[dayZhi] === zhi) {
    shenShaList.push('劫煞');
  }
  
  // 灾煞（以年支或日支查）
  if (zaiSha[yearZhi] === zhi || zaiSha[dayZhi] === zhi) {
    shenShaList.push('灾煞');
  }
  
  // 将星（以年支或日支查）
  if (jiangXing[yearZhi] === zhi || jiangXing[dayZhi] === zhi) {
    shenShaList.push('将星');
  }
  
  // 桃花（子午卯酉）
  const taoHuaMap = {
    '寅': '卯', '午': '卯', '戌': '卯',
    '巳': '午', '酉': '午', '丑': '午',
    '申': '酉', '子': '酉', '辰': '酉',
    '亥': '子', '卯': '子', '未': '子'
  };
  if (taoHuaMap[yearZhi] === zhi || taoHuaMap[dayZhi] === zhi) {
    shenShaList.push('桃花');
  }
  
  // 华盖（以日干查地支）
  const huaGaiMap = {
    '甲': ['辰', '戌'],
    '乙': ['丑', '未'],
    '丙': ['辰', '戌'],
    '丁': ['丑', '未'],
    '戊': ['辰', '戌'],
    '己': ['丑', '未'],
    '庚': ['辰', '戌'],
    '辛': ['丑', '未'],
    '壬': ['辰', '戌'],
    '癸': ['丑', '未']
  };
  if (huaGaiMap[dayGan] && huaGaiMap[dayGan].includes(zhi)) {
    shenShaList.push('华盖');
  }
  
  // 天德贵人（以月份查）
  if (tianDe[month.toString()] === gan || tianDe[month.toString()] === zhi) {
    shenShaList.push('天德');
  }
  
  // 月德贵人（以月份查）
  if (yueDe[month.toString()] === gan) {
    shenShaList.push('月德');
  }
  
  // 天赦（根据季节查）
  let season = '';
  if (month >= 1 && month <= 3) season = '春';
  else if (month >= 4 && month <= 6) season = '夏';
  else if (month >= 7 && month <= 9) season = '秋';
  else season = '冬';
  
  if (tianShe[season] && tianShe[season].includes(gan + zhi)) {
    shenShaList.push('天赦');
  }
  
  // 红艳（以日干查）
  if (hongYan[dayGan] === zhi) {
    shenShaList.push('红艳');
  }
  
  // 孤辰寡宿（以年支查）
  if (guChenGuaSu[yearZhi]) {
    if (guChenGuaSu[yearZhi].guChen === zhi) {
      shenShaList.push('孤辰');
    }
    if (guChenGuaSu[yearZhi].guaSu === zhi) {
      shenShaList.push('寡宿');
    }
  }
  
  // 羊刃（以日干查）
  if (yangRen[dayGan] === zhi) {
    shenShaList.push('羊刃');
  }
  
  // 金舆（以日干查）
  if (jinYu[dayGan] === zhi) {
    shenShaList.push('金舆');
  }
  
  return shenShaList;
}

module.exports = {
  calculateBazi,
  calculateWuxing,
  getWuxingName,
  calculateDetailedBazi,
  getNayin,
  getDiShi,
  getShiShen,
  getKongWang,
  getZhiRelations,
  getGanRelations,
  getShenSha
};
