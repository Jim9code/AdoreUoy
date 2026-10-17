"use client";

import { useState } from "react";

interface CoinPack {
  id: string;
  name: string;
  coins: number;
  bonus?: number;
  price: string;
  tag?: string;
  description: string;
  popular?: boolean;
}

const COIN_PACKS: CoinPack[] = [
  {
    id: "spark",
    name: "Spark Bouquet",
    coins: 50,
    price: "$4.99",
    description: "Perfect for sending 2–3 bespoke luxury moments or high-end botanicals.",
  },
  {
    id: "devotion",
    name: "Devotion Bundle",
    coins: 150,
    bonus: 30,
    price: "$9.99",
    tag: "Most Popular",
    description: "Send full luxury bouquets, French crystal vases, and voice capsules.",
    popular: true,
  },
  {
    id: "eternal",
    name: "Eternal Keepsake",
    coins: 400,
    bonus: 100,
    price: "$19.99",
    tag: "Best Value",
    description: "For deep romantics who love surprising their partner all year round.",
  },
];

interface CoinStoreModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentBalance: number;
  onPurchaseSuccess: (addedCoins: number) => void;
}

export default function CoinStoreModal({
  isOpen,
  onClose,
  currentBalance,
  onPurchaseSuccess,
}: CoinStoreModalProps) {
  const [selectedPack, setSelectedPack] = useState<string>("devotion");
  const [isProcessing, setIsProcessing] = useState(false);
  const [purchaseComplete, setPurchaseComplete] = useState<number | null>(null);

  if (!isOpen) return null;

  const handleCheckout = () => {
    const pack = COIN_PACKS.find((p) => p.id === selectedPack);
    if (!pack) return;

    setIsProcessing(true);
    setTimeout(() => {
      const totalCoins = pack.coins + (pack.bonus || 0);
      setIsProcessing(false);
      setPurchaseComplete(totalCoins);
      onPurchaseSuccess(totalCoins);

      setTimeout(() => {
        setPurchaseComplete(null);
        onClose();
      }, 1800);
    }, 1200);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-[#1d0c11] border border-[#6b2532] rounded-2xl shadow-2xl overflow-hidden p-6 sm:p-8 text-[#fff4ee]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Ambient glow */}
        <div className="absolute -top-24 -right-24 w-60 h-60 bg-[#94293a]/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-60 h-60 bg-[#d4af37]/15 rounded-full blur-3xl pointer-events-none" />

        {/* Modal Top Bar */}
        <div className="flex items-start justify-between mb-6 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3d141d] border border-[#6b2532] text-xs font-mono text-[#f3cfc6] mb-2">
              <span>🪙 Experience Coins</span>
              <span className="text-[#d4af37] font-semibold">Balance: {currentBalance}</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#fff5ee]">
              Refill Your Love Currency
            </h2>
            <p className="text-xs sm:text-sm text-[#d4b0aa] mt-1">
              No subscriptions. Buy coins once and send 3D luxury blooms whenever inspiration strikes.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-[#fff4ee] flex items-center justify-center text-sm transition-all"
            aria-label="Close coin modal"
          >
            ✕
          </button>
        </div>

        {/* Purchase Complete Banner */}
        {purchaseComplete && (
          <div className="my-6 p-4 rounded-xl bg-gradient-to-r from-[#2e7d32] to-[#1b5e20] border border-green-400 text-center animate-fade-in relative z-10 shadow-lg">
            <span className="text-3xl block mb-1">✨🪙✨</span>
            <strong className="text-lg text-white font-serif">
              +{purchaseComplete} Experience Coins Added!
            </strong>
            <p className="text-xs text-green-100 mt-1">
              Your balance is now {currentBalance} coins. Thank you for making love tangible.
            </p>
          </div>
        )}

        {/* Coin Packs Selection */}
        {!purchaseComplete && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 my-6 relative z-10">
              {COIN_PACKS.map((pack) => {
                const isSelected = selectedPack === pack.id;
                return (
                  <button
                    key={pack.id}
                    type="button"
                    onClick={() => setSelectedPack(pack.id)}
                    className={`relative flex flex-col items-center text-center p-4 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#38131b] border-[#d4af37] ring-2 ring-[#d4af37]/40 shadow-xl scale-[1.02]"
                        : "bg-[#250d14]/70 border-[#4d1922] hover:border-[#7c2837] hover:bg-[#2c1018]"
                    }`}
                  >
                    {pack.tag && (
                      <span className="absolute -top-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider uppercase font-semibold bg-[#8b2633] text-white border border-[#d4af37]/50 shadow-sm">
                        {pack.tag}
                      </span>
                    )}

                    <span className="text-2xl mt-1 mb-2">🪙</span>
                    <h3 className="font-serif text-base text-[#fff5ee]">{pack.name}</h3>
                    <div className="flex items-baseline gap-1 my-1">
                      <span className="font-mono text-xl font-bold text-[#ffd285]">
                        {pack.coins}
                      </span>
                      {pack.bonus ? (
                        <span className="text-[11px] font-mono text-[#a3e635] font-semibold">
                          +{pack.bonus} free
                        </span>
                      ) : null}
                    </div>
                    <span className="text-lg font-bold text-white mt-1">{pack.price}</span>
                    <p className="text-[10px] text-[#cca19a] leading-tight mt-2">{pack.description}</p>
                  </button>
                );
              })}
            </div>

            {/* Coin Spend Breakdown Info */}
            <div className="p-3.5 rounded-xl bg-[#280e15]/80 border border-[#521c25] mb-6 relative z-10 text-[11px] text-[#d4b0aa]">
              <strong className="text-[#ffd285] block mb-1 font-mono text-xs">
                💡 What can you unlock with coins?
              </strong>
              <div className="grid grid-cols-2 gap-y-1 gap-x-4">
                <div className="flex items-center justify-between">
                  <span>🌹 Black Baccara Velvet Rose:</span>
                  <span className="font-mono text-white font-semibold">15 coins</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>🌸 Blushing Peony Bouquet:</span>
                  <span className="font-mono text-white font-semibold">15 coins</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>🎙️ Custom Voice Note:</span>
                  <span className="font-mono text-white font-semibold">10 coins</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>🏺 French Crystal Vase:</span>
                  <span className="font-mono text-white font-semibold">10 coins</span>
                </div>
                <div className="flex items-center justify-between col-span-2 text-[#a3e635]">
                  <span>💐 Keep Forever in Living Garden:</span>
                  <span className="font-mono font-bold">FREE for recipient</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3 relative z-10">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-full text-xs text-[#d4b0aa] hover:text-white transition-colors"
              >
                Maybe later
              </button>
              <button
                type="button"
                onClick={handleCheckout}
                disabled={isProcessing}
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#d4af37] via-[#f3cf8e] to-[#c29629] text-[#240b10] font-semibold text-xs tracking-wide shadow-lg hover:brightness-110 active:scale-95 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isProcessing ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-[#240b10] border-t-transparent rounded-full animate-spin" />
                    <span>Processing Securely...</span>
                  </>
                ) : (
                  <>
                    <span>Unlock Coins Now</span>
                    <span>→</span>
                  </>
                )}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
