/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TabId } from './data/beetleContent';
import { OverviewTab } from './components/OverviewTab';
import { PhilosophyTab } from './components/PhilosophyTab';
import { SartreTab } from './components/SartreTab';
import { StoryTab } from './components/StoryTab';
import { SubscribeTab } from './components/SubscribeTab';

interface LightboxImage {
  src: string;
  alt: string;
  fig?: string;
  caption?: string;
}

const NAV_ITEMS: { id: TabId; label: string }[] = [
  { id: 'overview', label: '總覽' },
  { id: 'philosophy', label: '哲學觀' },
  { id: 'sartre', label: '沙特' },
  { id: 'story', label: '甲蟲故事' },
  { id: 'subscribe', label: '訂閱方案' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [subFocus, setSubFocus] = useState<string | undefined>(undefined);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeTab]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightbox(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigate = (tab: TabId, anchor?: string) => {
    setActiveTab(tab);
    setSubFocus(anchor);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isDarkHeader = activeTab === 'sartre';

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F4F0] text-[#111312]">
      {/* Strict 3-Zone Top Bar Contract (compact height <= 60px for mobile 15% cap) */}
      <header
        className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
          isDarkHeader
            ? 'bg-[#0E1210]/95 border-[#F4F4F0]/12 text-[#F4F4F0] backdrop-blur-sm'
            : 'bg-[#F4F4F0]/95 border-[#D6D6CE] text-[#111312] backdrop-blur-sm'
        }`}
      >
        <div className="max-w-[1240px] mx-auto px-6 sm:px-10 h-14 sm:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element Brand wordmark */}
          <button
            type="button"
            onClick={() => handleNavigate('overview')}
            className="font-serif text-xl sm:text-2xl font-medium tracking-[0.14em] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#164E38]"
          >
            鞘翅誌
          </button>

          {/* Zone 2: 5 clean single-line navigation links */}
          <nav
            className="hidden md:flex items-center gap-7 text-sm"
            aria-label="主導覽"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? isDarkHeader
                        ? 'text-[#F7F7F3] font-medium'
                        : 'text-[#111312] font-medium'
                      : isDarkHeader
                      ? 'text-[#A8B3AC] hover:text-[#F7F7F3]'
                      : 'text-[#5A605C] hover:text-[#111312]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className={`absolute left-0 right-0 -bottom-[1px] h-[1.5px] ${
                        isDarkHeader ? 'bg-[#8FC3AA]' : 'bg-[#164E38]'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action (plus mobile menu button on narrow viewports) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNavigate('subscribe')}
              className={`px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                isDarkHeader
                  ? 'bg-[#F4F4F0] text-[#0E1210] hover:bg-[#D4E6DC]'
                  : 'bg-[#164E38] text-[#F4F4F0] hover:bg-[#103B2A]'
              }`}
            >
              立即訂閱
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 cursor-pointer"
              aria-label={mobileMenuOpen ? '關閉選單' : '開啟選單'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Hairline reading depth progress bar */}
        <div
          className="h-[2px] w-full bg-transparent overflow-hidden"
          aria-hidden="true"
        >
          <div
            className={`h-full origin-left transition-transform duration-100 ${
              isDarkHeader ? 'bg-[#8FC3AA]' : 'bg-[#164E38]'
            }`}
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>

        {/* Mobile Dropdown Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              aria-label="行動裝置導覽"
              className={`md:hidden border-t px-6 py-4 flex flex-col gap-1 ${
                isDarkHeader
                  ? 'bg-[#0E1210] border-[#F4F4F0]/12'
                  : 'bg-[#F4F4F0] border-[#D6D6CE]'
              }`}
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    className={`py-2.5 text-left text-sm cursor-pointer ${
                      isActive
                        ? isDarkHeader
                          ? 'text-[#8FC3AA] font-medium'
                          : 'text-[#164E38] font-medium'
                        : ''
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Main Active Tab View */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeTab === 'overview' && (
              <OverviewTab onNavigate={handleNavigate} onZoom={setLightbox} />
            )}
            {activeTab === 'philosophy' && (
              <PhilosophyTab
                initialFocus={subFocus}
                onNavigate={handleNavigate}
                onZoom={setLightbox}
              />
            )}
            {activeTab === 'sartre' && (
              <SartreTab
                initialConcept={subFocus}
                onNavigate={handleNavigate}
                onZoom={setLightbox}
              />
            )}
            {activeTab === 'story' && (
              <StoryTab onNavigate={handleNavigate} onZoom={setLightbox} />
            )}
            {activeTab === 'subscribe' && <SubscribeTab />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Quiet Archival Footer */}
      <footer
        className={`border-t text-xs ${
          isDarkHeader
            ? 'bg-[#0A0D0B] border-[#F4F4F0]/12 text-[#8E9A92]'
            : 'bg-[#F4F4F0] border-[#D6D6CE] text-[#5A605C]'
        }`}
      >
        <div className="max-w-[1240px] mx-auto px-6 sm:px-10 py-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-2">
            <p
              className={`font-serif text-lg tracking-[0.14em] ${
                isDarkHeader ? 'text-[#F4F4F0]' : 'text-[#111312]'
              }`}
            >
              鞘翅誌
            </p>
            <p className="max-w-sm leading-relaxed">
              以甲蟲自然史為鏡，探索價值觀、道德、世界觀與存在主義的中文獨立圖文季刊。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer ${
                  isDarkHeader ? 'hover:text-[#F4F4F0]' : 'hover:text-[#111312]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <p className="font-mono tabular-nums text-[11px] opacity-80">
            © 2026 鞘翅誌 · Vol. XIV
          </p>
        </div>
      </footer>

      {/* User-triggered Archival Image Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 bg-[#0A0D0B]/92 backdrop-blur-sm flex items-center justify-center p-6 sm:p-10"
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.fig ?? '放大圖版'}
          >
            <div
              className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="關閉圖版檢視"
                className="self-end mb-3 p-2 text-[#D4E6DC] hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                referrerPolicy="no-referrer"
                className="max-h-[76vh] w-auto object-contain"
              />
              {(lightbox.fig || lightbox.caption) && (
                <p className="mt-4 text-xs text-[#C3CCC6] font-serif text-center max-w-2xl leading-relaxed">
                  {lightbox.fig && (
                    <span className="font-mono mr-2 text-[#8FC3AA]">
                      {lightbox.fig}
                    </span>
                  )}
                  {lightbox.caption}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
