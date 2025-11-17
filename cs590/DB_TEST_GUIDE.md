# MongoDB 连接测试指南

## 🧪 测试方法

### 方法 1：使用测试 API（推荐）✨

我已经创建了一个专门的测试 API：`server/api/test/db.get.ts`

#### 步骤：

1. **启动开发服务器**
```powershell
npm run dev
```

2. **在浏览器中访问测试 API**
```
http://localhost:3000/api/test/db
```

3. **查看结果**

**成功时显示：**
```json
{
  "success": true,
  "message": "🎉 MongoDB 连接测试成功！",
  "details": {
    "connected": true,
    "recipesCount": 0,
    "database": "MongoDB Atlas (云数据库)",
    "timestamp": "2025-11-16T..."
  }
}
```

**失败时显示：**
```json
{
  "success": false,
  "message": "❌ MongoDB 连接失败",
  "error": {
    "name": "MongoServerError",
    "message": "具体错误信息",
    "hint": "解决建议"
  }
}
```

### 方法 2：使用 PowerShell 命令行测试

```powershell
# 确保开发服务器正在运行
npm run dev

# 在另一个终端窗口执行：
curl http://localhost:3000/api/test/db
```

### 方法 3：查看服务器控制台日志

启动 `npm run dev` 后，控制台会显示连接日志：

```
🔍 开始测试 MongoDB 连接...
✅ 步骤 1: 数据库连接成功
✅ 步骤 2: 查询成功，当前有 0 个菜谱
✅ 步骤 3: 插入测试数据成功，ID: ...
✅ 步骤 4: 删除测试数据成功
```

## 🔍 常见错误和解决方案

### 错误 1: `MONGODB_URI` 未定义
```
❌ 请在 .env 文件中设置 MONGODB_URI 环境变量
```

**解决方案：**
- 确认 `.env` 文件在项目根目录（`cs590/.env`）
- 确认环境变量名是 `MONGODB_URI`（不是 `MANGODB_URI`）
- 重启开发服务器

### 错误 2: 认证失败
```
MongoServerError: bad auth : Authentication failed
```

**解决方案：**
- 检查 MongoDB Atlas 用户名和密码是否正确
- 密码中的特殊字符需要 URL 编码
- 确认用户有数据库访问权限

### 错误 3: 网络访问被拒绝
```
MongoNetworkError: connection timeout
```

**解决方案：**
- 登录 MongoDB Atlas
- 进入 Network Access
- 添加当前 IP 地址到白名单
- 或者允许所有 IP：`0.0.0.0/0`（仅开发环境）

### 错误 4: 数据库不存在
```
MongoServerError: not authorized on database
```

**解决方案：**
- MongoDB Atlas 会自动创建数据库
- 确认连接字符串中包含数据库名
- 格式：`mongodb+srv://...mongodb.net/数据库名?...`

## ✅ 成功连接后的下一步

### 1. 更新你的 API 文件

将 `server/api/recipes/index.get.ts` 中的模拟数据替换为真实查询：

```typescript
// 原来的模拟数据代码
const mockRecipes = [...]
return { data: mockRecipes }

// 改为真实数据库查询
import { Recipe } from '~/server/models/Recipe.model'
import { connectDB } from '~/server/utils/db'

await connectDB()
const recipes = await Recipe.find().lean()
return { data: recipes }
```

### 2. 测试首页

访问 `http://localhost:3000`，首页会调用你的 API 并显示数据库中的菜谱。

### 3. 添加测试数据

你可以：
- 使用队员A的创建页面添加菜谱
- 使用 MongoDB Atlas 的界面手动添加
- 使用 MongoDB Compass 工具添加

## 🎯 快速测试清单

- [ ] `.env` 文件已创建且包含 `MONGODB_URI`
- [ ] 运行 `npm run dev` 启动服务器
- [ ] 访问 `http://localhost:3000/api/test/db`
- [ ] 看到 `"success": true` 消息
- [ ] 控制台显示 `✅ MongoDB 连接成功`

## 💡 调试技巧

### 查看完整的连接字符串（不显示密码）
```typescript
// 在 server/utils/db.ts 中临时添加
console.log('MongoDB URI:', process.env.MONGODB_URI?.replace(/\/\/[^:]+:[^@]+@/, '//***:***@'))
```

### 测试环境变量是否加载
```typescript
// 在任意 API 文件中
console.log('MONGODB_URI exists?', !!process.env.MONGODB_URI)
console.log('URI starts with:', process.env.MONGODB_URI?.substring(0, 20))
```

## 🚀 现在开始测试！

**执行以下命令：**

```powershell
# 1. 确保在 cs590 目录
cd d:\590CPSAssignment\CS590-FINAL-PROJ-YUHANG_SUN-HONGYI_XU\cs590

# 2. 启动开发服务器
npm run dev

# 3. 在浏览器打开
# http://localhost:3000/api/test/db
```

查看结果，告诉我显示了什么！ 🎉
