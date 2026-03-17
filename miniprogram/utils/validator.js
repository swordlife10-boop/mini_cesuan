/**
 * 表单验证模块
 * 提供用户信息表单的验证功能
 */

/**
 * 验证用户表单
 * @param {Object} formData - 表单数据
 * @returns {Object} 验证结果 {isValid, errors}
 */
function validateUserForm(formData) {
  console.log('=== validateUserForm called ===');
  console.log('formData:', JSON.stringify(formData, null, 2));
  
  const errors = {};

  // 姓名验证
  if (!formData.name || formData.name.trim() === '') {
    console.log('validation failed: name is empty');
    errors.name = '请输入姓名';
  } else if (formData.name.length > 20) {
    console.log('validation failed: name too long');
    errors.name = '姓名长度不能超过20个字符';
  }

  // 性别验证
  if (!formData.gender) {
    errors.gender = '请选择性别';
  } else if (!['male', 'female'].includes(formData.gender)) {
    errors.gender = '性别值无效';
  }

  // 日期类型验证
  if (!formData.dateType) {
    errors.dateType = '请选择日期类型';
  }

  // 日期验证
  if (!formData.birthYear || !formData.birthMonth || !formData.birthDay) {
    errors.birthDate = '请选择出生日期';
  } else {
    // 验证日期合法性
    const year = formData.birthYear;
    const month = formData.birthMonth;
    const day = formData.birthDay;

    if (year < 1900 || year > 2100) {
      errors.birthDate = '年份超出范围(1900-2100)';
    }

    // 检查日期是否存在
    if (formData.dateType === 'solar') {
      const date = new Date(year, month - 1, day);
      if (date.getFullYear() !== year || 
          date.getMonth() !== month - 1 || 
          date.getDate() !== day) {
        errors.birthDate = '日期不合法，请重新选择';
      }
    }
  }

  // 时间验证
  if (formData.birthHour == null || formData.birthMinute == null) {
    errors.birthTime = '请选择出生时间';
  } else {
    if (formData.birthHour < 0 || formData.birthHour > 23) {
      errors.birthTime = '时间不合法';
    }
    if (formData.birthMinute < 0 || formData.birthMinute > 59) {
      errors.birthTime = '时间不合法';
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}

/**
 * 显示错误提示
 * @param {Object} errors - 错误对象
 * @returns {string} 第一个错误信息
 */
function getFirstError(errors) {
  const keys = Object.keys(errors);
  return keys.length > 0 ? errors[keys[0]] : '';
}

module.exports = {
  validateUserForm,
  getFirstError
};
