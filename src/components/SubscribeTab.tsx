import { FormEvent, useState } from 'react';
import { Check, Lock, ShieldCheck } from 'lucide-react';
import {
  PAYMENT_METHODS,
  PaymentMethodId,
  SUBSCRIPTION_TIERS,
} from '../data/beetleContent';

interface ReceiptState {
  memberId: string;
  tierName: string;
  billingLabel: string;
  amount: number;
  methodLabel: string;
  name: string;
  email: string;
  date: string;
}

function formatCardNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function formatExpiry(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 4);
  if (digits.length >= 3) {
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  }
  return digits;
}

export function SubscribeTab() {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('annual');
  const [selectedTierId, setSelectedTierId] = useState<string>('collector');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>('card');
  const [extraSupport, setExtraSupport] = useState<number>(0);

  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [receipt, setReceipt] = useState<ReceiptState | null>(null);

  const selectedTier =
    SUBSCRIPTION_TIERS.find((t) => t.id === selectedTierId) ??
    SUBSCRIPTION_TIERS[2];

  const basePrice = selectedTier.oneTime
    ? selectedTier.monthlyPrice
    : billing === 'annual'
    ? selectedTier.annualPrice
    : selectedTier.monthlyPrice;

  const totalAmount = basePrice + extraSupport;

  const needsShipping =
    selectedTier.id === 'collector' || selectedTier.id === 'conservatory';

  const billingLabel = selectedTier.oneTime
    ? '單次付款'
    : billing === 'annual'
    ? '年付方案（每年自動續訂）'
    : '月付方案（每月自動續訂）';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim()) {
      setErrorMsg('請填寫訂閱者姓名。');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('請輸入有效的電子信箱，以便寄送數位刊物與收據。');
      return;
    }
    if (needsShipping && !address.trim()) {
      setErrorMsg('此方案包含實體精印季刊，請填寫收件地址。');
      return;
    }
    if (paymentMethod === 'card') {
      const cardDigits = cardNumber.replace(/\s/g, '');
      if (cardDigits.length < 16) {
        setErrorMsg('請輸入完整的 16 位信用卡卡號（預覽模式可輸入任意 16 位數字）。');
        return;
      }
      if (!/^\d{2}\/\d{2}$/.test(expiry)) {
        setErrorMsg('請輸入有效期限（格式 MM/YY）。');
        return;
      }
      if (cvc.replace(/\D/g, '').length < 3) {
        setErrorMsg('請輸入 3–4 位安全碼（CVC）。');
        return;
      }
    }

    setIsProcessing(true);
    window.setTimeout(() => {
      const code = Math.floor(1000 + Math.random() * 9000);
      const methodObj =
        PAYMENT_METHODS.find((m) => m.id === paymentMethod) ??
        PAYMENT_METHODS[0];

      setReceipt({
        memberId: `ELY-2026-${code}`,
        tierName: selectedTier.name,
        billingLabel,
        amount: totalAmount,
        methodLabel: methodObj.label,
        name: name.trim(),
        email: email.trim(),
        date: '2026 / 12 / 05',
      });
      setIsProcessing(false);
    }, 550);
  };

  return (
    <div className="max-w-[1240px] mx-auto px-6 sm:px-10 py-14 lg:py-20">
      {/* Masthead */}
      <header className="pb-10 border-b border-[#D6D6CE]">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B706C]">
          <span>訂閱與贊助</span>
          <span aria-hidden="true">·</span>
          <span>Independent Publishing</span>
          <span aria-hidden="true">·</span>
          <span>無廣告純粹閱讀</span>
        </div>

        <div className="mt-4 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#111312] leading-tight">
              支持《鞘翅誌》獨立出版
            </h1>
            <p className="text-[15px] sm:text-base text-[#4A4F4C] leading-[1.85] mt-3 max-w-2xl">
              每一筆訂閱與贊助，都直接投入微距攝影拍攝、自然史考據、存在主義文獻譯注與手工線裝印刷。選擇適合你的收藏方式，隨時可調整或取消。
            </p>
          </div>

          {/* Billing cycle segmented toggle (lives cleanly in tab body) */}
          <div
            className="inline-flex p-1 bg-[#E9E9E3] border border-[#D6D6CE] self-start lg:self-end"
            role="group"
            aria-label="選擇計費週期"
          >
            <button
              type="button"
              onClick={() => setBilling('monthly')}
              className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                billing === 'monthly'
                  ? 'bg-[#111312] text-[#F4F4F0]'
                  : 'text-[#4A4F4C] hover:text-[#111312]'
              }`}
            >
              月付
            </button>
            <button
              type="button"
              onClick={() => setBilling('annual')}
              className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                billing === 'annual'
                  ? 'bg-[#164E38] text-[#F4F4F0]'
                  : 'text-[#4A4F4C] hover:text-[#111312]'
              }`}
            >
              年付 · 省 17%
            </button>
          </div>
        </div>
      </header>

      {/* Main Grid: Tiers + Interactive Payment Checkout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 items-start">
        {/* Left: 4 Subscription Plans */}
        <div className="lg:col-span-7 space-y-4">
          <p className="text-xs text-[#6B706C] tracking-[0.08em] mb-2">
            01. 選擇訂閱或贊助方案
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
            {SUBSCRIPTION_TIERS.map((tier) => {
              const isSelected = tier.id === selectedTierId;
              const price = tier.oneTime
                ? tier.monthlyPrice
                : billing === 'annual'
                ? tier.annualPrice
                : tier.monthlyPrice;
              const unit = tier.oneTime
                ? '單次'
                : billing === 'annual'
                ? '年'
                : '月';

              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => {
                    setSelectedTierId(tier.id);
                    setReceipt(null);
                  }}
                  aria-pressed={isSelected}
                  className={`text-left p-6 flex flex-col justify-between transition-colors duration-150 border cursor-pointer ${
                    isSelected
                      ? 'bg-[#FFFFFF] border-[#164E38] ring-1 ring-[#164E38]'
                      : 'bg-[#FFFFFF]/70 border-[#D6D6CE] hover:border-[#111312] hover:bg-[#FFFFFF]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-serif italic text-[#6B706C]">
                        {tier.english}
                      </span>
                      {tier.recommended && (
                        <span className="text-[#164E38] font-medium">
                          編輯部推薦
                        </span>
                      )}
                    </div>

                    <h2 className="font-serif text-2xl text-[#111312] mt-2">
                      {tier.name}
                    </h2>

                    <div className="mt-4 pb-4 border-b border-[#ECECE6] flex items-baseline gap-1.5">
                      <span className="text-xs text-[#6B706C] font-mono">NT$</span>
                      <span className="font-mono text-3xl font-medium tabular-nums text-[#111312]">
                        {price.toLocaleString()}
                      </span>
                      <span className="text-xs text-[#6B706C]">/ {unit}</span>
                    </div>

                    <p className="text-xs leading-[1.75] text-[#4A4F4C] mt-4">
                      {tier.tagline}
                    </p>

                    <ul className="mt-4 space-y-2 text-xs text-[#2C302E]">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#164E38] shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-6 pt-3 border-t border-[#F0F0EA] text-[11px] text-[#6B706C]">
                    {isSelected ? '已選擇此方案' : '點擊選擇此方案'} · {tier.deliveryNote}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Transparent editorial proof adjacent to pricing claim */}
          <div className="pt-8 mt-6 border-t border-[#D6D6CE] grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
            <div>
              <p className="font-mono text-xl tabular-nums text-[#111312]">2,840+</p>
              <p className="text-[#5A605C] mt-1">台灣、香港與海外付費讀者（2026 統計）</p>
            </div>
            <div>
              <p className="font-mono text-xl tabular-nums text-[#111312]">4 期 / 年</p>
              <p className="text-[#5A605C] mt-1">穩定按季發行，每期逾 120 頁圖文</p>
            </div>
            <div>
              <p className="font-mono text-xl tabular-nums text-[#111312]">100%</p>
              <p className="text-[#5A605C] mt-1">零第三方橫幅廣告，純由讀者贊助</p>
            </div>
          </div>

          {/* Reader Testimonial */}
          <blockquote className="pt-6 border-t border-[#E5E5DE]">
            <p className="font-serif text-base leading-[1.85] text-[#2C302E]">
              「很少有一份中文刊物能把昆蟲微距攝影與沙特的現象學編排得如此安靜而有力量。每季收到線裝實體本，都是我把手機關機整個下午的理由。」
            </p>
            <footer className="text-xs text-[#6B706C] mt-2">
              林懷恩 · 獨立書店選書人 · 台中（年度典藏會員，連續訂閱 2 年）
            </footer>
          </blockquote>
        </div>

        {/* Right: Payment Checkout Form OR Confirmed Membership Pass */}
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <p className="text-xs text-[#6B706C] tracking-[0.08em] mb-4">
            02. {receipt ? '會員收藏證與收據' : '填寫資料與付款'}
          </p>

          {receipt ? (
            <div className="bg-[#0E1210] text-[#F4F4F0] p-8 border border-[#164E38]">
              <div className="flex items-center justify-between text-xs text-[#8FC3AA] font-mono tabular-nums pb-4 border-b border-[#F4F4F0]/15">
                <span>MEMBERSHIP PASS</span>
                <span>{receipt.memberId}</span>
              </div>

              <div className="py-6">
                <p className="text-xs text-[#B9C4BC]">訂閱確認完成</p>
                <h3 className="font-serif text-3xl text-[#F7F7F3] mt-1">
                  感謝你的支持，{receipt.name}
                </h3>
                <p className="text-xs text-[#A8B3AC] leading-relaxed mt-3">
                  歡迎加入《鞘翅誌》讀者標本室。本期數位典藏版下載連結與電子收據已準備妥當，將寄送至{' '}
                  <span className="text-[#F4F4F0] font-mono">{receipt.email}</span>。
                </p>
              </div>

              <dl className="divide-y divide-[#F4F4F0]/12 border-t border-b border-[#F4F4F0]/15 text-xs">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#9BA69F]">訂閱方案</dt>
                  <dd className="text-[#F7F7F3] font-medium">{receipt.tierName}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#9BA69F]">計費週期</dt>
                  <dd className="text-[#CFD6D1]">{receipt.billingLabel}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#9BA69F]">付款方式</dt>
                  <dd className="text-[#CFD6D1]">{receipt.methodLabel}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#9BA69F]">成立日期</dt>
                  <dd className="font-mono tabular-nums text-[#CFD6D1]">{receipt.date}</dd>
                </div>
                <div className="py-3.5 flex justify-between gap-4 text-sm">
                  <dt className="text-[#B9C4BC]">總計金額</dt>
                  <dd className="font-mono tabular-nums text-[#8FC3AA] font-medium">
                    NT$ {receipt.amount.toLocaleString()}
                  </dd>
                </div>
              </dl>

              <p className="text-[11px] text-[#8E9A92] leading-relaxed mt-5">
                提醒：此頁面為互動式結帳預覽介面，不會產生任何真實扣款或儲存卡片資訊。
              </p>

              <button
                type="button"
                onClick={() => setReceipt(null)}
                className="mt-6 w-full py-3 border border-[#F4F4F0]/35 hover:border-[#F4F4F0] text-xs text-[#F4F4F0] transition-colors cursor-pointer"
              >
                返回修改或選擇其他方案
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#FFFFFF] border border-[#D6D6CE] p-6 sm:p-8 space-y-6"
            >
              {/* Selected Plan Summary */}
              <div className="pb-5 border-b border-[#E5E5DE] flex items-baseline justify-between gap-4">
                <div>
                  <p className="font-serif text-xl text-[#111312]">
                    {selectedTier.name}
                  </p>
                  <p className="text-xs text-[#6B706C] mt-0.5">{billingLabel}</p>
                </div>
                <p className="font-mono text-xl tabular-nums text-[#111312] font-medium shrink-0">
                  NT$ {basePrice.toLocaleString()}
                </p>
              </div>

              {/* Optional extra tip for editorial team */}
              <div>
                <p className="text-xs text-[#4A4F4C] mb-2">
                  額外贊助攝影與翻譯基金（選填）
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {[0, 100, 300, 500].map((tip) => (
                    <button
                      key={tip}
                      type="button"
                      onClick={() => setExtraSupport(tip)}
                      className={`py-2 text-xs font-mono tabular-nums border transition-colors cursor-pointer ${
                        extraSupport === tip
                          ? 'bg-[#164E38] text-[#F4F4F0] border-[#164E38]'
                          : 'bg-[#F4F4F0] text-[#2C302E] border-[#D6D6CE] hover:border-[#111312]'
                      }`}
                    >
                      {tip === 0 ? '無' : `+${tip}`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Subscriber Info */}
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="sub-name"
                    className="block text-xs text-[#4A4F4C] mb-1.5"
                  >
                    姓名或署名
                  </label>
                  <input
                    id="sub-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="例如：陳語安"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F5] border border-[#D6D6CE] focus:border-[#164E38] focus:bg-white focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="sub-email"
                    className="block text-xs text-[#4A4F4C] mb-1.5"
                  >
                    電子信箱（寄送數位刊物與收據）
                  </label>
                  <input
                    id="sub-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="reader@example.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F5] border border-[#D6D6CE] focus:border-[#164E38] focus:bg-white focus:outline-none transition-colors"
                  />
                </div>

                {needsShipping && (
                  <div>
                    <label
                      htmlFor="sub-address"
                      className="block text-xs text-[#4A4F4C] mb-1.5"
                    >
                      實體季刊寄送地址
                    </label>
                    <input
                      id="sub-address"
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="郵遞區號、縣市與詳細地址"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F5] border border-[#D6D6CE] focus:border-[#164E38] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>
                )}
              </div>

              {/* Payment Method Selector */}
              <div>
                <p className="text-xs text-[#4A4F4C] mb-2">付款方式</p>
                <div className="grid grid-cols-2 gap-2">
                  {PAYMENT_METHODS.map((pm) => {
                    const active = pm.id === paymentMethod;
                    return (
                      <button
                        key={pm.id}
                        type="button"
                        onClick={() => setPaymentMethod(pm.id)}
                        className={`p-3 text-left border transition-colors cursor-pointer ${
                          active
                            ? 'border-[#164E38] bg-[#E6EFEA]/55 text-[#111312]'
                            : 'border-[#D6D6CE] bg-[#F8F8F5] text-[#4A4F4C] hover:border-[#111312]'
                        }`}
                      >
                        <p className="text-xs font-medium whitespace-nowrap truncate">
                          {pm.label}
                        </p>
                        <p className="text-[10.5px] text-[#6B706C] mt-0.5 truncate">
                          {pm.hint}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Conditional Card Fields */}
              {paymentMethod === 'card' ? (
                <div className="space-y-3 pt-1">
                  <div>
                    <label
                      htmlFor="card-num"
                      className="block text-xs text-[#4A4F4C] mb-1.5"
                    >
                      信用卡卡號
                    </label>
                    <input
                      id="card-num"
                      type="text"
                      inputMode="numeric"
                      value={cardNumber}
                      onChange={(e) =>
                        setCardNumber(formatCardNumber(e.target.value))
                      }
                      placeholder="4242 4242 4242 4242"
                      className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-[#F8F8F5] border border-[#D6D6CE] focus:border-[#164E38] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="card-exp"
                        className="block text-xs text-[#4A4F4C] mb-1.5"
                      >
                        有效期限
                      </label>
                      <input
                        id="card-exp"
                        type="text"
                        inputMode="numeric"
                        value={expiry}
                        onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                        placeholder="MM/YY"
                        className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-[#F8F8F5] border border-[#D6D6CE] focus:border-[#164E38] focus:bg-white focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="card-cvc"
                        className="block text-xs text-[#4A4F4C] mb-1.5"
                      >
                        安全碼（CVC）
                      </label>
                      <input
                        id="card-cvc"
                        type="text"
                        inputMode="numeric"
                        maxLength={4}
                        value={cvc}
                        onChange={(e) =>
                          setCvc(e.target.value.replace(/\D/g, '').slice(0, 4))
                        }
                        placeholder="123"
                        className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-[#F8F8F5] border border-[#D6D6CE] focus:border-[#164E38] focus:bg-white focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-[#F4F4F0] border border-[#E0E0D8] text-xs text-[#4A4F4C] leading-relaxed">
                  {paymentMethod === 'linepay' &&
                    '點擊下方確認後，系統將模擬完成 LINE Pay 行動授權並立即核發數位會員收藏證。'}
                  {paymentMethod === 'applepay' &&
                    '點擊下方確認後，系統將透過生物辨識授權流程核發您的訂閱資格。'}
                  {paymentMethod === 'transfer' &&
                    '點擊下方確認後，將產生專屬玉山／國泰虛擬轉帳帳號並寄送至您的信箱。'}
                </div>
              )}

              {/* Validation Message (Explicit text + state) */}
              {errorMsg && (
                <div
                  role="alert"
                  className="p-3 bg-[#FDF2F2] border border-[#E5B4B4] text-xs text-[#8A1F1F]"
                >
                  錯誤：{errorMsg}
                </div>
              )}

              {/* Order Total */}
              <div className="pt-4 border-t border-[#E5E5DE] space-y-1.5 text-xs">
                <div className="flex justify-between text-[#5A605C]">
                  <span>方案金額</span>
                  <span className="font-mono tabular-nums">
                    NT$ {basePrice.toLocaleString()}
                  </span>
                </div>
                {extraSupport > 0 && (
                  <div className="flex justify-between text-[#5A605C]">
                    <span>額外攝影與翻譯基金</span>
                    <span className="font-mono tabular-nums">
                      NT$ {extraSupport.toLocaleString()}
                    </span>
                  </div>
                )}
                {needsShipping && (
                  <div className="flex justify-between text-[#164E38]">
                    <span>實體季刊郵資（台灣／港澳）</span>
                    <span>免運</span>
                  </div>
                )}
                <div className="flex justify-between items-baseline pt-2 text-sm text-[#111312] font-medium">
                  <span>應付總額</span>
                  <span className="font-mono text-2xl tabular-nums">
                    NT$ {totalAmount.toLocaleString()}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-3.5 px-6 bg-[#164E38] hover:bg-[#103B2A] disabled:opacity-60 text-[#F4F4F0] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Lock className="w-4 h-4" />
                <span>
                  {isProcessing
                    ? '正在處理訂閱...'
                    : `確認付款 · NT$ ${totalAmount.toLocaleString()}`}
                </span>
              </button>

              <div className="flex items-start gap-2 text-[11px] text-[#6B706C] leading-relaxed">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#164E38]" />
                <span>
                  此為互動式訂閱結帳預覽，提交後將即時產生模擬會員收據，不會進行真實刷卡扣款。
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
