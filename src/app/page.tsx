"use client";

import { useState, useEffect } from "react";

export default function Home() {
  // Kullanıcıdan alınan XP
  const [userXP, setUserXP] = useState<string>("");
  
  // Varsayılan seçimler
  const [selectedFDV, setSelectedFDV] = useState<number>(500000000);
  const [selectedAllocation, setSelectedAllocation] = useState<number>(10);

  // Sabit
  const TOTAL_SEASON_1_XP = 420000000;

  // Sonuç
  const [estimatedValue, setEstimatedValue] = useState<number>(0);

  useEffect(() => {
    // Virgül temizleme ve sayıya çevirme
    const xpNumber = parseFloat(userXP.replace(/,/g, ''));

    if (!isNaN(xpNumber) && xpNumber > 0) {
      const userShare = xpNumber / TOTAL_SEASON_1_XP;
      const totalAirdropValue = selectedFDV * (selectedAllocation / 100);
      setEstimatedValue(userShare * totalAirdropValue);
    } else {
      setEstimatedValue(0);
    }
  }, [userXP, selectedFDV, selectedAllocation]);

  // Formatlayıcılar
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  const formatCompact = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      notation: "compact",
      compactDisplay: "short",
    }).format(value);
  };

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-4 font-mono">
      {/* Arka plan efekti (İlk versiyondaki) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-green-900/20 via-black to-black -z-10"></div>

      <div className="w-full max-w-2xl border border-green-800/50 rounded-2xl p-8 bg-zinc-900/50 shadow-2xl backdrop-blur-sm">
        
        {/* Başlık */}
        <h1 className="text-2xl md:text-3xl font-bold text-center mb-2 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">
          ETHOS SEASON -I-
        </h1>
        <h2 className="text-lg md:text-xl text-center mb-8 text-zinc-400">
          ESTIMATED AIRDROP DISTRIBUTION
        </h2>

        {/* XP Giriş Alanı */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-zinc-400 mb-2">
            Your Total XP (Season 1)
          </label>
          <input
            type="number"
            value={userXP}
            onChange={(e) => setUserXP(e.target.value)}
            placeholder="Enter XP amount..."
            className="w-full bg-black/50 border border-zinc-700 rounded-lg p-4 text-2xl text-white focus:outline-none focus:border-green-500 transition-colors placeholder:text-zinc-700"
          />
          <p className="text-xs text-zinc-500 mt-2 text-right">
            Total Pool XP: {formatCompact(TOTAL_SEASON_1_XP)}
          </p>
        </div>

        {/* Seçimler Bölümü */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          
          {/* FDV Seçimi */}
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-3">
              Target FDV (Valuation)
            </label>
            <div className="flex flex-col gap-2">
              {[500000000, 250000000, 100000000].map((val) => (
                <button
                  key={val}
                  onClick={() => setSelectedFDV(val)}
                  className={`p-3 rounded-lg border text-left transition-all ${
                    selectedFDV === val
                      ? "bg-green-900/30 border-green-500 text-green-400"
                      : "bg-zinc-800/30 border-zinc-700 text-zinc-400 hover:border-zinc-500"
                  }`}
                >
                  ${formatCompact(val)} FDV
                </button>
              ))}
            </div>
          </div>

          {/* Airdrop % Seçimi */}
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-3">
              Airdrop Allocation
            </label>
            <div className="flex flex-col gap-2">
              {[10, 5, 2.5].map((rate) => (
                <button
                  key={rate}
                  onClick={() => setSelectedAllocation(rate)}
                  className={`p-3 rounded-lg border text-left transition-all ${
                    selectedAllocation === rate
                      ? "bg-green-900/30 border-green-500 text-green-400"
                      : "bg-zinc-800/30 border-zinc-700 text-zinc-400 hover:border-zinc-500"
                  }`}
                >
                  %{rate} Allocation
                </button>
              ))}
            </div>
          </div>
        </div>

        <hr className="border-zinc-800 mb-8" />

        {/* Sonuç Göstergesi */}
        <div className="text-center">
          <p className="text-sm text-zinc-500 mb-1">Estimated Airdrop Value</p>
          <div className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            {formatCurrency(estimatedValue)}
          </div>
          <p className="text-xs text-green-500/70 mt-2">
            Based on {selectedAllocation}% of ${formatCompact(selectedFDV)} FDV
          </p>
        </div>

      </div>
      
      <footer className="mt-8 text-zinc-600 text-xs">
        Not financial advice. Estimates based on 420M Total XP.
      </footer>
    </main>
  );
}