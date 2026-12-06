import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  IMAGES,
  SARTRE_CONCEPTS,
  THINKER_COMPARISON,
  TabId,
} from '../data/beetleContent';
import { EditorialImage } from './EditorialImage';

interface SartreTabProps {
  initialConcept?: string;
  onNavigate: (tab: TabId) => void;
  onZoom: (image: { src: string; alt: string; fig?: string; caption?: string }) => void;
}

export function SartreTab({
  initialConcept,
  onNavigate,
  onZoom,
}: SartreTabProps) {
  const [selectedId, setSelectedId] = useState<string>(SARTRE_CONCEPTS[0].id);
  const [stance, setStance] = useState<'authentic' | 'badFaith'>('authentic');

  useEffect(() => {
    if (
      initialConcept &&
      SARTRE_CONCEPTS.some((c) => c.id === initialConcept)
    ) {
      setSelectedId(initialConcept);
    }
  }, [initialConcept]);

  const active =
    SARTRE_CONCEPTS.find((c) => c.id === selectedId) ?? SARTRE_CONCEPTS[0];

  return (
    <div className="bg-[#0E1210] text-[#F4F4F0]">
      {/* Dark Masthead */}
      <section className="max-w-[1240px] mx-auto px-6 sm:px-10 pt-14 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-10 border-b border-[#F4F4F0]/15">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#9BA69F]">
              <span>哲學檔案</span>
              <span aria-hidden="true">·</span>
              <span>Jean-Paul Sartre (1905–1980)</span>
              <span aria-hidden="true">·</span>
              <span>Paris, Saint-Germain-des-Prés</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] text-[#F7F7F3] mt-4 leading-[1.18]">
              沙特與存在主義：
              <br />
              拒絕被釘成標本的自由
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm leading-[1.85] text-[#C3CCC6]">
              1943 年《存在與虛無》出版於巴黎。若把一隻黑色步行蟲放上花神咖啡館的大理石桌，牠的硬殼與步履，正好映照出「自在」與「自為」之間最鋒利的界線。
            </p>
          </div>
        </div>

        <div className="mt-12">
          <EditorialImage
            src={IMAGES.sartre.src}
            alt={IMAGES.sartre.alt}
            fig={IMAGES.sartre.fig}
            caption={IMAGES.sartre.caption}
            aspectClass="aspect-[16/9]"
            dark
            onZoom={onZoom}
            priority
          />
        </div>
      </section>

      {/* Interactive 4-Proposition Dossier */}
      <section className="border-t border-[#F4F4F0]/12 bg-[#121714]">
        <div className="max-w-[1240px] mx-auto px-6 sm:px-10 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Selector Rail */}
            <div className="lg:col-span-4 space-y-2" role="tablist" aria-label="沙特核心命題">
              <p className="text-xs text-[#9BA69F] tracking-[0.08em] mb-4">
                四大核心命題 · 點擊切換對讀
              </p>
              {SARTRE_CONCEPTS.map((item) => {
                const isActive = item.id === active.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedId(item.id)}
                    className={`w-full text-left p-5 transition-colors duration-200 border cursor-pointer ${
                      isActive
                        ? 'bg-[#164E38] border-[#267355] text-[#F7F7F3]'
                        : 'bg-[#0E1210]/60 border-[#F4F4F0]/10 text-[#C3CCC6] hover:border-[#F4F4F0]/35 hover:text-[#F7F7F3]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-serif text-xl">{item.title}</span>
                      <span
                        className={`text-xs font-mono tabular-nums ${
                          isActive ? 'text-[#C8DED2]' : 'text-[#828E86]'
                        }`}
                      >
                        {item.index}
                      </span>
                    </div>
                    <p
                      className={`text-xs font-serif italic mt-1 ${
                        isActive ? 'text-[#D4E6DC]' : 'text-[#8E9A92]'
                      }`}
                    >
                      {item.french}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Essay Panel */}
            <div className="lg:col-span-8 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#8FC3AA] font-mono tabular-nums">
                <span>DOSSIER {active.index}</span>
                <span aria-hidden="true">·</span>
                <span className="font-sans">{active.beetleMetaphor}</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl text-[#F7F7F3] mt-3">
                {active.title}
              </h2>
              <p className="text-base text-[#B9C4BC] font-serif italic mt-1">
                {active.french} — {active.tagline}
              </p>

              {/* Bilingual Quote */}
              <blockquote className="my-8 py-6 border-t border-b border-[#F4F4F0]/15">
                <p className="font-serif italic text-xl sm:text-2xl text-[#D4E6DC] leading-relaxed">
                  {active.quoteFr}
                </p>
                <p className="font-serif text-lg text-[#F7F7F3] mt-2">
                  {active.quoteZh}
                </p>
                <footer className="text-xs text-[#8E9A92] mt-3">
                  — {active.source}
                </footer>
              </blockquote>

              <div className="space-y-5">
                {active.analysis.map((p, idx) => (
                  <p
                    key={idx}
                    className={`text-[15.5px] leading-[1.95] tracking-[0.01em] text-[#D7DDD9] ${
                      idx === 0 ? 'drop-cap-tc-dark font-serif text-[17px]' : ''
                    }`}
                  >
                    {p}
                  </p>
                ))}
              </div>

              {/* Interactive Existential Stance Comparison */}
              <div className="mt-10 p-6 sm:p-8 bg-[#0E1210] border border-[#F4F4F0]/15">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F4F4F0]/10">
                  <p className="text-xs text-[#9BA69F] tracking-[0.06em]">
                    思想實驗 · 兩種回應姿態
                  </p>
                  <div className="inline-flex p-0.5 bg-[#19201C] border border-[#F4F4F0]/12">
                    <button
                      type="button"
                      onClick={() => setStance('badFaith')}
                      className={`px-3 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        stance === 'badFaith'
                          ? 'bg-[#F4F4F0] text-[#0E1210] font-medium'
                          : 'text-[#A8B3AC] hover:text-white'
                      }`}
                    >
                      自欺（躲進硬殼）
                    </button>
                    <button
                      type="button"
                      onClick={() => setStance('authentic')}
                      className={`px-3 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        stance === 'authentic'
                          ? 'bg-[#164E38] text-[#F4F4F0] font-medium'
                          : 'text-[#A8B3AC] hover:text-white'
                      }`}
                    >
                      真誠（掀翅承擔）
                    </button>
                  </div>
                </div>

                <p className="text-sm text-[#B9C4BC] mt-5 leading-relaxed">
                  {active.dilemma.prompt}
                </p>
                <p className="font-serif text-lg text-[#F7F7F3] mt-3 leading-[1.8]">
                  {stance === 'authentic'
                    ? active.dilemma.authentic
                    : active.dilemma.badFaith}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparative Table: Fabre × Kafka × Sartre */}
      <section className="border-t border-[#F4F4F0]/12 bg-[#0E1210]">
        <div className="max-w-[1240px] mx-auto px-6 sm:px-10 py-16 lg:py-24">
          <div className="max-w-2xl mb-10">
            <p className="text-xs text-[#9BA69F] tracking-[0.08em]">
              思想史對照 · Comparative Index
            </p>
            <h2 className="font-serif text-3xl text-[#F7F7F3] mt-2">
              三位作家眼中的甲蟲
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-[#F4F4F0]/20 text-xs text-[#9BA69F]">
                  <th className="py-3.5 pr-6 font-normal">作者與代表作</th>
                  <th className="py-3.5 pr-6 font-normal">觀察視角</th>
                  <th className="py-3.5 pr-6 font-normal">甲蟲意象</th>
                  <th className="py-3.5 font-normal">哲學啟示</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F4F4F0]/10 text-sm">
                {THINKER_COMPARISON.map((row) => (
                  <tr key={row.thinker} className="align-top">
                    <td className="py-5 pr-6 whitespace-nowrap">
                      <p className="font-serif text-base text-[#F7F7F3]">
                        {row.thinker}
                      </p>
                      <p className="text-xs text-[#8E9A92] font-mono tabular-nums mt-0.5">
                        {row.work}
                      </p>
                    </td>
                    <td className="py-5 pr-6 text-[#8FC3AA] whitespace-nowrap">
                      {row.lens}
                    </td>
                    <td className="py-5 pr-6 text-[#CFD6D1] leading-relaxed">
                      {row.beetleImage}
                    </td>
                    <td className="py-5 text-[#F4F4F0] font-serif leading-relaxed">
                      {row.takeaway}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-14 pt-10 border-t border-[#F4F4F0]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-xs text-[#9BA69F]">下一章節 · 原創短篇</p>
              <p className="font-serif text-2xl text-[#F7F7F3] mt-1">
                〈第三場雨後的硬殼〉
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('story')}
              className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#F4F4F0] text-[#0E1210] hover:bg-[#D4E6DC] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>進入故事閱讀室</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
