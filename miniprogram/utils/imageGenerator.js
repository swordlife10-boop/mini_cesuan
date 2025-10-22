/**
 * Canvas图片生成模块
 * 将排盘结果渲染为图片
 */

/**
 * 生成排盘图片
 * @param {Object} baziData - 排盘数据
 * @param {Object} userInfo - 用户信息
 * @returns {Promise<string>} 图片临时路径
 */
function generateBaziImage(baziData, userInfo) {
  return new Promise((resolve, reject) => {
    const query = wx.createSelectorQuery();
    query.select('#baziCanvas').fields({ node: true, size: true }).exec((res) => {
      if (!res[0]) {
        reject(new Error('Canvas节点未找到'));
        return;
      }

      const canvas = res[0].node;
      const ctx = canvas.getContext('2d');
      const dpr = wx.getSystemInfoSync().pixelRatio;
      
      // 设置Canvas尺寸
      const width = 750;
      const height = 1000;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);

      // 绘制背景
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, width, height);

      // 绘制标题
      ctx.fillStyle = '#FF6B9D';
      ctx.font = 'bold 48px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('八字排盘', width / 2, 80);

      // 绘制用户信息
      ctx.fillStyle = '#333333';
      ctx.font = '32px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(`姓名：${userInfo.name}`, 60, 150);
      ctx.fillText(`性别：${userInfo.gender === 'male' ? '男' : '女'}`, 400, 150);

      // 绘制四柱
      const { yearPillar, monthPillar, dayPillar, hourPillar } = baziData;
      const pillars = [
        { label: '年柱', pillar: yearPillar, x: 150 },
        { label: '月柱', pillar: monthPillar, x: 300 },
        { label: '日柱', pillar: dayPillar, x: 450 },
        { label: '时柱', pillar: hourPillar, x: 600 }
      ];

      pillars.forEach(({ label, pillar, x }) => {
        // 绘制标签
        ctx.fillStyle = '#999999';
        ctx.font = '24px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(label, x, 250);

        // 绘制八字
        ctx.fillStyle = '#FF6B9D';
        ctx.font = 'bold 64px serif';
        ctx.fillText(pillar.heavenlyStem + pillar.earthlyBranch, x, 350);
      });

      // 绘制五行
      ctx.fillStyle = '#333333';
      ctx.font = '28px sans-serif';
      ctx.textAlign = 'left';
      let yPos = 450;
      const wuxingNames = { metal: '金', wood: '木', water: '水', fire: '火', earth: '土' };
      
      Object.entries(baziData.wuxing).forEach(([key, value]) => {
        ctx.fillText(`${wuxingNames[key]}：${value}`, 80, yPos);
        yPos += 50;
      });

      // 导出图片
      wx.canvasToTempFilePath({
        canvas,
        success: (res) => {
          resolve(res.tempFilePath);
        },
        fail: reject
      });
    });
  });
}

/**
 * 保存图片到相册
 * @param {string} imagePath - 图片路径
 */
function saveImageToAlbum(imagePath) {
  return new Promise((resolve, reject) => {
    wx.saveImageToPhotosAlbum({
      filePath: imagePath,
      success: resolve,
      fail: (err) => {
        if (err.errMsg.includes('auth deny')) {
          wx.showModal({
            title: '提示',
            content: '需要您授权保存图片到相册',
            success: (res) => {
              if (res.confirm) {
                wx.openSetting();
              }
            }
          });
        }
        reject(err);
      }
    });
  });
}

module.exports = {
  generateBaziImage,
  saveImageToAlbum
};
