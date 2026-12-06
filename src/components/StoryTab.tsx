import { useState } from 'react';
import { ArrowLeft, ArrowRight, Moon, Sun } from 'lucide-react';
import { IMAGES, STORY_CHAPTERS, TabId } from '../data/beetleContent';
import { EditorialImage } from './EditorialImage';

interface StoryTabProps {
  onNavigate: (tab: TabId) => void;
  onZoom: (image: { src: string; alt: string; fig?: string; caption?: string }) => void;
}

export function StoryTab({ onNavigate, onZoom }: StoryTabProps) {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [largeType, setLargeType] = useState(false);
  const [nightMode, setNightMode] = useState(false);

  const chapter = STORY_CHAPTERS[chapterIndex];

  const handleSelectChapter = (idx: number) => {
    setChapterIndex(idx);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className={`transition-colors duration-300 ${
        nightMode
          ? 'bg-[#111513] text-[#E6EAE7]'
          : 'bg-[#F4F4F0] text-[#111312]'
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-6 sm:px-10 py-14 lg:py-20">
        {/* Story Masthead */}
        <header
          className={`pb-10 border-b ${
            nightMode ? 'border-[#F4F4F0]/15' : 'border-[#D6D6CE]'
          }`}
        >
          <div
            className={`flex flex-wrap items-center gap-2 text-xs ${
              nightMode ? 'text-[#9BA69F]' : 'text-[#6B706C]'
            }`}
          >
            <span>原創短篇小說</span>
            <span aria-hidden="true">·</span>
            <span>卷十四特約創作</span>
            <span aria-hidden="true">·</span>
            <span>全三幕 · 約 9 分鐘</span>
          </div>

          <div className="mt-4 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h1 className="font-serif text-4xl sm:text-5xl leading-tight">
                〈第三場雨後的硬殼〉
              </h1>
              <p
                className={`font-serif italic text-base mt-2 ${
                  nightMode ? 'text-[#A8B3AC]' : 'text-[#5A605C]'
                }`}
              >
                The Shell After the Third Rain — 獻給仍在暗土中等待起飛的人
              </p>
            </div>

            {/* Reading room utility toolbar (placed in workspace body, not global header) */}
            <div className="flex flex-wrap items-center gap-2">
              <div
                className={`inline-flex p-0.5 border ${
                  nightMode
                    ? 'bg-[#19201C] border-[#F4F4F0]/15'
                    : 'bg-[#E9E9E3] border-[#D6D6CE]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setLargeType(false)}
                  className={`px-3 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    !largeType
                      ? nightMode
                        ? 'bg-[#F4F4F0] text-[#111312] font-medium'
                        : 'bg-[#111312] text-[#F4F4F0] font-medium'
                      : nightMode
                      ? 'text-[#A8B3AC]'
                      : 'text-[#4A4F4C]'
                  }`}
                >
                  標準字級
                </button>
                <button
                  type="button"
                  onClick={() => setLargeType(true)}
                  className={`px-3 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    largeType
                      ? nightMode
                        ? 'bg-[#F4F4F0] text-[#111312] font-medium'
                        : 'bg-[#111312] text-[#F4F4F0] font-medium'
                      : nightMode
                      ? 'text-[#A8B3AC]'
                      : 'text-[#4A4F4C]'
                  }`}
                >
                  舒閱大字
                </button>
              </div>

              <button
                type="button"
                onClick={() => setNightMode((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  nightMode
                    ? 'border-[#F4F4F0]/25 text-[#E6EAE7] hover:border-[#F4F4F0]'
                    : 'border-[#D6D6CE] text-[#111312] hover:border-[#111312] bg-[#FFFFFF]'
                }`}
                aria-label="切換閱讀室明暗模式"
              >
                {nightMode ? (
                  <>
                    <Sun className="w-3.5 h-3.5" />
                    <span>紙本模式</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5" />
                    <span>夜讀模式</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Chapter selector rail */}
          <nav
            className="mt-8 flex flex-wrap gap-6 sm:gap-10"
            aria-label="故事章節"
          >
            {STORY_CHAPTERS.map((ch, idx) => {
              const isActive = idx === chapterIndex;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleSelectChapter(idx)}
                  className={`pb-2.5 text-left border-b-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? nightMode
                        ? 'border-[#8FC3AA] text-[#F7F7F3]'
                        : 'border-[#164E38] text-[#111312]'
                      : nightMode
                      ? 'border-transparent text-[#8E9A92] hover:text-[#E6EAE7]'
                      : 'border-transparent text-[#6B706C] hover:text-[#111312]'
                  }`}
                >
                  <span className="text-xs font-mono mr-2">{ch.number}</span>
                  <span className="font-serif text-base">{ch.title}</span>
                </button>
              );
            })}
          </nav>
        </header>

        {/* Pattern D: Asymmetric Reading Canvas (Cover/Body + Synchronized Margin Notes) */}
        <article className="py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Main Story Prose (8 cols) */}
            <div className="lg:col-span-8">
              <div
                className={`flex flex-wrap items-center gap-2 text-xs ${
                  nightMode ? 'text-[#8FC3AA]' : 'text-[#164E38]'
                }`}
              >
                <span>{chapter.number}</span>
                <span aria-hidden="true">·</span>
                <span>{chapter.location}</span>
                <span aria-hidden="true">·</span>
                <span>{chapter.readTime}</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl mt-2">
                {chapter.title}
              </h2>
              <p
                className={`text-xs font-serif italic mt-1 ${
                  nightMode ? 'text-[#8E9A92]' : 'text-[#6B706C]'
                }`}
              >
                {chapter.subtitle}
              </p>

              <div className="mt-10 space-y-8 max-w-2xl">
                {chapter.paragraphs.map((para, idx) => (
                  <div key={idx} className="space-y-3">
                    <p
                      className={`font-serif leading-[2.05] tracking-[0.015em] ${
                        largeType ? 'text-[19px] sm:text-[20px]' : 'text-[17px]'
                      } ${
                        idx === 0
                          ? nightMode
                            ? 'drop-cap-tc-dark'
                            : 'drop-cap-tc'
                          : ''
                      } ${nightMode ? 'text-[#E1E6E3]' : 'text-[#1C201E]'}`}
                    >
                      {para.text}
                      {para.note && (
                        <sup
                          className={`ml-1 font-mono text-[10px] ${
                            nightMode ? 'text-[#8FC3AA]' : 'text-[#164E38]'
                          }`}
                        >
                          [{para.note.ref}]
                        </sup>
                      )}
                    </p>

                    {/* Mobile inline margin note */}
                    {para.note && (
                      <aside
                        className={`lg:hidden p-4 text-xs leading-relaxed border ${
                          nightMode
                            ? 'bg-[#171D1A] border-[#F4F4F0]/12 text-[#B9C4BC]'
                            : 'bg-[#FFFFFF] border-[#E0E0D8] text-[#4A4F4C]'
                        }`}
                      >
                        <p
                          className={`font-mono text-[11px] mb-1 ${
                            nightMode ? 'text-[#8FC3AA]' : 'text-[#164E38]'
                          }`}
                        >
                          {para.note.ref} · {para.note.label}
                        </p>
                        <p>{para.note.content}</p>
                      </aside>
                    )}
                  </div>
                ))}
              </div>

              {/* Chapter Pagination */}
              <div
                className={`mt-14 pt-8 border-t flex items-center justify-between gap-4 max-w-2xl ${
                  nightMode ? 'border-[#F4F4F0]/15' : 'border-[#D6D6CE]'
                }`}
              >
                {chapterIndex > 0 ? (
                  <button
                    type="button"
                    onClick={() => handleSelectChapter(chapterIndex - 1)}
                    className={`inline-flex items-center gap-2 text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      nightMode
                        ? 'text-[#D4E6DC] hover:text-white'
                        : 'text-[#111312] hover:text-[#164E38]'
                    }`}
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>上一幕：{STORY_CHAPTERS[chapterIndex - 1].title}</span>
                  </button>
                ) : (
                  <span />
                )}

                {chapterIndex < STORY_CHAPTERS.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => handleSelectChapter(chapterIndex + 1)}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      nightMode
                        ? 'bg-[#F4F4F0] text-[#111312] hover:bg-[#D4E6DC]'
                        : 'bg-[#111312] text-[#F4F4F0] hover:bg-[#164E38]'
                    }`}
                  >
                    <span>下一幕：{STORY_CHAPTERS[chapterIndex + 1].title}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate('subscribe')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#164E38] hover:bg-[#1E664A] text-[#F4F4F0] text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>喜歡這個故事？支持訂閱本刊</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Right Margin Rail: Cover Art + Archival Side Notes (4 cols) */}
            <aside className="lg:col-span-4 space-y-8 lg:sticky lg:top-24">
              <EditorialImage
                src={IMAGES.story.src}
                alt={IMAGES.story.alt}
                fig={IMAGES.story.fig}
                caption={IMAGES.story.caption}
                aspectClass="aspect-[3/4]"
                dark={nightMode}
                onZoom={onZoom}
              />

              <div
                className={`hidden lg:block p-6 border ${
                  nightMode
                    ? 'bg-[#161C19] border-[#F4F4F0]/12'
                    : 'bg-[#FFFFFF] border-[#D6D6CE]'
                }`}
              >
                <p
                  className={`text-xs tracking-[0.08em] pb-3 border-b ${
                    nightMode
                      ? 'text-[#9BA69F] border-[#F4F4F0]/10'
                      : 'text-[#6B706C] border-[#E5E5DE]'
                  }`}
                >
                  本幕旁註 · Margin Notes
                </p>
                <div className="divide-y divide-current/10 mt-2">
                  {chapter.paragraphs
                    .filter((p) => p.note)
                    .map((p) => (
                      <div key={p.note!.ref} className="py-4">
                        <p
                          className={`text-[11px] font-mono ${
                            nightMode ? 'text-[#8FC3AA]' : 'text-[#164E38]'
                          }`}
                        >
                          {p.note!.ref} · {p.note!.label}
                        </p>
                        <p
                          className={`text-xs leading-[1.8] mt-1.5 ${
                            nightMode ? 'text-[#C3CCC6]' : 'text-[#4A4F4C]'
                          }`}
                        >
                          {p.note!.content}
                        </p>
                      </div>
                    ))}
                </div>
              </div>
            </aside>
          </div>
        </article>
      </div>
    </div>
  );
}
