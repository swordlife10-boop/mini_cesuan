# 代码覆盖率测试

## 概述

代码覆盖率是衡量测试完整性的重要指标，显示了代码中有多少百分比被测试用例覆盖。

## 使用方法

### 1. 运行覆盖率测试

```bash
# 生成覆盖率报告（控制台输出）
npm run test:coverage

# 生成HTML格式覆盖率报告
npm run test:coverage:html
```

### 2. 查看HTML覆盖率报告

```bash
# 自动打开HTML覆盖率报告
npm run show:coverage
```

或者手动打开 `coverage/index.html` 文件。

### 3. 覆盖率报告说明

生成的HTML覆盖率报告包含以下信息：

- **Statements（语句覆盖率）**：代码中语句的覆盖率百分比
- **Branches（分支覆盖率）**：代码中分支（如 if/else）的覆盖率百分比
- **Functions（函数覆盖率）**：函数被调用的覆盖率百分比
- **Lines（行覆盖率）**：代码行的覆盖率百分比

## 配置说明

覆盖率阈值配置在 `jest.config.js` 文件中：

```javascript
coverageThreshold: {
  global: {
    branches: 90,    // 分支覆盖率需达到90%
    functions: 90,   // 函数覆盖率需达到90%
    lines: 90,       // 行覆盖率需达到90%
    statements: 90   // 语句覆盖率需达到90%
  }
}
```

当前项目覆盖率未达到设定的90%阈值，需要增加更多测试用例来提高覆盖率。

## 报告文件结构

生成的覆盖率报告包含：

- `coverage/index.html` - 主页，显示整体覆盖率统计
- `coverage/*.js.html` - 每个JS文件的详细覆盖率报告
- 其他支持文件（CSS、JS、图片等）