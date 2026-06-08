## 1. 架构设计

```mermaid
graph TD
    A["浏览器端 Vue 3 应用"] --> B["视图层 (View)"]
    A --> C["组合式函数 (Composables)"]
    A --> D["工具函数 (Utils)"]
    A --> E["类型定义 (Types)"]
    B --> B1["主页面组件"]
    B --> B2["Tab切换组件"]
    B --> B3["距离选择组件"]
    B --> B4["时间输入组件"]
    B --> B5["结果展示组件"]
    C --> C1["usePaceCalculator 配速计算逻辑"]
    D --> D1["时间格式化函数"]
    D --> D2["单位转换函数"]
```

## 2. 技术描述

- **前端框架**: Vue 3.4 + TypeScript 5.x + Composition API
- **构建工具**: Vite 5.x
- **样式方案**: Tailwind CSS 3.x + CSS Variables
- **初始化方式**: `npm create vite@latest` 官方脚手架
- **后端**: 无（纯前端计算）
- **数据库**: 无（数据不持久化，全部在内存中计算）
- **图标**: Lucide Vue Next

## 3. 路由定义

| 路由 | 页面名称 | 页面用途 |
|------|----------|----------|
| / | 主页面 | 配速计算器主界面，包含所有计算功能 |

## 4. 类型定义

```typescript
// 计算模式
type CalculationMode = 'pace' | 'finishTime'

// 预设距离
interface PresetDistance {
  name: string
  distance: number // 公里数
}

// 时间结构
interface TimeInput {
  hours: number
  minutes: number
  seconds: number
}

// 配速结构
interface PaceInput {
  minutes: number
  seconds: number
}

// 配速结果
interface PaceResult {
  minutes: number
  seconds: number
  formatted: string // "4'35"/公里"
  totalSeconds: number
}

// 完赛时间结果
interface FinishTimeResult {
  hours: number
  minutes: number
  seconds: number
  formatted: string // "3:45:30"
  totalSeconds: number
}
```

## 5. 核心数据结构

### 5.1 预设距离配置
```typescript
const PRESET_DISTANCES: PresetDistance[] = [
  { name: '5公里', distance: 5 },
  { name: '10公里', distance: 10 },
  { name: '半马', distance: 21.0975 },
  { name: '全马', distance: 42.195 },
]
```

### 5.2 计算逻辑说明

**配速计算 (用时 ÷ 距离)**:
- 输入：距离(公里) + 用时(时分秒)
- 输出：配速(分'秒"/公里)
- 公式：配速(秒/公里) = 总用时(秒) ÷ 距离(公里)

**完赛时间计算 (配速 × 距离)**:
- 输入：距离(公里) + 配速(分秒/公里)
- 输出：完赛时间(时:分:秒)
- 公式：完赛时间(秒) = 配速(秒/公里) × 距离(公里)

## 6. 项目目录结构

```
.
├── src/
│   ├── App.vue                 # 根组件
│   ├── main.ts                 # 入口文件
│   ├── style.css               # 全局样式 + Tailwind
│   ├── components/
│   │   ├── ModeTabs.vue        # 模式切换Tab
│   │   ├── DistanceSelector.vue # 距离选择器
│   │   ├── TimeInput.vue       # 时间输入组件
│   │   ├── PaceInput.vue       # 配速输入组件
│   │   └── ResultDisplay.vue   # 结果展示组件
│   ├── composables/
│   │   └── usePaceCalculator.ts # 配速计算组合式函数
│   ├── utils/
│   │   └── format.ts           # 格式化工具函数
│   └── types/
│       └── index.ts            # 类型定义
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## 7. 性能与安全

- **纯前端计算**: 所有计算在浏览器端完成，无需网络请求
- **响应式**: 使用 Vue 3 响应式系统，输入变化实时更新结果
- **类型安全**: TypeScript 全程类型检查，避免运行时错误
- **输入校验**: 对用户输入进行边界检查（如距离不能为0或负数）
- **容错处理**: 非法输入时给出友好提示，不崩溃
