import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PHILOSOPHY_PILLARS, TabId } from '../data/beetleContent';
import { EditorialImage } from './EditorialImage';
import { MetamorphosisDiagram } from './MetamorphosisDiagram';

type PillarFilter = 'all' | 'values' | 'morality' | 'worldview';

interface PhilosophyTabProps {
  initialFocus?: string;
  onNavigate: (tab: TabId) => void;
  onZoom: (image: { src: string; alt: string; fig?: string; caption?: string }) => void;
}

export function PhilosophyTab({
  initialFocus,
  onNavigate,
  onZoom,
}: PhilosophyTabProps) {
  const [filter, setFilter] = useState<PillarFilter>('all');

  useEffect(() => {
    if (
      initialFocus === 'values' ||
      initialFocus === 'morality' ||
      initialFocus === 'worldview'
    ) {
      setFilter(initialFocus);
    } else {
      setFilter('all');
    }
  }, [initialFocus]);

  const visiblePillars =
    filter === 'all'
      ? PHILOSOPHY_PILLARS
      : PHILOSOPHY_PILLARS.filter((p) => p.id === filter);

  const filterOptions: { id: PillarFilter; label: string }[] = [
    { id: 'all', label: '全部總論' },
    { id: 'values', label: '01. 價值觀' },
    { id: 'morality', label: '02. 道德' },
    { id: 'worldview', label: '03. 世界觀' },
  ];

  return (
    <div className="max-w-[1240px] mx-auto px-6 sm:px-10 py-14 lg:py-20">
      {/* Masthead */}
      <header className="pb-10 border-b border-[#D6D6CE]">
        <div className="flex items-center gap-2 text-xs text-[#6B706C]">
          <span>哲學專論</span>
          <span aria-hidden="true">·</span>
          <span>Values, Morality & Worldview</span>
          <span aria-hidden="true">·</span>
          <span>三篇完整論述</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#111312] mt-4 leading-tight">
          鞘翅底下的三種凝視
        </h1>
        <p className="text-[15px] sm:text-base text-[#4A4F4C] leading-[1.85] mt-4 max-w-2xl">
          從聖甲蟲的泥土勞動、鍬形蟲的克制對峙，到完全變態的自我溶解，我們將甲蟲的三億年演化史，轉譯為關於價值觀、道德與世界觀的三堂課。
        </p>

        {/* Interactive segmented filter */}
        <div
          className="mt-8 inline-flex flex-wrap items-center gap-1 p-1 bg-[#E9E9E3] border border-[#D6D6CE]"
          role="tablist"
          aria-label="篩選哲學主題"
        >
          {filterOptions.map((opt) => {
            const isActive = filter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilter(opt.id)}
                className={`px-4 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#111312] text-[#F4F4F0]'
                    : 'text-[#4A4F4C] hover:text-[#111312]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Pillar Essays */}
      <div className="divide-y divide-[#D6D6CE]">
        {visiblePillars.map((pillar) => (
          <section key={pillar.id} className="py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Sticky Specimen / Accession Column */}
              <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
                {pillar.image && (
                  <EditorialImage
                    src={pillar.image.src}
                    alt={pillar.image.alt}
                    fig={pillar.image.fig}
                    caption={pillar.image.caption}
                    aspectClass="aspect-[4/3]"
                    onZoom={onZoom}
                  />
                )}

                {/* Museum Accession Metadata Grid */}
                <div className="bg-[#FFFFFF] border border-[#D6D6CE] p-6">
                  <p className="text-xs font-mono tabular-nums text-[#6B706C] pb-3 border-b border-[#E5E5DE]">
                    {pillar.accession.number} · 標本檔案
                  </p>
                  <dl className="divide-y divide-[#ECECE6] text-xs">
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-[#6B706C] shrink-0">代表物種</dt>
                      <dd className="text-[#111312] text-right font-medium">
                        {pillar.accession.species}
                      </dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-[#6B706C] shrink-0">拉丁學名</dt>
                      <dd className="text-[#111312] text-right font-serif italic">
                        {pillar.accession.latin}
                      </dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-[#6B706C] shrink-0">主要棲地</dt>
                      <dd className="text-[#2C302E] text-right">
                        {pillar.accession.habitat}
                      </dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-[#6B706C] shrink-0">生命週期</dt>
                      <dd className="text-[#2C302E] text-right tabular-nums">
                        {pillar.accession.cycle}
                      </dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-[#6B706C] shrink-0">哲學核心</dt>
                      <dd className="text-[#164E38] text-right font-medium">
                        {pillar.accession.core}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              {/* Right Long-Form Reading Column */}
              <div className="lg:col-span-7 max-w-2xl">
                <div className="flex items-center gap-2 text-xs text-[#6B706C]">
                  <span className="font-mono tabular-nums">{pillar.index}</span>
                  <span aria-hidden="true">/</span>
                  <span>{pillar.english}</span>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl text-[#111312] mt-2 leading-snug">
                  {pillar.title}
                </h2>
                <p className="text-base text-[#164E38] font-serif mt-1.5">
                  {pillar.subtitle}
                </p>

                {/* Pull Quote with hairline top/bottom dividers */}
                <blockquote className="my-8 py-6 border-t border-b border-[#D6D6CE]">
                  <p className="font-serif text-xl sm:text-[1.35rem] leading-[1.7] text-[#111312]">
                    {pillar.quote}
                  </p>
                  <footer className="text-xs text-[#6B706C] mt-3">
                    — {pillar.quoteAuthor}
                  </footer>
                </blockquote>

                <div className="space-y-6">
                  {pillar.paragraphs.map((para, idx) => (
                    <p
                      key={idx}
                      className={`text-[15.5px] leading-[1.95] text-[#222624] ${
                        idx === 0 ? 'drop-cap-tc font-serif text-[17px]' : ''
                      }`}
                    >
                      {para}
                    </p>
                  ))}
                </div>

                {/* Three Core Tenets */}
                <div className="mt-10 pt-8 border-t border-[#E5E5DE]">
                  <h3 className="text-xs tracking-[0.08em] text-[#6B706C] mb-5">
                    核心命題摘錄
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {pillar.principles.map((item, i) => (
                      <div key={item.heading} className="space-y-2">
                        <span className="text-[11px] font-mono tabular-nums text-[#164E38]">
                          0{i + 1}.
                        </span>
                        <h4 className="font-serif text-lg text-[#111312] leading-snug">
                          {item.heading}
                        </h4>
                        <p className="text-xs leading-[1.75] text-[#4A4F4C]">
                          {item.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive SVG Metamorphosis Plate for Worldview */}
            {pillar.id === 'worldview' && (
              <div className="mt-14">
                <MetamorphosisDiagram />
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Next-Step Editorial Transition */}
      <div className="pt-12 border-t border-[#D6D6CE] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <p className="text-xs text-[#6B706C]">下一章節</p>
          <p className="font-serif text-2xl text-[#111312] mt-1">
            沙特與存在主義：當步行蟲爬上巴黎大理石桌
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('sartre')}
          className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#111312] hover:bg-[#164E38] text-[#F4F4F0] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>前往沙特專題</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
