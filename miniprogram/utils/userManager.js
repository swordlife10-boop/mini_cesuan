/**
 * 用户管理模块
 * 提供用户信息的增删改查功能
 */

const STORAGE_KEY = 'bazi_users';
const MAX_USER_COUNT = 50;

/**
 * 生成唯一ID
 * @returns {string} 唯一标识符
 */
function generateId() {
  return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * 随机生成表情包头像
 * @returns {string} 表情符号
 */
function generateRandomEmoji() {
  const emojis = [
    '😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣', '🥲', '😊',
    '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰', '😘', '😗', '😙',
    '😚', '😋', '😛', '😝', '😜', '🤪', '🤨', '🧐', '🤓', '😎',
    '🥸', '🤩', '🥳', '😏', '😒', '😞', '😔', '😟', '😕', '🙁',
    '☹️', '😮', '😯', '😲', '🥺', '🥵', '🥶', '😳', '🥴', '😱',
    '😨', '😰', '😬', '😩', '😢', '😭', '😤', '😠', '😡', '🤬',
    '🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🦝', '🐻', '🐼', '🐻‍❄️',
    '🐨', '🐯', '🦁', '🐮', '🐷', '🐽', '🐸', '🐵', '🙈', '🙉',
    '🙊', '🐒', '🐔', '🐧', '🐦', '🐤', '🐣', '🐥', '🦆', '🦢',
    '🦉', '🦤', '🦩', '🦚', '🦜', '🦕', '🦥', '🦖', '🐺', '🐉'
  ];
  return emojis[Math.floor(Math.random() * emojis.length)];
}

/**
 * 验证用户数据
 * @param {Object} userData - 用户数据
 * @throws {Error} 验证失败时抛出异常
 */
function validateUserData(userData) {
  console.log('=== validateUserData called ===');
  console.log('userData:', JSON.stringify(userData, null, 2));
  
  // 必填字段检查
  const requiredFields = ['name', 'gender', 'dateType', 'birthYear', 'birthMonth', 'birthDay', 'birthHour', 'birthMinute'];
  
  for (const field of requiredFields) {
    const value = userData[field];
    console.log(`checking field ${field}:`, value, typeof value);
    if (value == null || value === undefined) {
      console.error(`validation failed: missing field ${field}`);
      throw new Error(`缺少必填字段: ${field}`);
    }
  }

  // 姓名验证
  if (typeof userData.name !== 'string' || userData.name.trim() === '') {
    throw new Error('请输入姓名');
  }
  if (userData.name.length > 20) {
    throw new Error('姓名长度不能超过20个字符');
  }

  // 性别验证
  if (!['male', 'female'].includes(userData.gender)) {
    throw new Error('性别值无效');
  }

  // 日期类型验证
  if (!['solar', 'lunar'].includes(userData.dateType)) {
    throw new Error('日期类型无效');
  }

  // 日期范围验证
  if (userData.birthYear < 1900 || userData.birthYear > 2100) {
    throw new Error('年份超出范围');
  }
  if (userData.birthMonth < 1 || userData.birthMonth > 12) {
    throw new Error('月份超出范围');
  }
  if (userData.birthDay < 1 || userData.birthDay > 31) {
    throw new Error('日期超出范围');
  }
  if (userData.birthHour < 0 || userData.birthHour > 23) {
    throw new Error('小时超出范围');
  }
  if (userData.birthMinute < 0 || userData.birthMinute > 59) {
    throw new Error('分钟超出范围');
  }
}

/**
 * 新增用户
 * @param {Object} userData - 用户数据
 * @returns {Object} 添加后的用户对象（包含id和时间戳）
 */
function addUser(userData) {
  console.log('=== addUser called ===');
  console.log('userData:', JSON.stringify(userData, null, 2));
  
  // 验证用户数据
  try {
    validateUserData(userData);
    console.log('validateUserData passed');
  } catch (error) {
    console.error('validateUserData failed:', error.message);
    throw error;
  }

  // 获取现有用户列表
  const users = getUsers();
  console.log('current users count:', users.length);

  // 检查用户数量限制
  if (users.length >= MAX_USER_COUNT) {
    throw new Error(`超过最大用户数限制(${MAX_USER_COUNT})`);
  }

  // 生成新用户对象
  const newUser = {
    id: generateId(),
    ...userData,
    emoji: generateRandomEmoji(), // 添加随机表情头像
    createdAt: Date.now(),
    updatedAt: Date.now()
  };
  console.log('new user created:', newUser);

  // 添加到列表
  users.push(newUser);

  // 保存到本地存储
  try {
    wx.setStorageSync(STORAGE_KEY, users);
    console.log('user saved to storage');
  } catch (error) {
    console.error('save to storage failed:', error);
    throw new Error('保存失败，请稍后重试');
  }

  return newUser;
}

/**
 * 获取所有用户
 * @returns {Array} 用户列表
 */
function getUsers() {
  try {
    const users = wx.getStorageSync(STORAGE_KEY);
    return Array.isArray(users) ? users : [];
  } catch (error) {
    console.error('读取用户数据失败:', error);
    return [];
  }
}

/**
 * 根据ID获取用户
 * @param {string} userId - 用户ID
 * @returns {Object|null} 用户对象，不存在则返回null
 */
function getUserById(userId) {
  const users = getUsers();
  return users.find(u => u.id === userId) || null;
}

/**
 * 更新用户信息
 * @param {string} userId - 用户ID
 * @param {Object} updates - 要更新的字段
 * @returns {Object} 更新后的用户对象
 */
function updateUser(userId, updates) {
  const users = getUsers();
  const index = users.findIndex(u => u.id === userId);

  if (index === -1) {
    throw new Error('用户不存在');
  }

  // 合并更新数据
  const updatedUser = {
    ...users[index],
    ...updates,
    id: userId, // 确保ID不被修改
    createdAt: users[index].createdAt, // 确保创建时间不被修改
    updatedAt: Date.now() // 更新时间戳
  };

  // 验证更新后的数据
  validateUserData(updatedUser);

  // 更新列表
  users[index] = updatedUser;

  // 保存到本地存储
  try {
    wx.setStorageSync(STORAGE_KEY, users);
  } catch (error) {
    throw new Error('更新失败，请稍后重试');
  }

  return updatedUser;
}

/**
 * 删除用户
 * @param {string} userId - 用户ID
 * @returns {boolean} 删除成功返回true
 */
function deleteUser(userId) {
  const users = getUsers();
  const filteredUsers = users.filter(u => u.id !== userId);

  // 保存到本地存储
  try {
    wx.setStorageSync(STORAGE_KEY, filteredUsers);
    return true;
  } catch (error) {
    throw new Error('删除失败，请稍后重试');
  }
}

module.exports = {
  addUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  MAX_USER_COUNT
};
