/**
 * 日期转换模块
 * 提供公历转农历、日期格式化等功能
 */

// 农历数据表 (1900-2100)
const lunarInfo = [
  0x04bd8, 0x04ae0, 0x0a570, 0x054d5, 0x0d260, 0x0d950, 0x16554, 0x056a0, 0x09ad0, 0x055d2,
  0x04ae0, 0x0a5b6, 0x0a4d0, 0x0d250, 0x1d255, 0x0b540, 0x0d6a0, 0x0ada2, 0x095b0, 0x14977,
  0x04970, 0x0a4b0, 0x0b4b5, 0x06a50, 0x06d40, 0x1ab54, 0x02b60, 0x09570, 0x052f2, 0x04970,
  0x06566, 0x0d4a0, 0x0ea50, 0x06e95, 0x05ad0, 0x02b60, 0x186e3, 0x092e0, 0x1c8d7, 0x0c950,
  0x0d4a0, 0x1d8a6, 0x0b550, 0x056a0, 0x1a5b4, 0x025d0, 0x092d0, 0x0d2b2, 0x0a950, 0x0b557,
  0x06ca0, 0x0b550, 0x15355, 0x04da0, 0x0a5b0, 0x14573, 0x052b0, 0x0a9a8, 0x0e950, 0x06aa0,
  0x0aea6, 0x0ab50, 0x04b60, 0x0aae4, 0x0a570, 0x05260, 0x0f263, 0x0d950, 0x05b57, 0x056a0,
  0x096d0, 0x04dd5, 0x04ad0, 0x0a4d0, 0x0d4d4, 0x0d250, 0x0d558, 0x0b540, 0x0b6a0, 0x195a6,
  0x095b0, 0x049b0, 0x0a974, 0x0a4b0, 0x0b27a, 0x06a50, 0x06d40, 0x0af46, 0x0ab60, 0x09570,
  0x04af5, 0x04970, 0x064b0, 0x074a3, 0x0ea50, 0x06b58, 0x055c0, 0x0ab60, 0x096d5, 0x092e0,
  0x0c960, 0x0d954, 0x0d4a0, 0x0da50, 0x07552, 0x056a0, 0x0abb7, 0x025d0, 0x092d0, 0x0cab5,
  0x0a950, 0x0b4a0, 0x0baa4, 0x0ad50, 0x055d9, 0x04ba0, 0x0a5b0, 0x15176, 0x052b0, 0x0a930,
  0x07954, 0x06aa0, 0x0ad50, 0x05b52, 0x04b60, 0x0a6e6, 0x0a4e0, 0x0d260, 0x0ea65, 0x0d530,
  0x05aa0, 0x076a3, 0x096d0, 0x04afb, 0x04ad0, 0x0a4d0, 0x1d0b6, 0x0d250, 0x0d520, 0x0dd45,
  0x0b5a0, 0x056d0, 0x055b2, 0x049b0, 0x0a577, 0x0a4b0, 0x0aa50, 0x1b255, 0x06d20, 0x0ada0,
  0x14b63, 0x09370, 0x049f8, 0x04970, 0x064b0, 0x168a6, 0x0ea50, 0x06b20, 0x1a6c4, 0x0aae0,
  0x0a2e0, 0x0d2e3, 0x0c960, 0x0d557, 0x0d4a0, 0x0da50, 0x05d55, 0x056a0, 0x0a6d0, 0x055d4,
  0x052d0, 0x0a9b8, 0x0a950, 0x0b4a0, 0x0b6a6, 0x0ad50, 0x055a0, 0x0aba4, 0x0a5b0, 0x052b0,
  0x0b273, 0x06930, 0x07337, 0x06aa0, 0x0ad50, 0x14b55, 0x04b60, 0x0a570, 0x054e4, 0x0d160,
  0x0e968, 0x0d520, 0x0daa0, 0x16aa6, 0x056d0, 0x04ae0, 0x0a9d4, 0x0a2d0, 0x0d150, 0x0f252,
  0x0d520
];

const solarMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

/**
 * 获取农历某年的闰月，0表示没有闰月
 */
function getLeapMonth(year) {
  return lunarInfo[year - 1900] & 0xf;
}

/**
 * 获取农历某年闰月的天数
 */
function getLeapDays(year) {
  if (getLeapMonth(year)) {
    return (lunarInfo[year - 1900] & 0x10000) ? 30 : 29;
  }
  return 0;
}

/**
 * 获取农历某年的总天数
 */
function getYearDays(year) {
  let sum = 348;
  for (let i = 0x8000; i > 0x8; i >>= 1) {
    sum += (lunarInfo[year - 1900] & i) ? 1 : 0;
  }
  return sum + getLeapDays(year);
}

/**
 * 获取农历某年某月的天数
 */
function getMonthDays(year, month) {
  return (lunarInfo[year - 1900] & (0x10000 >> month)) ? 30 : 29;
}

/**
 * 判断是否闰年
 */
function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

/**
 * 公历转农历
 * @param {number} year - 公历年份
 * @param {number} month - 公历月份 (1-12)
 * @param {number} day - 公历日 (1-31)
 * @returns {Object} 农历日期对象 {year, month, day, isLeapMonth}
 * @throws {Error} 当日期无效或超出范围时抛出异常
 */
