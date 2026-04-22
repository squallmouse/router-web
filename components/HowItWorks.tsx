"use client";

import { Search, Brain, Send } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "意图识别",
    description: "用户发起请求，Router AI分析输入内容，理解真实需求",
    number: "01",
  },
  {
    icon: Brain,
    title: "智能路由",
    description: "根据意图类型、可用性、成本偏好，自动选择最优模型",
    number: "02",
  },
  {
    icon: Send,
    title: "结果返回",
    description: "转发请求到目标模型，统一格式响应，支持流式输出",
    number: "03",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">工作原理</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            三步完成智能路由，轻松集成
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary/50 to-secondary/50" />
              )}

              <div className="relative z-10 text-center">
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30 mb-6">
                  <step.icon size={32} className="text-primary" />
                </div>
                <div className="text-5xl font-bold text-white/5 absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
