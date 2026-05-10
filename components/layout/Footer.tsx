'use client';

import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white py-12 px-4 shadow-t border-t border-gray-100">
      <div className="max-w-[1240px] mx-auto flex flex-wrap justify-center items-center gap-6 text-[14px] text-gray-600">
        
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-[#00a651]" />
          <span className="font-bold text-gray-900">250.000+</span> 
          <span>doanh nghiệp đã đăng ký</span>
        </div>
        
        <div className="hidden md:block w-[1px] h-4 bg-gray-300"></div>

        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-[#00a651]" />
          <span>Hệ thống</span> 
          <span className="font-bold text-gray-900">Yellow Pages</span> 
          <span>140+ năm toàn cầu</span>
        </div>
        
        <div className="hidden md:block w-[1px] h-4 bg-gray-300"></div>

        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-[#00a651]" />
          <span>Vận hành bởi</span>
          <span className="font-bold text-gray-900">CÔNG TY CP CÔNG NGHỆ & THÔNG TIN DN VIỆT</span>
        </div>
        
        <div className="hidden md:block w-[1px] h-4 bg-gray-300"></div>

        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-[#00a651]" />
          <span>Đã đăng ký</span>
          <span className="font-bold text-gray-900">Sàn TMĐT</span>
          <span>— Bộ Công Thương</span>
        </div>
        
      </div>
      <div className="text-center text-gray-400 text-xs mt-8">
        © 2026 BuildMat. All rights reserved.
      </div>
    </footer>
  );
}
