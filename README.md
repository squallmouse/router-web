# Router - AI智能路由工具

> 让AI路由更智能，自动选择最优LLM模型，降本增效

## 产品概述

Router 是一款 AI 驱动的智能路由工具，能够根据用户意图、上下文和历史行为，自动将请求/任务分发到最合适的处理节点（LLM模型、API接口、工作流等），实现高效、准确的自动化路由。

## 核心功能

- **多模型统一接入** - 支持 OpenAI GPT-4/3.5、Claude、DeepSeek、Qwen 等 10+ 主流模型
- **AI意图分类路由** - 基于大语言模型理解用户意图，自动选择最合适的模型
- **成本统计仪表盘** - 按模型、意图、用户多维度的调用量统计
- **请求转发与聚合** - 统一响应格式，支持流式响应

## 技术栈

- **框架**: Next.js 14 (App Router)
- **样式**: Tailwind CSS
- **图标**: Lucide React

## 快速开始

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建生产版本
npm run build
```

## 页面预览

![Router Landing Page](https://via.placeholder.com/1200x630/000000/3B82F6?text=Router+AI+Router)

## 许可证

MIT License
