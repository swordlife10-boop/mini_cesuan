/**
 * 流盘计算模块
 * 计算大运、流年、流月等信息
 */

// 天干
const heavenlyStems = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
// 地支
const earthlyBranches = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

/**
 * 计算大运
 * @param {Object} bazi - 八字对象
 * @param {string} gender - 性别 'male' 或 'female'
 * @param {number} birthYear - 出生年份
 * @returns {Array} 大运数组
 */
function calculateDayun(bazi, gender, birthYear) {
  const yearGan = bazi.yearPillar.heavenlyStem;
  const monthGan = bazi.monthPillar.heavenlyStem;
  const monthZhi = bazi.monthPillar.earthlyBranch;
  
  // 判断阳年还是阴年（甲丙戊庚壬为阳，乙丁己辛癸为阴）
  const yangGan = ['甲', '丙', '戊', '庚', '壬'];
  const isYangYear = yangGan.includes(yearGan);
  
  // 男阳女阴顺行，男阴女阳逆行
  const isForward = (gender === 'male' && isYangYear) || (gender === 'female' && !isYangYear);
  
  const monthGanIndex = heavenlyStems.indexOf(monthGan);
  const monthZhiIndex = earthlyBranches.indexOf(monthZhi);
  
  // 生成10步大运（每步10年）
  const dayunList = [];
  const currentYear = new Date().getFullYear();
  
  for (let i = 0; i < 10; i++) {
    const offset = isForward ? i + 1 : -i - 1;
    const ganIndex = (monthGanIndex + offset + 10) % 10;
    const zhiIndex = (monthZhiIndex + offset + 12) % 12;
    
    const startAge = i * 10;
    const startYear = birthYear + startAge;
    const endYear = startYear + 9;
    
    dayunList.push({
      gan: heavenlyStems[ganIndex],
      zhi: earthlyBranches[zhiIndex],
      startAge: startAge,
      endAge: startAge + 9,
      startYear: startYear,
      endYear: endYear,
      isCurrent: currentYear >= startYear && currentYear <= endYear
    });
  }
  
  return dayunList;
}

/**
 * 计算流年
 * @param {number} year - 年份
 * @returns {Object} 流年信息
 */
function calculateLiunian(year) {
  const ganIndex = (year - 4) % 10;
  const zhiIndex = (year - 4) % 12;
  
  return {
    year: year,
    gan: heavenlyStems[ganIndex],
    zhi: earthlyBranches[zhiIndex],
    label: `${year}年 ${heavenlyStems[ganIndex]}${earthlyBranches[zhiIndex]}`
  };
}

/**
 * 计算流月
 * @param {number} year - 年份
 * @param {number} month - 月份
 * @returns {Object} 流月信息
 */
function calculateLiuyue(year, month) {
  const yearGanIndex = (year - 4) % 10;
  const monthGanBase = [2, 4, 6, 8, 0]; // 甲/己, 乙/庚, 丙/辛, 丁/壬, 戊/癸
  const ganIndex = (monthGanBase[yearGanIndex % 5] + month - 1) % 10;
  const zhiIndex = (month + 1) % 12; // 正月从寅开始
  
  const monthNames = ['正月', '二月', '三月', '四月', '五月', '六月', 
                      '七月', '八月', '九月', '十月', '冬月', '腊月'];
  
  return {
    month: month,
    monthName: monthNames[month - 1],
    gan: heavenlyStems[ganIndex],
    zhi: earthlyBranches[zhiIndex],
    label: `${monthNames[month - 1]} ${heavenlyStems[ganIndex]}${earthlyBranches[zhiIndex]}`
  };
}

/**
 * 计算当前大运
 * @param {Array} dayunList - 大运列表
 * @returns {Object} 当前大运
 */
function getCurrentDayun(dayunList) {
  return dayunList.find(dayun => dayun.isCurrent) || dayunList[0];
}

/**
 * 计算完整流盘信息
 * @param {Object} bazi - 八字对象
 * @param {string} gender - 性别
 * @param {number} birthYear - 出生年份
 * @returns {Object} 流盘信息
 */
function calculateLiupan(bazi, gender, birthYear) {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;
  
  // 计算大运
  const dayunList = calculateDayun(bazi, gender, birthYear);
  const currentDayun = getCurrentDayun(dayunList);
  
  // 计算流年
  const liunian = calculateLiunian(currentYear);
  
  // 计算流月
  const liuyue = calculateLiuyue(currentYear, currentMonth);
  
  // 计算近3年流年
  const liunianList = [];
  for (let i = -1; i <= 1; i++) {
    liunianList.push(calculateLiunian(currentYear + i));
  }
  
  return {
    currentDayun,      // 当前大运
    dayunList,         // 大运列表
    liunian,           // 当前流年
    liunianList,       // 近3年流年
    liuyue,            // 当前流月
    birthYear,         // 出生年份
    currentAge: currentYear - birthYear  // 当前年龄
  };
}

module.exports = {
  calculateDayun,
  calculateLiunian,
  calculateLiuyue,
  getCurrentDayun,
  calculateLiupan
};
