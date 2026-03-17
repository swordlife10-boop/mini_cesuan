// utils/weatherService.js

/**
 * 天气服务模块
 * 获取当前手机所在地区的天气信息
 */

/**
 * 获取当前位置信息
 * @returns {Promise<Object>} 位置数据
 */
function getCurrentLocation() {
  return new Promise((resolve, reject) => {
    wx.getLocation({
      type: 'wgs84',
      success: (res) => {
        resolve({
          latitude: res.latitude,
          longitude: res.longitude
        });
      },
      fail: (err) => {
        console.error('获取位置失败:', err);
        reject(err);
      }
    });
  });
}

/**
 * 根据经纬度获取地区名称
 * @param {Number} latitude 纬度
 * @param {Number} longitude 经度
 * @returns {Promise<String>} 地区名称
 */
function getLocationName(latitude, longitude) {
  return new Promise((resolve, reject) => {
    wx.request({
      url: 'https://apis.map.qq.com/ws/geocoder/v1/',
      data: {
        location: `${latitude},${longitude}`,
        key: 'YOUR_TENCENT_MAP_KEY', // 需要替换为真实的腾讯地图API Key
        get_poi: 0
      },
      success: (res) => {
        if (res.data.status === 0) {
          const addr = res.data.result.address_component;
          // 只显示市+区，去掉省份
          let locationName = '';
          if (addr.city) {
            locationName = addr.city;
          }
          if (addr.district) {
            locationName += addr.district;
          }
          // 如果没有获取到市区信息，使用省+市
          if (!locationName && addr.province) {
            locationName = addr.province + (addr.city || '');
          }
          resolve(locationName || '深圳市福田区');
        } else {
          resolve('深圳市福田区');
        }
      },
      fail: () => {
        resolve('深圳市福田区');
      }
    });
  });
}

/**
 * 获取天气数据（使用和风天气API）
 * @param {Number} latitude 纬度
 * @param {Number} longitude 经度
 * @returns {Promise<Object>} 天气数据
 */
function getWeatherData(latitude, longitude) {
  return new Promise((resolve, reject) => {
    // 使用和风天气API（需要注册获取API Key）
    wx.request({
      url: 'https://devapi.qweather.com/v7/weather/now',
      data: {
        location: `${longitude},${latitude}`,
        key: 'YOUR_QWEATHER_API_KEY' // 需要替换为真实的和风天气API Key
      },
      success: (res) => {
        if (res.data.code === '200') {
          const now = res.data.now;
          resolve({
            temperature: now.temp,
            weather: now.text,
            humidity: now.humidity,
            wind: `${now.windDir}${now.windScale}级`
          });
        } else {
          reject(new Error('天气数据获取失败'));
        }
      },
      fail: (err) => {
        reject(err);
      }
    });
  });
}

/**
 * 模拟天气数据（当API不可用时使用）
 * @param {String} location 地区名称
 * @returns {Object} 模拟天气数据
 */
function getMockWeatherData(location) {
  const now = new Date();
  const hour = now.getHours();
  
  let weather = {
    location: location || '深圳市福田区',
    temperature: 20,
    weather: '晴',
    humidity: 65,
    wind: '东南风2级',
    updateTime: `${now.getMonth() + 1}月${now.getDate()}日`
  };
  
  // 根据时间段模拟不同天气
  if (hour >= 6 && hour < 12) {
    weather.weather = '晴';
    weather.temperature = 18 + Math.floor(Math.random() * 5);
  } else if (hour >= 12 && hour < 18) {
    weather.weather = '多云';
    weather.temperature = 22 + Math.floor(Math.random() * 6);
  } else {
    weather.weather = '晴';
    weather.temperature = 16 + Math.floor(Math.random() * 4);
  }
  
  return weather;
}

/**
 * 获取当日天气（主入口函数）
 * @returns {Promise<Object>} 天气数据
 */
function getTodayWeather() {
  return new Promise(async (resolve, reject) => {
    try {
      // 1. 获取当前位置
      const location = await getCurrentLocation();
      
      // 2. 获取地区名称
      const locationName = await getLocationName(location.latitude, location.longitude);
      
      // 3. 获取天气数据
      const weatherData = await getWeatherData(location.latitude, location.longitude);
      
      // 4. 组合返回数据
      const now = new Date();
      resolve({
        location: locationName,
        temperature: weatherData.temperature,
        weather: weatherData.weather,
        humidity: weatherData.humidity,
        wind: weatherData.wind,
        updateTime: `${now.getMonth() + 1}月${now.getDate()}日`
      });
    } catch (err) {
      console.warn('获取天气失败，使用模拟数据:', err);
      // 如果获取失败，使用模拟数据
      resolve(getMockWeatherData('深圳市福田区'));
    }
  });
}

/**
 * 格式化天气显示文本
 * @param {Object} weatherData 天气数据
 * @returns {String} 格式化后的天气文本
 */
function formatWeatherText(weatherData) {
  return `${weatherData.location} ${weatherData.weather} ${weatherData.temperature}°C`;
}

module.exports = {
  getTodayWeather,
  formatWeatherText
};
