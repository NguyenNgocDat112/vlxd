'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, ChevronDown, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      // Threshold can be adjusted based on Hero + SearchBar height
      // SearchBar is roughly at the bottom of Hero
      setIsScrolled(window.scrollY > 450);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Danh Mục Sản Phẩm', href: '/nha-cung-cap' },
    { label: 'Kiểm Tra Báo Giá', href: '#' },
    { label: 'Đăng Ký Đối Tác', href: '/dang-ky-doi-tac' },
    { label: 'Tin Tức', href: '/tin-tuc' },
    { label: 'Việc Làm', href: '#' },
  ];

  // Determine if the header should follow the "scrolled" (white) style
  const isHeaderWhite = !isHomePage || isScrolled;

  return (
    <header className={`sticky top-0 z-[100] w-full transition-all duration-300 ${
      isHeaderWhite 
        ? "bg-white text-[#111111] border-b border-gray-100 shadow-sm" 
        : "bg-[#e03c31] text-white border-transparent"
    }`}>
      <div className="mx-auto flex h-[64px] max-w-[1380px] items-center justify-between px-4 xl:px-8">
        {/* Left Section: Logo & Nav */}
        <div className="flex items-center xl:gap-10 gap-6">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className={`h-[16px] w-[16px] rounded-full transition-colors ${isHeaderWhite ? "bg-black" : "bg-white"}`}></div>
            <span className={`font-extrabold text-[20px] tracking-tight transition-colors ${isHeaderWhite ? "text-black" : "text-white"}`}>
              BuildMat
            </span>
          </Link>

          {/* Center: Main Nav (Desktop) */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
            {navItems.map((item, idx) => (
              <Link 
                key={idx} 
                href={item.href} 
                className={`text-[14px] font-bold transition-colors flex items-center gap-1 whitespace-nowrap ${
                  isHeaderWhite ? "text-gray-600 hover:text-black" : "text-white/90 hover:text-white"
                }`}
              >
                {item.label}
                <ChevronDown className={`h-[14px] w-[14px] transition-colors ${isHeaderWhite ? "text-gray-400" : "text-white/60"}`} strokeWidth={2.5} />
              </Link>
            ))}
          </nav>
        </div>

        {/* Right Section: Auth & Mobile Menu Toggle */}
        <div className="flex items-center gap-5">
          <div className="hidden sm:flex items-center gap-5">
            <Link 
              href="#" 
              className={`text-[14px] font-bold transition-colors whitespace-nowrap ${
                isHeaderWhite ? "text-gray-600 hover:text-black" : "text-white/90 hover:text-white"
              }`}
            >
              Đăng ký
            </Link>
            <Link 
              href="#" 
              className={`flex items-center justify-center h-10 px-6 rounded-[8px] text-[14px] font-bold transition-all shadow-sm whitespace-nowrap ${
                isHeaderWhite 
                  ? "bg-[#111111] text-white hover:bg-black" 
                  : "bg-white text-[#e03c31] hover:bg-gray-100"
              }`}
            >
              Đăng nhập
            </Link>
          </div>
          
          {/* Mobile Menu Toggle Button */}
          <button 
            className={`lg:hidden p-2 -mr-2 transition-colors flex items-center justify-center shrink-0 ${
              isHeaderWhite ? "text-gray-700 hover:text-black" : "text-white hover:text-white/80"
            }`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className={`lg:hidden border-t overflow-hidden shadow-lg absolute w-full transition-colors duration-300 ${
              isHeaderWhite ? "bg-white border-gray-100" : "bg-[#e03c31] border-white/10"
            }`}
          >
            <div className="px-5 py-4 flex flex-col gap-1">
              {navItems.map((item, idx) => (
                <Link 
                  key={idx} 
                  href={item.href} 
                  className={`text-[15px] font-extrabold flex items-center justify-between py-4 border-b transition-colors ${
                    isHeaderWhite ? "text-gray-800 border-gray-50 hover:text-black" : "text-white border-white/5 hover:text-white/80"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                  <ChevronDown className={`h-4 w-4 ${isHeaderWhite ? "text-gray-400" : "text-white/50"}`} />
                </Link>
              ))}
              
              <div className="flex flex-col gap-3 mt-4 sm:hidden pb-4">
                <Link 
                  href="#" 
                  className={`w-full text-center py-3.5 text-[15px] font-extrabold rounded-[8px] transition-colors border ${
                    isHeaderWhite 
                      ? "text-gray-800 border-gray-200 hover:bg-gray-50" 
                      : "text-white border-white/20 hover:bg-white/5"
                  }`}
                >
                  Đăng ký
                </Link>
                <Link 
                  href="#" 
                  className={`w-full text-center py-3.5 rounded-[8px] text-[15px] font-extrabold transition-colors shadow-sm ${
                    isHeaderWhite 
                      ? "bg-[#111111] text-white hover:bg-black" 
                      : "bg-white text-[#e03c31] hover:bg-gray-100"
                  }`}
                >
                  Đăng nhập
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
