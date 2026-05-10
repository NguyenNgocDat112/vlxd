import type { Metadata } from 'next';
import { Reddit_Sans } from 'next/font/google';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import './globals.css';

const redditSans = Reddit_Sans({
  subsets: ['latin'],
  variable: '--font-reddit-sans',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Nhà Tốt - Mua Bán, Cho Thuê Bất Động Sản Của Chợ Tốt',
  description: 'Nhà Tốt - Nền tảng mua bán, cho thuê bất động sản hàng đầu Việt Nam. Tìm kiếm hàng nghìn tin đăng nhà đất, căn hộ, biệt thự giá rẻ.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${redditSans.variable}`}>
      <body suppressHydrationWarning className="font-sans antialiased text-[#222222] bg-[#f4f4f4]">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
