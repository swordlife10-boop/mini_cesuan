/**
 * 八字计算模块测试
 */

const { calculateBazi, calculateWuxing } = require('../../miniprogram/utils/baziCalculator');

describe('BaziCalculator - calculateBazi', () => {
  
  test('TC_BAZI_001: 标准案例四柱计算', () => {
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
    expect(result.yearPillar).toHaveProperty('heavenlyStem');
    expect(result.yearPillar).toHaveProperty('earthlyBranch');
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
