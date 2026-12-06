import { ArrowRight } from 'lucide-react';
import {
  IMAGES,
  PHILOSOPHY_PILLARS,
  SARTRE_CONCEPTS,
  TabId,
} from '../data/beetleContent';
import { EditorialImage } from './EditorialImage';

interface OverviewTabProps {
  onNavigate: (tab: TabId, subAnchor?: string) => void;
  onZoom: (image: { src: string; alt: string; fig?: string; caption?: string }) => void;
}

export function OverviewTab({ onNavigate, onZoom }: OverviewTabProps) {
  return (
    <div>
      {/* 1. Full-Bleed Dramatic Museum Hero */}
      <section className="relative bg-[#0E1210] text-[#F4F4F0] overflow-hidden">
        <div className="relative min-h-[78vh] lg:min-h-[82vh] flex items-end lg:items-center">
          <img
            src={IMAGES.hero.src}
            alt={IMAGES.hero.alt}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center lg:object-right opacity-90"
          />
          {/* Measured directional scrim for high contrast text */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0E1210] via-[#0E1210]/65 to-[#0E1210]/20 lg:bg-gradient-to-r lg:from-[#0E1210]/95 lg:via-[#0E1210]/65 lg:to-transparent"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-[1240px] mx-auto px-6 sm:px-10 py-16 lg:py-24">
            <div className="max-w-xl">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#B9C4BC] tracking-[0.08em]">
                <span>卷十四</span>
                <span aria-hidden="true">·</span>
                <span>自然史與存在主義</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">2026</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-medium leading-[1.16] tracking-[0.02em] text-[#F7F7F3] mt-5">
                披殼而行：
                <br />
                甲蟲教給我們的存在課
              </h1>

              <p className="text-[15px] sm:text-base leading-[1.85] text-[#CFD6D1] mt-6 max-w-lg tracking-[0.01em]">
                在腐植土下沉默數百日，只為盛夏一次掀開鞘翅的抉擇。本刊以鞘翅目自然史為鏡，深入凝視
                <strong className="font-medium text-[#F7F7F3]">價值觀、道德、世界觀</strong>
                ，並與尚-保羅·沙特（Jean-Paul Sartre）展開一場跨越物種的哲學對話。
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('philosophy')}
                  className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#164E38] hover:bg-[#1E664A] text-[#F4F4F0] text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>開始閱讀專題</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('story')}
                  className="inline-flex items-center gap-2 px-5 py-3 border border-[#F4F4F0]/35 hover:border-[#F4F4F0] text-[#F4F4F0] text-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>閱讀原創短篇</span>
                </button>
              </div>
            </div>
          </div>

          <div className="hidden lg:block absolute bottom-6 right-10 z-10 text-right text-[11px] text-[#B9C4BC]/85 font-mono tabular-nums">
            <span>{IMAGES.hero.fig} · Trypoxylus dichotomus</span>
          </div>
        </div>

        {/* Operational Curatorial Ribbon */}
        <div className="border-t border-[#F4F4F0]/12 bg-[#0B0E0C]">
          <div className="max-w-[1240px] mx-auto px-6 sm:px-10 py-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-xs text-[#A8B3AC]">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="tabular-nums">收錄圖版 5 幅</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">哲學論述 3 篇</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">沙特命題 4 講</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">短篇小說 3 幕</span>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('subscribe')}
              className="text-[#D4E6DC] hover:text-white underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              本期數位與實體典藏已開放訂閱
            </button>
          </div>
        </div>
      </section>

      {/* 2. Opening Editorial Manifesto */}
      <section className="max-w-[1240px] mx-auto px-6 sm:px-10 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs text-[#6B706C] tracking-[0.08em]">
              卷首語 · Editorial Note
            </p>
            <h2 className="font-serif text-3xl text-[#111312] mt-3 leading-snug">
              為何在這個時代，
              <br />
              重新凝視一隻甲蟲？
            </h2>
          </div>
          <div className="lg:col-span-8 max-w-2xl">
            <p className="font-serif text-lg sm:text-[1.15rem] leading-[1.95] text-[#1D211F] drop-cap-tc">
              地球上每四種已知動物裡，就有一種披著硬質鞘翅。牠們熬過恐龍滅絕與冰河紀，不靠龐大身軀，而靠一種矛盾的智慧：把前翅鍛造成足以抵禦泥石的盔甲，同時在盔甲之下，小心翼翼地保留一對透明、脆弱、隨時能飛往夜空的後翅。
            </p>
            <p className="text-[15px] leading-[1.9] text-[#4A4F4C] mt-5">
              我們活在一個鼓勵人加速展示、卻少有機會沉默發酵的年代。當焦慮與他人的目光把人釘成標本，甲蟲的完全變態與沙特的存在主義在此刻交會——提醒我們：外殼是為了保護尚未成形的自由，而不是埋葬它的棺木。
            </p>
          </div>
        </div>
      </section>

      {/* 3. Three Core Philosophical Pillars Preview */}
      <section className="border-t border-[#D6D6CE] bg-[#FFFFFF]">
        <div className="max-w-[1240px] mx-auto px-6 sm:px-10 py-20 lg:py-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E5E5DE]">
            <div>
              <p className="text-xs text-[#6B706C] tracking-[0.08em]">
                哲學觀總覽 · Three Pillars
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#111312] mt-2">
                價值觀、道德與世界觀
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('philosophy')}
              className="inline-flex items-center gap-2 text-sm text-[#164E38] hover:text-[#103B2A] font-medium whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>閱讀完整三篇長論</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Two illustrated columns + one typographic structural tier (3-tier salience) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-12 items-stretch">
            {PHILOSOPHY_PILLARS.slice(0, 2).map((pillar) => (
              <article key={pillar.id} className="flex flex-col justify-between">
                <div>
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
                  <div className="mt-6 flex items-center gap-2 text-xs text-[#6B706C]">
                    <span className="font-mono tabular-nums">{pillar.index}</span>
                    <span aria-hidden="true">/</span>
                    <span>{pillar.english}</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#111312] mt-2">
                    {pillar.title}：{pillar.subtitle}
                  </h3>
                  <p className="text-[15px] leading-[1.85] text-[#4A4F4C] mt-3">
                    {pillar.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#ECECE6] flex items-center justify-between text-xs">
                  <span className="text-[#6B706C] font-serif italic">
                    {pillar.accession.latin}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('philosophy', pillar.id)}
                    className="inline-flex items-center gap-1.5 text-[#111312] hover:text-[#164E38] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>深入閱讀</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Third pillar: Full-width editorial horizontal spread */}
          <article className="mt-14 pt-12 border-t border-[#E5E5DE] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2 text-xs text-[#6B706C]">
                <span className="font-mono tabular-nums">03</span>
                <span aria-hidden="true">/</span>
                <span>{PHILOSOPHY_PILLARS[2].english}</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#111312] mt-2">
                {PHILOSOPHY_PILLARS[2].title}：
                <br />
                {PHILOSOPHY_PILLARS[2].subtitle}
              </h3>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15px] leading-[1.85] text-[#4A4F4C]">
                {PHILOSOPHY_PILLARS[2].summary}
              </p>
              <p className="font-serif text-sm text-[#164E38] mt-3">
                {PHILOSOPHY_PILLARS[2].quote}
              </p>
            </div>
            <div className="lg:col-span-3 flex lg:justify-end">
              <button
                type="button"
                onClick={() => onNavigate('philosophy', 'worldview')}
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#111312] text-[#111312] hover:bg-[#111312] hover:text-[#F4F4F0] text-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>檢視變態循環圖版</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* 4. Nocturnal Sartre Feature Band */}
      <section className="bg-[#0E1210] text-[#F4F4F0]">
        <div className="max-w-[1240px] mx-auto px-6 sm:px-10 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-12">
            <div className="lg:col-span-7">
              <p className="text-xs text-[#9BA69F] tracking-[0.08em]">
                專題對讀 · Jean-Paul Sartre (1905–1980)
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] text-[#F7F7F3] mt-3 leading-tight">
                沙特與左岸的步行蟲
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="font-serif italic text-xl text-[#D4E6DC] leading-relaxed">
                « L’existence précède l’essence. »
              </p>
              <p className="text-xs text-[#9BA69F] mt-1">
                存在先於本質 — 當我們拒絕被釘成標本，自由才真正開始。
              </p>
            </div>
          </div>

          <EditorialImage
            src={IMAGES.sartre.src}
            alt={IMAGES.sartre.alt}
            fig={IMAGES.sartre.fig}
            caption={IMAGES.sartre.caption}
            aspectClass="aspect-[16/9]"
            dark
            onZoom={onZoom}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12 pt-10 border-t border-[#F4F4F0]/15">
            {SARTRE_CONCEPTS.map((concept) => (
              <button
                key={concept.id}
                type="button"
                onClick={() => onNavigate('sartre', concept.id)}
                className="text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8FC3AA]"
              >
                <span className="text-xs font-mono tabular-nums text-[#8FC3AA]">
                  {concept.index}
                </span>
                <h3 className="font-serif text-xl text-[#F7F7F3] mt-2 group-hover:text-[#8FC3AA] transition-colors">
                  {concept.title}
                </h3>
                <p className="text-xs font-serif italic text-[#9BA69F] mt-1">
                  {concept.french}
                </p>
                <p className="text-sm text-[#C3CCC6] leading-relaxed mt-3">
                  {concept.tagline}
                </p>
              </button>
            ))}
          </div>

          <div className="mt-12 flex justify-start">
            <button
              type="button"
              onClick={() => onNavigate('sartre')}
              className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#F4F4F0] text-[#0E1210] hover:bg-[#D4E6DC] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>進入沙特哲學檔案</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. Illustrated Short Story Spread */}
      <section className="max-w-[1240px] mx-auto px-6 sm:px-10 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-5">
            <EditorialImage
              src={IMAGES.story.src}
              alt={IMAGES.story.alt}
              fig={IMAGES.story.fig}
              caption={IMAGES.story.caption}
              aspectClass="aspect-[3/4]"
              onZoom={onZoom}
            />
          </div>
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex items-center gap-2 text-xs text-[#6B706C]">
              <span>原創短篇小說</span>
              <span aria-hidden="true">·</span>
              <span>全三幕</span>
              <span aria-hidden="true">·</span>
              <span>閱讀約 9 分鐘</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#111312] mt-4 leading-tight">
              〈第三場雨後的硬殼〉
            </h2>
            <p className="font-serif italic text-base text-[#5A605C] mt-2">
              The Shell After the Third Rain
            </p>

            <div className="my-8 py-8 border-t border-b border-[#D6D6CE] space-y-5 max-w-xl">
              <p className="font-serif text-[17px] leading-[1.95] text-[#1D211F] drop-cap-tc">
                在長出那層墨綠色的硬殼之前，七號標本並沒有名字，也沒有顏色。他在一棵傾倒的柳杉底下度過了四百零二個沒有晝夜的日子。直到第三年春末，某種無法命名的騷動從他背部深處升起——不是飢餓，而是一種近乎疼痛的空白。
              </p>
              <p className="font-serif text-[16px] leading-[1.9] text-[#4A4F4C]">
                一隻破土而出的吉丁蟲，與一位在雨夜裡翻譯沙特手稿的失眠譯者，隔著掛滿水珠的窗玻璃彼此凝視。
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigate('story')}
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#111312] hover:bg-[#164E38] text-[#F4F4F0] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>閱讀完整故事</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-xs text-[#6B706C]">
                附同步哲學旁註與夜間閱讀模式
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Quiet Subscription Invitation */}
      <section className="border-t border-[#D6D6CE] bg-[#E9E9E3]">
        <div className="max-w-[1240px] mx-auto px-6 sm:px-10 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="text-xs text-[#5A605C] tracking-[0.08em]">
                獨立出版支持 · Membership & Print
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#111312] mt-2">
                訂閱《鞘翅誌》，收藏慢下來的思考
              </h2>
              <p className="text-[15px] leading-relaxed text-[#4A4F4C] mt-3 max-w-2xl">
                我們不仰賴演算法與橫幅廣告，由讀者直接支持每一幅微距攝影、自然史考據與存在主義中文譯注。單期贊助
                <span className="font-mono tabular-nums text-[#111312] mx-1">NT$ 120</span>
                起，年度典藏含手工線裝實體季刊。
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={() => onNavigate('subscribe')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#164E38] hover:bg-[#103B2A] text-[#F4F4F0] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>查看訂閱與付款方案</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
