/**
 * 日期转换模块
 * 提供公历转农历、日期格式化等功能
 */

const { Lunar, Solar } = require('lunar-javascript');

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

  // 类型检查
  if (typeof year !== 'number' || typeof month !== 'number' || typeof day !== 'number') {
    throw new Error('日期参数必须为数字');
  }

  // 月份范围检查
  if (month < 1 || month > 12) {
    throw new Error('月份必须在1-12之间');
  }

  // 日期范围检查
  if (day < 1 || day > 31) {
    throw new Error('日期必须在1-31之间');
  }

  try {
    // 使用lunar-javascript库进行转换
    const solar = Solar.fromYmd(year, month, day);
    const lunar = solar.getLunar();

    return {
      year: lunar.getYear(),
      month: lunar.getMonth(),
      day: lunar.getDay(),
      isLeapMonth: lunar.getMonth() < 0 // lunar-javascript中闰月month为负数
    };
  } catch (error) {
    throw new Error(`日期转换失败: ${error.message}`);
  }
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
 * @param {number} month - 农历月份 (1-12，闰月为负数)
 * @param {number} day - 农历日 (1-30)
 * @returns {Object} 公历日期对象 {year, month, day}
 */
function lunarToSolar(year, month, day) {
  try {
    const lunar = Lunar.fromYmd(year, month, day);
    const solar = lunar.getSolar();

    return {
      year: solar.getYear(),
      month: solar.getMonth(),
      day: solar.getDay()
    };
  } catch (error) {
    throw new Error(`农历转公历失败: ${error.message}`);
  }
}

module.exports = {
  solarToLunar,
  formatLunarDate,
  lunarToSolar
};
