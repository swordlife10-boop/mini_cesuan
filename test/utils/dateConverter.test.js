/**
 * 日期转换模块测试
 * 测试公历转农历、日期格式化等功能
 */

const { solarToLunar, formatLunarDate } = require('../../miniprogram/utils/dateConverter');

describe('DateConverter - solarToLunar', () => {
  
  test('TC_DATE_001: 标准公历日期转换', () => {
    const result = solarToLunar(1990, 5, 15);
    expect(result).toEqual({
      year: 1990,
      month: 4,
      day: 21,
      isLeapMonth: false
    });
  });

  test('TC_DATE_002: 跨年日期转换', () => {
    const result = solarToLunar(2000, 2, 5);
    expect(result.year).toBe(1999);
    expect(result.month).toBe(12);
  });

  test('TC_DATE_003: 闰年2月29日转换', () => {
    const result = solarToLunar(2020, 2, 29);
    expect(result).toBeDefined();
    expect(result.year).toBe(2020);
  });

  test('TC_DATE_004: 闰月日期转换', () => {
    const result = solarToLunar(2020, 5, 23);
    expect(result.isLeapMonth).toBe(true);
    expect(result.month).toBe(4);
  });

  test('TC_DATE_ERR_001: 不存在的日期', () => {
    expect(() => solarToLunar(2020, 2, 30)).toThrow();
  });

  test('TC_DATE_ERR_002: 月份超出范围', () => {
    expect(() => solarToLunar(2021, 13, 1)).toThrow();
  });

  test('TC_DATE_ERR_005: 空值处理', () => {
    expect(() => solarToLunar(null, null, null)).toThrow();
    expect(() => solarToLunar()).toThrow();
  });
});

describe('DateConverter - formatLunarDate', () => {
  
  test('TC_DATE_007: 农历日期格式化', () => {
    const result = formatLunarDate({
      year: 1990,
      month: 4,
      day: 21,
      isLeapMonth: false
    });
    expect(result).toBe('1990年四月廿一');
  });

  test('TC_DATE_008: 闰月格式化', () => {
    const result = formatLunarDate({
      year: 2020,
      month: 4,
      day: 1,
      isLeapMonth: true
    });
    expect(result).toBe('2020年闰四月初一');
  });

  test('TC_DATE_009: 初一格式化', () => {
    const result = formatLunarDate({
      year: 2020,
      month: 1,
      day: 1,
      isLeapMonth: false
    });
    expect(result).toContain('初一');
  });

  test('TC_DATE_011: 廿日格式化', () => {
    const result = formatLunarDate({
      year: 2020,
      month: 1,
      day: 20,
      isLeapMonth: false
    });
    expect(result).toContain('二十');
  });
});
