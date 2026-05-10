'use client';

import React from 'react';
import { Calculator, Handshake, Library, Newspaper, Briefcase, ChevronRight } from 'lucide-react';

const utilityTools = [
  { icon: Calculator, label: 'Kiểm tra báo giá' },
  { icon: Handshake, label: 'Đăng ký đối tác' },
  { icon: Library, label: 'Thư viện vật liệu' },
  { icon: Newspaper, label: 'Tin tức' },
  { icon: Briefcase, label: 'Việc làm' },
];

export default function BottomSections() {
  return (
    <section className="mx-auto max-w-[1380px] px-4 pt-2 pb-8">
      <div className="bg-white rounded-[8px] md:rounded-[8px] overflow-hidden shadow-sm flex flex-col border border-gray-100/60">
        <div className="px-5 py-4 flex items-center justify-between border-b border-gray-100">
          <h2 className="text-[16px] md:text-[18px] font-bold text-[#222222]">Công cụ tiện ích</h2>
         
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 flex-1 divide-x divide-y md:divide-y-0 divide-gray-100">
          {utilityTools.map((tool, idx) => (
            <button 
              key={idx}
              className={`flex flex-col items-center justify-center py-6 px-2 gap-3 hover:bg-[#f4f5f5] transition-colors group ${idx === 4 ? 'col-span-2 md:col-span-1 border-t md:border-t-0 border-gray-100' : ''}`}
            >
              <div className="transition-transform duration-200 group-hover:-translate-y-1">
                <tool.icon className="h-8 w-8 text-[#222222]" strokeWidth={1} />
              </div>
              <span className="text-[13px] font-medium text-center text-[#222222]">{tool.label}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
