"use client";

import { ArrowRight, Zap, Shield, TrendingUp } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-8">
          <Zap size={16} className="text-primary" />
          <span className="text-gray-300 text-sm">AI驱动的智能路由</span>
        </div>

        {/* Main headline */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          <span className="gradient-text">让AI路由</span>
          <br />
          <span className="text-white">更智能</span>
        </h1>

        {/* Subheadline */}
        <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-3xl mx-auto">
          自动选择最优LLM模型，智能意图分类，成本降低60%，响应质量提升90%
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <button className="group px-8 py-4 bg-primary hover:bg-primary/80 text-white rounded-xl font-medium transition-all flex items-center gap-2">
            免费开始
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl font-medium transition-all">
            查看文档
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div>
            <div className="text-3xl md:text-4xl font-bold text-white mb-1">10+</div>
            <div className="text-gray-500 text-sm">支持模型</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-white mb-1">60%</div>
            <div className="text-gray-500 text-sm">成本降低</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-white mb-1">90%</div>
            <div className="text-gray-500 text-sm">路由准确率</div>
          </div>
        </div>

        {/* Trust badges */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-gray-500 text-sm">
          <div className="flex items-center gap-2">
            <Shield size={16} />
            <span>企业级安全</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap size={16} />
            <span>毫秒级响应</span>
          </div>
          <div className="flex items-center gap-2">
            <TrendingUp size={16} />
            <span>实时监控</span>
          </div>
        </div>
      </div>
    </section>
  );
}
