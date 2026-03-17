/**
 * 用户管理模块测试
 */

// Mock微信API
global.wx = {
  getStorageSync: jest.fn(() => []),
  setStorageSync: jest.fn(),
  clearStorageSync: jest.fn()
};

const { addUser, getUsers, getUserById, updateUser, deleteUser } = require('../../miniprogram/utils/userManager');

describe('UserManager - addUser', () => {
  
  beforeEach(() => {
    wx.clearStorageSync.mockClear();
    wx.getStorageSync.mockClear();
    wx.setStorageSync.mockClear();
    wx.getStorageSync.mockReturnValue([]);
  });

  test('TC_USER_001: 新增用户 - 标准数据', () => {
    const userData = {
      name: '张三',
      gender: 'male',
      dateType: 'lunar',
      birthYear: 1990,
      birthMonth: 4,
      birthDay: 21,
      birthHour: 8,
      birthMinute: 30
    };
    
    const result = addUser(userData);
    
    expect(result).toHaveProperty('id');
    expect(result.id).toBeTruthy();
    expect(result.name).toBe('张三');
    expect(result).toHaveProperty('createdAt');
    expect(result).toHaveProperty('updatedAt');
  });

  test('TC_USER_ERR_001: 新增用户 - 缺少必填字段', () => {
    const userData = {
      gender: 'male',
      dateType: 'lunar'
    };
    
    expect(() => addUser(userData)).toThrow();
  });

  test('TC_USER_ERR_002: 新增用户 - 非法字段值', () => {
    const userData = {
      name: '张三',
      gender: 'invalid',
      dateType: 'lunar',
      birthYear: 1990,
      birthMonth: 4,
      birthDay: 21,
      birthHour: 8,
      birthMinute: 30
    };
    
    expect(() => addUser(userData)).toThrow();
  });
});

describe('UserManager - getUsers', () => {
  
  beforeEach(() => {
    wx.getStorageSync.mockReturnValue([]);
  });

  test('TC_USER_004: 查询所有用户 - 空列表', () => {
    const result = getUsers();
    expect(result).toEqual([]);
  });
});

describe('UserManager - deleteUser', () => {
  
  test('TC_USER_014: 删除用户 - 不存在的用户', () => {
    wx.getStorageSync.mockReturnValue([]);
    const result = deleteUser('non-exist-id');
    expect(result).toBeDefined();
  });
});
