"use client";

import { Check } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/月",
    description: "适合尝试验证",
    features: ["1,000次/月调用", "3个模型接入", "基础意图分类", "7天日志"],
    cta: "免费开始",
    popular: false,
  },
  {
    name: "Starter",
    price: "$29",
    period: "/月",
    description: "个人开发者",
    features: ["50,000次/月调用", "10个模型接入", "AI意图分类", "30天日志", "邮件支持"],
    cta: "立即购买",
    popular: true,
  },
  {
    name: "Pro",
    price: "$99",
    period: "/月",
    description: "小团队/SMB",
    features: ["200,000次/月调用", "无限模型接入", "AI意图分类", "90天日志", "规则路由", "优先支持"],
    cta: "立即购买",
    popular: false,
  },
  {
    name: "Enterprise",
    price: "定制",
    period: "",
    description: "企业客户",
    features: ["不限调用量", "私有化部署", "多租户隔离", "SLA保障", "专属客服"],
    cta: "联系销售",
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">简单透明的定价</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            按调用量计费，灵活扩展，无需前期投入
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative p-6 rounded-2xl border transition-all duration-300 ${
                plan.popular
                  ? "bg-gradient-to-b from-primary/10 to-transparent border-primary/50 card-glow"
                  : "bg-white/5 border-white/10 hover:border-white/20"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-white text-xs font-medium rounded-full">
                  最受欢迎
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-white mb-1">{plan.name}</h3>
                <p className="text-gray-500 text-sm">{plan.description}</p>
              </div>

              <div className="mb-6">
                <span className="text-4xl font-bold text-white">{plan.price}</span>
                {plan.period && <span className="text-gray-500">{plan.period}</span>}
              </div>

              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                    <Check size={16} className="text-primary mt-0.5 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-xl font-medium transition-all ${
                  plan.popular
                    ? "bg-primary hover:bg-primary/80 text-white"
                    : "bg-white/5 hover:bg-white/10 text-white border border-white/10"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
