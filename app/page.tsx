import dynamic from 'next/dynamic';
import Hero from '@/components/Hero';
import CategoryGrid from '@/components/CategoryGrid';

const SkillCards = dynamic(() => import('@/components/SkillCards'), { ssr: true });
const BottomSections = dynamic(() => import('@/components/BottomSections'), { ssr: true });

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f4f5f5] pb-12">
      <Hero />
      <CategoryGrid />
      <BottomSections />
    </main>
  );
}
function LinkItem({ label }: { label: string }) {
  return (
    <a href="#" className="text-xs text-gray-500 hover:text-[#ff8800] transition-colors font-medium">
      {label}
    </a>
  );
}
