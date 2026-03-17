const fs = require('fs');
const path = require('path');

// 读取 app.json
const appJsonPath = path.join(__dirname, 'miniprogram/app.json');
const appJson = JSON.parse(fs.readFileSync(appJsonPath, 'utf-8'));

console.log('📋 检查小程序页面配置\n');
console.log('=' .repeat(50));

let allValid = true;

appJson.pages.forEach((pagePath, index) => {
  const fullPath = path.join(__dirname, 'miniprogram', pagePath);
  const dirPath = path.dirname(fullPath);
  const fileName = path.basename(fullPath);
  
  console.log(`\n${index + 1}. 检查页面: ${pagePath}`);
  
  // 检查必需的文件
  const requiredFiles = ['.js', '.json', '.wxml', '.wxss'];
  const missingFiles = [];
  
  requiredFiles.forEach(ext => {
    const filePath = path.join(dirPath, fileName + ext);
    if (!fs.existsSync(filePath)) {
      missingFiles.push(fileName + ext);
    }
  });
  
  if (missingFiles.length > 0) {
    console.log(`   ❌ 缺少文件: ${missingFiles.join(', ')}`);
    allValid = false;
  } else {
    console.log(`   ✅ 文件完整`);
  }
});

console.log('\n' + '='.repeat(50));
if (allValid) {
  console.log('✅ 所有页面文件完整！');
} else {
  console.log('❌ 发现缺失文件，请补充完整');
}

// 检查 tabBar 配置
console.log('\n📊 检查 tabBar 配置\n');
console.log('='.repeat(50));

if (appJson.tabBar && appJson.tabBar.list) {
  appJson.tabBar.list.forEach((tab, index) => {
    console.log(`\n${index + 1}. ${tab.text}`);
    console.log(`   路径: ${tab.pagePath}`);
    
    // 检查图标
    const iconPath = path.join(__dirname, 'miniprogram', tab.iconPath);
    const selectedIconPath = path.join(__dirname, 'miniprogram', tab.selectedIconPath);
    
    if (!fs.existsSync(iconPath)) {
      console.log(`   ⚠️  图标不存在: ${tab.iconPath}`);
    }
    if (!fs.existsSync(selectedIconPath)) {
      console.log(`   ⚠️  选中图标不存在: ${tab.selectedIconPath}`);
    }
  });
}

console.log('\n' + '='.repeat(50));
console.log('✅ 检查完成！\n');