function solarToLunar(year, month, day) {
  // 参数验证
  if (year == null || month == null || day == null) {
    throw new Error('日期参数不能为空');
  }

  if (typeof year !== 'number' || typeof month !== 'number' || typeof day !== 'number') {
    throw new Error('日期参数必须为数字');
  }

  if (year < 1900 || year > 2100) {
    throw new Error('年份必须在1900-2100之间');
  }

  if (month < 1 || month > 12) {
    throw new Error('月份必须在1-12之间');
  }

  if (day < 1 || day > 31) {
    throw new Error('日期必须在1-31之间');
  }

  // 验证日期有效性
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    throw new Error(`${year}-${month}-${day} 是无效日期`);
  }

  // 计算从1900年1月31日到目标日期的总天数
  let offset = 0;
  for (let i = 1900; i < year; i++) {
    offset += isLeapYear(i) ? 366 : 365;
  }
  for (let i = 1; i < month; i++) {
    offset += solarMonth[i - 1];
  }
  if (month > 2 && isLeapYear(year)) {
    offset++; // 闰年2月29天
  }
  offset += day - 31; // 1900年1月31日是起点

  // 计算农历年、月、日
  let lunarYear = 1900;
  let lunarMonth = 1;
  let lunarDay = 1;
  let isLeapMonth = false;

  // 找到对应的农历年
  let yearDays = getYearDays(lunarYear);
  while (offset >= yearDays) {
    offset -= yearDays;
    lunarYear++;
    yearDays = getYearDays(lunarYear);
  }

  // 找到对应的农历月
  let leapMonth = getLeapMonth(lunarYear);
  let monthDays = 0;
  
  for (let i = 1; i <= 12; i++) {
    // 闰月
    if (leapMonth > 0 && i === (leapMonth + 1) && !isLeapMonth) {
      i--;
      isLeapMonth = true;
      monthDays = getLeapDays(lunarYear);
    } else {
      monthDays = getMonthDays(lunarYear, i);
    }

    if (offset < monthDays) {
      lunarMonth = i;
      break;
    }

    offset -= monthDays;

    if (isLeapMonth && i === leapMonth) {
      isLeapMonth = false;
    }
  }

  lunarDay = offset + 1;

  return {
    year: lunarYear,
    month: lunarMonth,
    day: lunarDay,
    isLeapMonth: isLeapMonth
  };
}

/**
 * 格式化农历日期
 * @param {Object} lunarDate - 农历日期对象 {year, month, day, isLeapMonth}
 * @returns {string} 格式化后的农历日期字符串，如"1990年四月廿一"
 */
function formatLunarDate(lunarDate) {
  const { year, month, day, isLeapMonth } = lunarDate;

  // 月份数组
  const monthNames = [
    '', '正', '二', '三', '四', '五', '六', 
    '七', '八', '九', '十', '冬', '腊'
  ];

  // 日期数组
  const dayNames = [
    '', '初一', '初二', '初三', '初四', '初五', '初六', '初七', '初八', '初九', '初十',
    '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十',
    '廿一', '廿二', '廿三', '廿四', '廿五', '廿六', '廿七', '廿八', '廿九', '三十'
  ];

  // 处理月份（包括闰月）
  const absMonth = Math.abs(month);
  const monthStr = isLeapMonth ? `闰${monthNames[absMonth]}` : monthNames[absMonth];

  // 格式化输出
  return `${year}年${monthStr}月${dayNames[day]}`;
}

/**
 * 农历转公历
 * @param {number} year - 农历年份
 * @param {number} month - 农历月份 (1-12)
 * @param {number} day - 农历日 (1-30)
 * @param {boolean} isLeapMonth - 是否闰月，默认false
 * @returns {Object} 公历日期对象 {year, month, day}
 * @throws {Error} 当日期无效或超出范围时抛出异常
 */
function lunarToSolar(year, month, day, isLeapMonth = false) {
  // 参数验证
  if (year == null || month == null || day == null) {
    throw new Error('日期参数不能为空');
  }

  if (typeof year !== 'number' || typeof month !== 'number' || typeof day !== 'number') {
    throw new Error('日期参数必须为数字');
  }

  if (year < 1900 || year > 2100) {
    throw new Error('年份必须在1900-2100之间');
  }

  if (month < 1 || month > 12) {
    throw new Error('月份必须在1-12之间');
  }

  if (day < 1 || day > 30) {
    throw new Error('日期必须在1-30之间');
  }

  // 计算从1900年1月31日（农历正月初一）到目标日期的总天数
  let offset = 0;
  
  // 累加年份天数
  for (let i = 1900; i < year; i++) {
    offset += getYearDays(i);
  }
  
  // 累加月份天数
  const leapMonth = getLeapMonth(year);
  for (let i = 1; i < month; i++) {
    offset += getMonthDays(year, i);
    // 如果有闰月且已经过了闰月，需要加上闰月天数
    if (leapMonth > 0 && leapMonth < i) {
      offset += getLeapDays(year);
    }
  }
  
  // 如果是闰月，需要加上当月天数
  if (isLeapMonth && leapMonth === month) {
    offset += getMonthDays(year, month);
  }
  
  // 加上日期
  offset += day - 1; // 减1因为初一是第0天
  
  // 从1900年1月31日开始计算
  const baseDate = new Date(1900, 0, 31);
  const targetDate = new Date(baseDate.getTime() + offset * 24 * 60 * 60 * 1000);
  
  return {
    year: targetDate.getFullYear(),
    month: targetDate.getMonth() + 1,
    day: targetDate.getDate()
  };
}

module.exports = {
  solarToLunar,
  lunarToSolar,
  formatLunarDate
};
