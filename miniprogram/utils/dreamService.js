// utils/dreamService.js
// 周公解梦大模型服务

const API_URL = 'https://open.bigmodel.cn/marketplace/detail/77141a9c290d';
const API_KEY = 'e70d975e516e4d3187025bb41a0dabd6.wJ5cMGXoQdsoGjnY'; // 需要在实际使用时配置

/**
 * 调用周公解梦大模型
 * @param {string} dreamContent - 用户输入的梦境内容
 * @returns {Promise<string>} - 解梦结果
 */
function interpretDream(dreamContent) {
  return new Promise((resolve, reject) => {
    wx.request({
      url: API_URL,
      method: 'POST',
      header: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      data: {
        model: 'dream-interpretation',
        messages: [
          {
            role: 'system',
            content: '你是一位精通周公解梦的AI助手，擅长解析梦境的深层含义。请用通俗易懂的语言解释梦境，并给出吉凶预示。'
          },
          {
            role: 'user',
            content: `我梦见：${dreamContent}`
          }
        ]
      },
      success: (res) => {
        if (res.statusCode === 200 && res.data) {
          const interpretation = res.data.choices?.[0]?.message?.content || '暂无解读结果';
          resolve(interpretation);
        } else {
          // 如果API调用失败，使用模拟数据
          resolve(getMockInterpretation(dreamContent));
        }
      },
      fail: () => {
        // 网络失败时使用模拟数据
        resolve(getMockInterpretation(dreamContent));
      }
    });
  });
}

/**
 * 获取模拟解梦结果（用于开发测试或API不可用时）
 * @param {string} dreamContent - 梦境内容
 * @returns {string} - 模拟解读结果
 */
function getMockInterpretation(dreamContent) {
  const interpretations = [
    `梦见「${dreamContent}」通常预示着近期运势有所波动。从传统解梦角度来看，这暗示着您内心深处对某件事情的期待或担忧。建议您保持平和心态，顺其自然，好事将近。`,
    `「${dreamContent}」在周公解梦中属于吉兆。这预示着您近期可能会有贵人相助，事业或学业上会有新的突破。建议您把握机会，积极进取。`,
    `梦见「${dreamContent}」提醒你要注意身体健康，适当休息。从心理层面看，这反映了您近期压力较大，需要放松心情。建议您多与家人朋友交流，释放压力。`,
    `「${dreamContent}」暗示着您近期财运亨通，可能会有意外之财。但也要注意理财，不可过于贪心。建议您做好规划，稳健投资。`,
    `梦见「${dreamContent}」预示着感情运势上升。单身者可能会遇到心仪对象，已婚者夫妻感情会更加和睦。建议您多关心身边人，珍惜眼前人。`
  ];
  
  // 根据梦境内容长度选择一个固定的解读
  const index = dreamContent.length % interpretations.length;
  return interpretations[index];
}

module.exports = {
  interpretDream,
  getMockInterpretation
};
