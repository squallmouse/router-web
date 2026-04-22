"use client";

import { Github, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">R</span>
              </div>
              <span className="text-white font-bold text-xl">Router</span>
            </div>
            <p className="text-gray-400 text-sm max-w-sm mb-4">
              让AI路由更智能，自动选择最优LLM模型，降本增效。
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Github size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">产品</h4>
            <ul className="space-y-2">
              <li><a href="#features" className="text-gray-400 hover:text-white transition-colors text-sm">功能</a></li>
              <li><a href="#pricing" className="text-gray-400 hover:text-white transition-colors text-sm">定价</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">更新日志</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">资源</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">文档</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">API参考</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">技术支持</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">© 2026 Router. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">隐私政策</a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">服务条款</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
