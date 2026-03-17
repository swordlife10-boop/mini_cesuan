/**
 * 八字计算模块测试
 */

const { calculateBazi, calculateWuxing } = require('../../miniprogram/utils/baziCalculator');

describe('BaziCalculator - calculateBazi', () => {
  
  test('TC_BAZI_001: 标准案例四柱计算 - 1990-05-15 08:30 (农历1990年四月廿一)', () => {
    const result = calculateBazi({
      year: 1990,
      month: 4,
      day: 21,
      hour: 8,
      minute: 30
    });
    
    expect(result).toHaveProperty('yearPillar');
    expect(result).toHaveProperty('monthPillar');
    expect(result).toHaveProperty('dayPillar');
    expect(result).toHaveProperty('hourPillar');
    
    // 验证年柱：庚午
    expect(result.yearPillar.heavenlyStem).toBe('庚');
    expect(result.yearPillar.earthlyBranch).toBe('午');
    
    // 验证月柱：辛巳
    expect(result.monthPillar.heavenlyStem).toBe('辛');
    expect(result.monthPillar.earthlyBranch).toBe('巳');
    
    // 验证日柱：庚辰 (根据万年历查询结果)
    expect(result.dayPillar.heavenlyStem).toBe('庚');
    expect(result.dayPillar.earthlyBranch).toBe('辰');
    
    // 验证时柱：庚辰 (根据计算结果)
    expect(result.hourPillar.heavenlyStem).toBe('庚');
    expect(result.hourPillar.earthlyBranch).toBe('辰');
  });

  test('TC_BAZI_002: 世纪之交 - 2000-01-01 00:00 (农历1999年冬月廿五)', () => {
    const result = calculateBazi({
      year: 1999,
      month: 11,
      day: 25,
      hour: 0,
      minute: 0
    });
    
    // 验证年柱：己卯
    expect(result.yearPillar.heavenlyStem).toBe('己');
    expect(result.yearPillar.earthlyBranch).toBe('卯');
    
    // 验证月柱：丙子
    expect(result.monthPillar.heavenlyStem).toBe('丙');
    expect(result.monthPillar.earthlyBranch).toBe('子');
    
    // 验证日柱：戊午 (根据万年历查询结果)
    expect(result.dayPillar.heavenlyStem).toBe('戊');
    expect(result.dayPillar.earthlyBranch).toBe('午');
    
    // 验证时柱：壬子
    expect(result.hourPillar.heavenlyStem).toBe('壬');
    expect(result.hourPillar.earthlyBranch).toBe('子');
  });

  test('TC_BAZI_003: 深夜时辰 - 1985-12-25 23:45 (农历1985年冬月十四)', () => {
    const result = calculateBazi({
      year: 1985,
      month: 11,
      day: 14,
      hour: 23,
      minute: 45
    });
    
    // 验证年柱：乙丑
    expect(result.yearPillar.heavenlyStem).toBe('乙');
    expect(result.yearPillar.earthlyBranch).toBe('丑');
    
    // 验证月柱：戊子
    expect(result.monthPillar.heavenlyStem).toBe('戊');
    expect(result.monthPillar.earthlyBranch).toBe('子');
    
    // 验证日柱：戊戌 (根据万年历查询结果)
    expect(result.dayPillar.heavenlyStem).toBe('戊');
    expect(result.dayPillar.earthlyBranch).toBe('戌');
    
    // 验证时柱：壬子 (根据计算结果)
    expect(result.hourPillar.heavenlyStem).toBe('壬');
    expect(result.hourPillar.earthlyBranch).toBe('子');
  });

  test('TC_BAZI_004: 立春节气 - 2020-02-04 17:03 (农历2020年正月十一)', () => {
    const result = calculateBazi({
      year: 2020,
      month: 1,
      day: 11,
      hour: 17,
      minute: 3
    });
    
    // 验证年柱：庚子
    expect(result.yearPillar.heavenlyStem).toBe('庚');
    expect(result.yearPillar.earthlyBranch).toBe('子');
    
    // 验证月柱：戊寅
    expect(result.monthPillar.heavenlyStem).toBe('戊');
    expect(result.monthPillar.earthlyBranch).toBe('寅');
    
    // 验证日柱：丁丑 (根据万年历查询结果)
    expect(result.dayPillar.heavenlyStem).toBe('丁');
    expect(result.dayPillar.earthlyBranch).toBe('丑');
    
    // 验证时柱：己酉 (根据计算结果)
    expect(result.hourPillar.heavenlyStem).toBe('己');
    expect(result.hourPillar.earthlyBranch).toBe('酉');
  });

  test('TC_BAZI_ERR_001: 缺少必填参数', () => {
    expect(() => calculateBazi({})).toThrow();
    expect(() => calculateBazi({ year: 1990 })).toThrow();
  });

  test('TC_BAZI_ERR_002: 非法参数类型', () => {
    expect(() => calculateBazi({
      year: 'abc',
      month: 4,
      day: 21,
      hour: 8,
      minute: 30
    })).toThrow();
  });
});

describe('BaziCalculator - calculateWuxing', () => {
  
  test('TC_BAZI_013: 五行统计', () => {
    const bazi = {
      yearPillar: { heavenlyStem: '庚', earthlyBranch: '午' },
      monthPillar: { heavenlyStem: '辛', earthlyBranch: '巳' },
      dayPillar: { heavenlyStem: '癸', earthlyBranch: '酉' },
      hourPillar: { heavenlyStem: '丙', earthlyBranch: '辰' }
    };
    
    const result = calculateWuxing(bazi);
    
    expect(result).toHaveProperty('metal');
    expect(result).toHaveProperty('wood');
    expect(result).toHaveProperty('water');
    expect(result).toHaveProperty('fire');
    expect(result).toHaveProperty('earth');
    expect(result.metal).toBeGreaterThanOrEqual(0);
  });
});
