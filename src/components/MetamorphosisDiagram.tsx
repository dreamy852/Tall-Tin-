import { useState } from 'react';
import { METAMORPHOSIS_STAGES } from '../data/beetleContent';

export function MetamorphosisDiagram() {
  const [activeId, setActiveId] = useState<string>(METAMORPHOSIS_STAGES[2].id);
  const activeStage =
    METAMORPHOSIS_STAGES.find((s) => s.id === activeId) ?? METAMORPHOSIS_STAGES[0];

  const nodes = [
    { id: 'egg', cx: 180, cy: 48, label: '01 卵', sub: 'Ovum' },
    { id: 'larva', cx: 312, cy: 180, label: '02 幼蟲', sub: 'Larva' },
    { id: 'pupa', cx: 180, cy: 312, label: '03 蛹', sub: 'Pupa' },
    { id: 'imago', cx: 48, cy: 180, label: '04 成蟲', sub: 'Imago' },
  ];

  return (
    <div className="bg-[#FFFFFF] border border-[#D6D6CE] p-6 sm:p-8 lg:p-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E5E5DE]">
        <div>
          <p className="text-xs text-[#6B706C] tracking-wider">
            互動圖版 · Plate IV · Holometabola
          </p>
          <h4 className="font-serif text-2xl text-[#111312] mt-1">
            完全變態的四相循環
          </h4>
        </div>
        <p className="text-xs text-[#6B706C]">點擊任一階段，對讀生物歷程與存在隱喻</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-8">
        <div className="lg:col-span-6 flex justify-center">
          <svg
            viewBox="0 0 360 360"
            className="w-full max-w-[340px] h-auto select-none"
            role="img"
            aria-label="甲蟲完全變態四階段互動循環圖：卵、幼蟲、蛹、成蟲"
          >
            {/* Outer reference circle */}
            <circle
              cx="180"
              cy="180"
              r="132"
              fill="none"
              stroke="#D6D6CE"
              strokeWidth="1"
              strokeDasharray="3 5"
            />
            {/* Inner coordinate circle */}
            <circle
              cx="180"
              cy="180"
              r="82"
              fill="none"
              stroke="#E5E5DE"
              strokeWidth="1"
            />
            {/* Hairline axes */}
            <line x1="180" y1="24" x2="180" y2="336" stroke="#ECECE6" strokeWidth="1" />
            <line x1="24" y1="180" x2="336" y2="180" stroke="#ECECE6" strokeWidth="1" />

            {/* Directional arcs */}
            <path
              d="M 218 54 A 132 132 0 0 1 306 142"
              fill="none"
              stroke="#164E38"
              strokeWidth="1.25"
              opacity="0.45"
            />
            <path
              d="M 306 218 A 132 132 0 0 1 218 306"
              fill="none"
              stroke="#164E38"
              strokeWidth="1.25"
              opacity="0.45"
            />
            <path
              d="M 142 306 A 132 132 0 0 1 54 218"
              fill="none"
              stroke="#164E38"
              strokeWidth="1.25"
              opacity="0.45"
            />
            <path
              d="M 54 142 A 132 132 0 0 1 142 54"
              fill="none"
              stroke="#164E38"
              strokeWidth="1.25"
              opacity="0.45"
            />

            {/* Center botanical beetle emblem */}
            <g transform="translate(180 180)" stroke="#164E38" fill="none" strokeWidth="1.2">
              <ellipse cx="0" cy="6" rx="18" ry="25" opacity="0.85" />
              <line x1="0" y1="-19" x2="0" y2="31" opacity="0.7" />
              <path d="M -11 -14 C -11 -27, 11 -27, 11 -14" />
              <path d="M -6 -24 L -13 -33 M 6 -24 L 13 -33" />
              <path d="M -18 -2 L -29 -7 M -18 8 L -30 9 M -15 19 L -25 27" opacity="0.6" />
              <path d="M 18 -2 L 29 -7 M 18 8 L 30 9 M 15 19 L 25 27" opacity="0.6" />
            </g>
            <text
              x="180"
              y="228"
              textAnchor="middle"
              className="fill-[#6B706C] text-[9px] font-mono tracking-[0.2em]"
            >
              COLEOPTERA
            </text>

            {/* Interactive Stage Nodes */}
            {nodes.map((node) => {
              const isActive = node.id === activeId;
              return (
                <g
                  key={node.id}
                  onClick={() => setActiveId(node.id)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`選擇 ${node.label}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveId(node.id);
                    }
                  }}
                >
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r={isActive ? 38 : 33}
                    fill={isActive ? '#164E38' : '#F4F4F0'}
                    stroke={isActive ? '#164E38' : '#BDBDB3'}
                    strokeWidth={isActive ? '1.5' : '1'}
                    className="transition-all duration-200"
                  />
                  <text
                    x={node.cx}
                    y={node.cy - 2}
                    textAnchor="middle"
                    className={`text-[11px] font-serif font-medium ${
                      isActive ? 'fill-[#F4F4F0]' : 'fill-[#111312]'
                    }`}
                  >
                    {node.label}
                  </text>
                  <text
                    x={node.cx}
                    y={node.cy + 13}
                    textAnchor="middle"
                    className={`text-[8.5px] font-mono ${
                      isActive ? 'fill-[#C8DED2]' : 'fill-[#6B706C]'
                    }`}
                  >
                    {node.sub}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div className="flex flex-wrap gap-2">
            {METAMORPHOSIS_STAGES.map((stage) => {
              const isActive = stage.id === activeId;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveId(stage.id)}
                  className={`px-3 py-1.5 text-xs transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer border ${
                    isActive
                      ? 'bg-[#164E38] text-[#F4F4F0] border-[#164E38]'
                      : 'bg-transparent text-[#4A4F4C] border-[#D6D6CE] hover:border-[#111312] hover:text-[#111312]'
                  }`}
                >
                  {stage.order}. {stage.name.split(' · ')[0]}
                </button>
              );
            })}
          </div>

          <div className="pt-2">
            <div className="flex items-center gap-2 text-xs text-[#6B706C] font-mono tabular-nums">
              <span>STAGE {activeStage.order}</span>
              <span aria-hidden="true">·</span>
              <span>{activeStage.latin}</span>
              <span aria-hidden="true">·</span>
              <span>{activeStage.duration}</span>
            </div>
            <h5 className="font-serif text-2xl sm:text-3xl text-[#111312] mt-2">
              {activeStage.name}
            </h5>
          </div>

          <dl className="divide-y divide-[#E5E5DE] border-t border-b border-[#E5E5DE]">
            <div className="py-4">
              <dt className="text-xs text-[#6B706C] mb-1.5">自然史觀察</dt>
              <dd className="text-sm leading-relaxed text-[#2C302E]">
                {activeStage.biology}
              </dd>
            </div>
            <div className="py-4">
              <dt className="text-xs text-[#164E38] font-medium mb-1.5">存在主義詮釋</dt>
              <dd className="text-sm font-serif leading-relaxed text-[#111312] text-[15px]">
                {activeStage.philosophy}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
