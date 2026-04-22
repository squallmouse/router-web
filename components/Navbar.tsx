"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">R</span>
            </div>
            <span className="text-white font-bold text-xl">Router</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-300 hover:text-white transition-colors">功能</a>
            <a href="#pricing" className="text-gray-300 hover:text-white transition-colors">定价</a>
            <a href="#docs" className="text-gray-300 hover:text-white transition-colors">文档</a>
            <button className="px-4 py-2 bg-primary hover:bg-primary/80 text-white rounded-lg transition-colors">
              免费开始
            </button>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-black/95 border-t border-white/10 px-4 py-4">
          <div className="flex flex-col gap-4">
            <a href="#features" className="text-gray-300 hover:text-white transition-colors">功能</a>
            <a href="#pricing" className="text-gray-300 hover:text-white transition-colors">定价</a>
            <a href="#docs" className="text-gray-300 hover:text-white transition-colors">文档</a>
            <button className="px-4 py-2 bg-primary text-white rounded-lg transition-colors">
              免费开始
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
