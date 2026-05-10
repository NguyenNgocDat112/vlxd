'use client';

import React from 'react';
import Link from 'next/link';
import { Layers, MousePointer2, Star, MapPin, Phone, Globe, Mail, ChevronRight, ExternalLink, Trophy, CreditCard, ChevronDown, TrendingUp, Plus } from 'lucide-react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, TooltipProps } from 'recharts';

const chartData = [
  { day: '0', value: 12000 },
  { day: '7', value: 16500 },
  { day: '14', value: 14800 },
  { day: '21', value: 19500 },
  { day: '30', value: 25800 },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#2d3748] text-white px-3 py-1.5 rounded-[8px] shadow-xl border-none">
        <p className="text-[14px] font-bold">${payload[0].value?.toLocaleString()}</p>
      </div>
    );
  }
  return null;
};

function StatsCard({ title, value, sales, growth }: { title: string, value: string, sales: string, growth: string }) {
  return (
    <div className="bg-white rounded-[8px] border border-gray-100 p-5 font-sans">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-blue-50 rounded-[8px] flex items-center justify-center">
            <CreditCard className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <h3 className="text-[28px] font-bold text-[#2d3748] tracking-tight leading-none mb-1">{value}</h3>
            <p className="text-gray-500 font-medium text-base">{sales}</p>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <button className="flex items-center gap-1 text-gray-500 font-semibold text-sm mb-2 hover:text-gray-800 transition-colors">
            {title} <ChevronDown className="h-4 w-4" />
          </button>
          <div className="bg-green-50 text-green-600 px-2 py-1 rounded-[8px] flex items-center gap-1 font-bold text-sm">
            {growth} <TrendingUp className="h-4 w-4" />
          </div>
        </div>
      </div>

      <div className="h-[140px] w-full -ml-4">
        <ResponsiveContainer width="105%" height="100%">
          <AreaChart data={chartData} margin={{ top: 20, right: 20, left: 20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.15}/>
                <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid vertical={true} horizontal={false} strokeDasharray="0 0" stroke="#f1f5f9" />
            <XAxis 
              dataKey="day" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#94a3b8', fontSize: 13, fontWeight: 500 }} 
              dy={10}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke="#4f46e5" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorValue)" 
              activeDot={{ r: 6, fill: '#4f46e5', stroke: '#fff', strokeWidth: 3 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <p className="mt-6 text-gray-600 text-sm font-medium">
        You made an extra <span className="text-green-600 font-bold">$1,256.13</span> this month 😎
      </p>
    </div>
  );
}
         
const categories = [
  { name: 'In Bao Bì Giấy (In Túi Giấy, Thùng Giấy, Hộp Giấy)', count: 924 },
  { name: 'Thùng Carton, Thùng Giấy', count: 800 },
  { name: 'Hộp Giấy (Hộp Giấy Carton, Kraft,.)', count: 412 },
  { name: 'Túi Giấy, Túi Giấy Kraft', count: 320 },
  { name: 'Bao Giấy Kraft', count: 71 },
  { name: 'Vỉ Giấy, Khay Giấy', count: 50 },
  { name: 'Lon Giấy, Hộp Giấy Trụ Tròn', count: 27 },
  { name: 'Thùng Bế, Hộp Bế', count: 17 },
  { name: 'Kệ Giấy Trưng Bày', count: 15 },
  { name: 'Ống Giấy, Lõi Giấy', count: 203 },
];

const locations = ['Hà Nội', 'TP. Hồ Chí Minh (TPHCM)', 'Đồng Nai', 'Bình Dương', 'Hải Phòng', 'Long An', 'Bắc Ninh', 'Đà Nẵng'];

const mockSuppliers = [
  {
    id: 1,
    name: "Bao Bì Trường Hồng - Công Ty TNHH In Và Quảng Cáo Trường Hồng",
    rating: 5,
    isSponsor: true,
    industry: "BAO BÌ GIẤY",
    address: "Số 1054 Nguyễn Bỉnh Khiêm, Khu 12 Lũng Bắc, Phường Hải An, Tp. Hải Phòng, Việt Nam",
    phones: ["0983 228 646", "0936 549 797"],
    hotline: "0983 228 646",
    zalo: true,
    factories: ["Xóm 6, Đông Sơn, Thủy Nguyên, Hải Phòng"],
    description: "Có kinh nghiệm sản xuất bao bì giấy từ 1995, <span class='font-bold text-[#ed1c24]'>Bao bì Trường Hồng</span> chuyên cung cấp và in ấn <span class='font-bold text-[#ed1c24]'>bao bì carton, thùng carton, hộp giấy, hộp cứng, túi giấy Kraft, túi giấy</span> các loại theo yêu cầu.",
    capabilities: [
      "Giấy chứng nhận ISO 9001-2015",
      "Dây chuyền dán sóng 120m/ phút, khổ 1,8m bằng các thiết bị tự động và bán tự động",
      "Diện tích nhà máy rộng 16.000m2."
    ],
    highlight: "==> TRƯỜNG HỒNG - NHÀ SẢN XUẤT VÀ IN BAO BÌ GIẤY HÀNG ĐẦU TẠI HẢI PHÒNG!",
    subText: "Rất mong nhận được sự tin tưởng và cơ hội được hợp tác với quý khách!",
    website: "www.inbaobihaiphong.com",
    images: [1, 2, 3, 4, 5, 6].map(n => `https://picsum.photos/seed/ hồng${n}/200/200`)
  },
  {
    id: 2,
    name: "Bao Bì Khang Nguyễn - Công Ty TNHH Một Thành Viên Bao Bì Khang Nguyễn",
    rating: 5,
    isSponsor: true,
    industry: "BAO BÌ GIẤY",
    address: "KP. Khánh Lộc, P. Tân Phước Khánh, TP. Tân Uyên, Bình Dương, Việt Nam",
    phones: ["0982 950 363", "0965 049 295"],
    hotline: "0909 710 192",
    zalo: true,
    factories: [
      "KCN Tân Bình, TP. Tân Uyên, Bình Dương",
      "KCN Nam Việt, P. Tân Phước Khánh, TP. Tân Uyên, Bình Dương"
    ],
    description: "<span class='font-bold text-[#ed1c24]'>Công Ty TNHH MTV Bao Bì Khang Nguyễn</span> có gần 15 năm kinh nghiệm sản xuất và cung cấp <span class='font-bold text-[#ed1c24]'>Bao Bì Carton</span> cho ngành điện tử, may mặc, nông lâm sản,..",
    capabilities: [
      "Bao bì carton (3 - 5 - 7 lớp) cho mọi kiểu dáng, định lượng khác nhau",
      "Gia công chồng thấm cán màng PE",
      "Gia công Pallet giấy, Thanh chữ V, Thùng giấy tổ ong..."
    ],
    highlight: "Chúng tôi tự tin với các điểm mạnh của mình:",
    subText: "• Công suất trung bình 100.000 đến 200.000 thùng/ ngày.\n• Hệ thống giao nhận chuyên trách với hơn 10 xe.\n• Diện tích 2 nhà máy lên đến 14.000 m2, máy móc hiện đại đạt tốc độ 120-140m/ phút.",
    website: "www.baobikhangnguyen.vn",
    images: [7, 8, 9, 10, 11, 12].map(n => `https://picsum.photos/seed/khang${n}/200/300`)
  },
  // Add another 28 more dynamically
  ...Array.from({ length: 28 }).map((_, i) => ({
    id: i + 3,
    name: `Công ty TNHH Sản Xuất Bao Bì Toàn Cầu #${i + 3}`,
    rating: 5,
    isSponsor: false,
    industry: "BAO BÌ GIẤY",
    address: `KCN Quang Châu, Việt Yên, Bắc Giang, Việt Nam`,
    phones: ["0912 345 678"],
    hotline: "1900 1234",
    zalo: true,
    factories: [`Lô CN-0${i % 9}, KCN Quang Châu, Bắc Giang`],
    description: `Đơn vị hàng đầu trong lĩnh vực sản xuất bao bì giấy cao cấp cho thị trường xuất khẩu.`,
    capabilities: [
      "Sản xuất túi giấy, hộp cứng cao cấp",
      "Dây chuyền in offset 6 màu hiện đại",
      "Đáp ứng các tiêu chuẩn khắt khe nhất của thị trường Mỹ, EU"
    ],
    highlight: "CHẤT LƯỢNG QUỐC TẾ - GIÁ THÀNH VIỆT NAM",
    subText: "Liên hệ ngay để nhận báo giá tốt nhất cho đơn hàng số lượng lớn!",
    website: `www.baobitoancau${i + 3}.com`,
    images: [1, 2, 3, 4, 5, 6].map(n => `https://picsum.photos/seed/tc${i + 3}-${n}/200/200`)
  }))
];

function SupplierCard({ supplier, priority = false }: { supplier: typeof mockSuppliers[0], priority?: boolean }) {
  const isTopThree = supplier.id <= 3;
  
  return (
    <motion.div 
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={`bg-white rounded-[8px] border transition-all hover:border-[#e03c31] ${isTopThree ? 'border-[#e03c31]/30' : 'border-gray-200'} overflow-hidden relative flex flex-col p-2 sm:p-4`}
    >
      {/* Index Badge - Simple number badge */}
      <div 
        className="absolute top-0 left-0 min-w-[32px] sm:min-w-[40px] h-8 sm:h-10 flex items-center justify-center font-black z-20 rounded-br-xl text-base sm:text-xl text-white"
        style={{ backgroundColor: '#e03c31' }}
      >
        {supplier.id}
      </div>
      
      {/* Top Section */}
      <div className="flex justify-between items-start gap-4 mb-3">
        <div className="flex-1 ml-8 sm:ml-10">
          <Link href={`/nha-cung-cap/${supplier.id}`}>
            <h2 className="text-[15px] sm:text-[15px] font-bold text-[#00384d] hover:text-[#e03c31] transition-colors cursor-pointer leading-tight mb-1">
              {supplier.name}
            </h2>
          </Link>
          <div className="flex flex-wrap items-center gap-1">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="h-3 w-3 sm:h-4 sm:w-4 fill-[#e03c31] text-[#e03c31]" />
              ))}
            </div>
            {supplier.isSponsor && (
              <div className="flex items-center gap-1 bg-[#e03c31]/5 px-2 py-0.5 sm:ml-2 border border-[#e03c31]/20 rounded-full">
                 <div className="w-3 h-3 sm:w-4 sm:h-4 bg-[#e03c31] rounded-full flex items-center justify-center">
                    <Star className="h-2 w-2 sm:h-2.5 sm:w-2.5 fill-white text-white" />
                 </div>
                 <span className="text-[8px] sm:text-[9px] font-black text-[#e03c31] uppercase tracking-tight">NHÀ TÀI TRỢ</span>
              </div>
            )}
          </div>
        </div>

        <div className="shrink-0 text-right">
          <div className="relative w-20 sm:w-24 h-10 sm:h-12 flex flex-col items-center">
             <div className="relative w-12 sm:w-14 h-4 sm:h-8">
                <Image 
                  src="https://picsum.photos/seed/verified/100/100" 
                  alt="Verified" 
                  fill 
                  priority={priority}
                  sizes="(max-width: 640px) 48px, 56px"
                  className="object-contain" 
                  referrerPolicy="no-referrer"
                />
             </div>
             <span className="text-[7px] sm:text-[8px] font-bold text-gray-400 uppercase tracking-tighter">BY YELLOW PAGES</span>
          </div>
        </div>
      </div>

      {/* Info Section */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-5 mb-1">
        <Link href={`/nha-cung-cap/${supplier.id}`} className="w-18 h-18 border border-gray-100 rounded-[8px] bg-white p-1 shrink-0 mx-auto sm:mx-0 block hover:border-[#e03c31]/30 transition-colors">
          <div className="relative w-full h-full rounded overflow-hidden">
            <Image 
              src={`https://picsum.photos/seed/logo${supplier.id}/200/200`} 
              alt="Logo" 
              fill 
              priority={priority}
              sizes="(max-width: 640px) 68px, 68px"
              className="object-contain" 
              referrerPolicy="no-referrer"
            />
          </div>
        </Link>

        <div className="flex-1 space-y-1 sm:space-y-1 overflow-hidden py-1 text-center sm:text-left">
          <div className="flex items-start justify-center sm:justify-start gap-2 text-xs">
            <Layers className="h-4 w-4 text-[#e03c31]/60 mt-0.5 flex-shrink-0" />
            <p className="font-bold text-gray-400 uppercase text-[10px] sm:text-[11px] tracking-wide">Ngành nghề: <span className="text-[#e03c31] underline cursor-pointer hover:opacity-80 tracking-normal">{supplier.industry}</span></p>
          </div>
          <div className="flex items-start justify-center sm:justify-start gap-2 text-[12px] sm:text-[13px] leading-relaxed">
            <MapPin className="h-4 w-4 text-[#e03c31]/80 mt-0.5 shrink-0" />
            <p className="text-gray-700 line-clamp-1">
               <span className="font-bold text-gray-900">Địa chỉ:</span> {supplier.address}
            </p>
          </div>
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <Phone className="h-4 w-4 text-[#e03c31] shrink-0" />
            <p className="text-[#000000] font-black text-base sm:text-sm tracking-tight hover:text-[#e03c31] cursor-pointer">{supplier.phones[0]}</p>
            {supplier.zalo && <span className="bg-[#e03c31]/10 text-[#e03c31] px-2 py-0.5 rounded text-[10px] font-bold">Zalo</span>}
          </div>
        </div>
      </div>

      {/* Compact Gallery */}
      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-2">
        <div className="flex gap-2">
          {supplier.images.slice(0, 4).map((img, idx) => (
            <motion.div 
              key={idx} 
              whileHover={{ scale: 1.1, zIndex: 10 }}
              className="relative w-10 h-10 sm:w-12 sm:h-12 border border-[#e03c31]/10 rounded-[8px] overflow-hidden cursor-zoom-in"
            >
              <Image 
                src={img} 
                alt="gallery" 
                fill 
                sizes="(max-width: 640px) 30px, 32px"
                className="object-cover" 
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
        // <button className="h-[36px] sm:h-[36px] px-3 bg-gray-100 border border-gray-200 rounded-[8px] text-[10px] font-bold text-gray-500 hover:bg-gray-200 transition-colors">
        // +
        // </button>
      </div>

      {/* Footer Buttons */}
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-1 border-t border-gray-50 mt-auto">
        <button 
          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-[8px] hover:opacity-90 transition-all text-white shadow-sm"
          style={{ backgroundColor: '#e03c31' }}
        >
          <Mail className="h-4 w-4" />
          <span className="text-sm ">Gửi yêu cầu báo giá</span>
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 py-2 border border-[#e03c31]/30 rounded-[8px] hover:bg-[#e03c31]/5 transition-all text-[#e03c31] hover:border-[#e03c31]/50 min-w-0">
          <Globe className="h-4 w-4" />
          <span className="text-sm  truncate px-2">{supplier.website}</span>
        </button>
      </div>
    </motion.div>
  );
}

export default function SupplierPage() {
  const [openIndustry, setOpenIndustry] = React.useState(true);
  const [openLocation, setOpenLocation] = React.useState(false);

  return (
    <main className="min-h-screen bg-[#f1f1f1] font-sans">
      
      <div className="mx-auto max-w-[1380px] px-4 py-6 grid grid-cols-12 gap-4">
        {/* Left Sidebar */}
        <aside className="col-span-12 lg:col-span-3 space-y-4">
          {/* Mobile Header - standalone title */}
          <div className="lg:hidden mb-2">
            <h3 className="text-[#c11559] font-bold text-xl px-1">Bao Bì Giấy <span className="text-gray-400 font-normal text-sm">(660)</span></h3>
          </div>

          <div className="bg-transparent lg:bg-white rounded overflow-hidden p-0 sm:p-5 lg:sticky lg:top-20 space-y-3 lg:space-y-0">
            {/* Industry Filter Section */}
            <div className="bg-white rounded-[8px] border border-gray-100 lg:border-0 lg:border-b lg:last:border-b-0">
              <button 
                onClick={() => setOpenIndustry(!openIndustry)}
                className="w-full flex items-center justify-between p-4 sm:p-0 sm:pb-4 lg:mb-4 lg:border-b transition-all hover:bg-gray-50/50 sm:hover:bg-transparent rounded-[8px] lg:rounded-none"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-50 flex items-center justify-center lg:bg-transparent lg:w-auto lg:h-auto">
                    <Layers className="h-4 w-4 lg:h-5 lg:w-5 text-purple-600" />
                  </div>
                  <h2 className="text-[13px] lg:text-base  text-[#20004e]">Nhóm ngành/ ngành xem thêm</h2>
                </div>
                <div className="lg:hidden w-6 h-6 flex items-center justify-center">
                  <Plus className={`h-4 w-4 text-gray-400 transition-transform ${openIndustry ? 'rotate-45' : ''}`} />
                </div>
                <ChevronDown className="h-5 w-5 text-gray-400 hidden lg:block" />
              </button>
              
              <motion.div 
                initial={false}
                animate={{ 
                  height: openIndustry ? 'auto' : 0,
                  opacity: openIndustry ? 1 : 0
                }}
                className="overflow-hidden lg:!h-auto lg:!opacity-100"
              >
                <div className="p-4 pt-0 sm:p-0 mb-6 lg:mt-4">
                  <h3 className="hidden lg:block text-[#c11559] font-bold text-base mb-4">Bao Bì Giấy <span className="text-gray-400 font-normal text-xs">(660)</span></h3>
                  
                  <div className="flex items-center gap-2 mb-4">
                    <MousePointer2 className="h-4 w-4 text-blue-400 rotate-45" />
                    <h4 className="text-sm font-bold text-[#20004e]">Nhóm ngành nghề</h4>
                  </div>
                  
                  <div className="space-y-3.5">
                    {categories.map((cat, i) => (
                      <div key={i} className="group cursor-pointer">
                        <p className="text-[13px] font-medium text-gray-700 group-hover:text-[#e03c31] leading-tight transition-colors">
                          {cat.name} <span className="text-gray-400 font-normal">({cat.count})</span>
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Location Filter Section */}
            <div className="bg-white rounded-[8px] border border-gray-100 lg:border-0 lg:border-t lg:pt-6">
              <button 
                onClick={() => setOpenLocation(!openLocation)}
                className="w-full flex items-center justify-between p-4 sm:p-0 sm:pb-4 lg:mb-4 transition-all hover:bg-gray-50/50 sm:hover:bg-transparent rounded-[8px] lg:rounded-none"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center lg:bg-transparent lg:w-auto lg:h-auto">
                    <MapPin className="h-4 w-4 lg:h-5 lg:w-5 text-green-500" />
                  </div>
                  <h4 className="text-[15px] lg:text-sm font-bold text-[#20004e]">Tỉnh/ Thành phố</h4>
                </div>
                <div className="lg:hidden w-6 h-6 flex items-center justify-center">
                  <Plus className={`h-4 w-4 text-gray-400 transition-transform ${openLocation ? 'rotate-45' : ''}`} />
                </div>
                <ChevronDown className="h-5 w-5 text-gray-400 hidden lg:block" />
              </button>

              <motion.div 
                initial={false}
                animate={{ 
                  height: openLocation ? 'auto' : 0,
                  opacity: openLocation ? 1 : 0
                }}
                className="overflow-hidden lg:!h-auto lg:!opacity-100"
              >
                <div className="p-4 pt-0 sm:p-0 space-y-4 pb-4 lg:mt-4">
                  {locations.map((loc, i) => (
                    <label key={i} className="flex items-center gap-2 cursor-pointer group">
                      <span className="text-[14px] text-blue-800 font-medium group-hover:underline group-hover:text-[#e03c31]">{loc}</span>
                    </label>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <section className="col-span-12 lg:col-span-6">
          <div className="space-y-3 pb-20">
            {mockSuppliers.map((supplier, idx) => (
              <SupplierCard key={supplier.id} supplier={supplier} priority={idx < 2} />
            ))}
          </div>
        </section>

        {/* Right Ads Sidebar */}
        <aside className="col-span-12 lg:col-span-3 space-y-4">
          <div className="space-y-4 sticky top-20">
            <StatsCard 
              title="This month" 
              value="$61,355.49" 
              sales="316 sales" 
              growth="5.77%" 
            />
            
            <StatsCard 
              title="This week" 
              value="$12,842.00" 
              sales="84 leads" 
              growth="12.3%" 
            />
          </div>
        </aside>
      </div>
    </main>
  );
}
