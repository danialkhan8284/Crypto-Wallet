import { Plus, Search, TrendingUp, TrendingDown } from 'lucide-react';
import { useState } from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

const allCryptos = [
  {
    id: 'btc',
    name: 'Bitcoin',
    symbol: 'BTC',
    balance: 1.2456,
    value: 52340.25,
    usdValue: 65198.47,
    change: 5.23,
    chartData: [40, 45, 43, 50, 48, 55, 52],
    inWallet: true,
  },
  {
    id: 'eth',
    name: 'Ethereum',
    symbol: 'ETH',
    balance: 8.9234,
    value: 2341.12,
    usdValue: 20890.34,
    change: 3.45,
    chartData: [30, 35, 32, 38, 40, 42, 45],
    inWallet: true,
  },
  {
    id: 'usdt',
    name: 'Tether',
    symbol: 'USDT',
    balance: 15420.00,
    value: 1.00,
    usdValue: 15420.00,
    change: 0.01,
    chartData: [1, 1, 1, 1, 1, 1, 1],
    inWallet: true,
  },
  {
    id: 'sol',
    name: 'Solana',
    symbol: 'SOL',
    balance: 45.2341,
    value: 98.45,
    usdValue: 4453.28,
    change: -2.15,
    chartData: [50, 52, 48, 45, 43, 46, 44],
    inWallet: true,
  },
  {
    id: 'bnb',
    name: 'Binance Coin',
    symbol: 'BNB',
    balance: 0,
    value: 312.45,
    usdValue: 0,
    change: 1.87,
    chartData: [28, 30, 29, 32, 33, 31, 34],
    inWallet: false,
  },
  {
    id: 'ada',
    name: 'Cardano',
    symbol: 'ADA',
    balance: 0,
    value: 0.58,
    usdValue: 0,
    change: -1.23,
    chartData: [0.5, 0.52, 0.48, 0.55, 0.53, 0.56, 0.58],
    inWallet: false,
  },
  {
    id: 'xrp',
    name: 'Ripple',
    symbol: 'XRP',
    balance: 0,
    value: 0.62,
    usdValue: 0,
    change: 4.56,
    chartData: [0.55, 0.58, 0.57, 0.60, 0.59, 0.61, 0.62],
    inWallet: false,
  },
  {
    id: 'doge',
    name: 'Dogecoin',
    symbol: 'DOGE',
    balance: 0,
    value: 0.085,
    usdValue: 0,
    change: 2.34,
    chartData: [0.07, 0.075, 0.073, 0.08, 0.082, 0.084, 0.085],
    inWallet: false,
  },
];

export function Wallet() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const filteredCryptos = allCryptos.filter(crypto => {
    const matchesSearch = crypto.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      crypto.symbol.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = showAll || crypto.inWallet;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl text-white mb-2">Wallet</h1>
          <p className="text-slate-400">Manage your crypto assets</p>
        </div>
        <button className="px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-lg flex items-center gap-2 transition-colors">
          <Plus className="w-5 h-5" />
          Add Asset
        </button>
      </div>

      {/* Search and Filter */}
      <div className="flex items-center gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search cryptocurrencies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-lg pl-12 pr-4 py-3 text-white placeholder:text-slate-400 focus:outline-none focus:border-purple-500 transition-colors"
          />
        </div>
        <button
          onClick={() => setShowAll(!showAll)}
          className={`px-6 py-3 rounded-lg transition-colors ${
            showAll
              ? 'bg-purple-500 text-white'
              : 'bg-slate-900/50 border border-white/10 text-slate-400 hover:text-white'
          }`}
        >
          {showAll ? 'Show My Assets' : 'Show All'}
        </button>
      </div>

      {/* Crypto List */}
      <div className="grid grid-cols-1 gap-4">
        {filteredCryptos.map((crypto) => (
          <div
            key={crypto.id}
            className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-xl p-6 hover:border-purple-500/50 transition-all cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 flex-1">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <span className="text-xl text-white">{crypto.symbol.charAt(0)}</span>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-xl text-white">{crypto.name}</span>
                    <span className="text-slate-400">{crypto.symbol}</span>
                    {!crypto.inWallet && (
                      <span className="px-2 py-1 bg-slate-700 text-slate-300 rounded text-sm">
                        Not in wallet
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-slate-400">
                      ${crypto.value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                    <div
                      className={`flex items-center gap-1 ${
                        crypto.change >= 0 ? 'text-green-400' : 'text-red-400'
                      }`}
                    >
                      {crypto.change >= 0 ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                      <span>{Math.abs(crypto.change)}%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-8">
                <div className="h-16 w-40">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={crypto.chartData.map((val) => ({ value: val }))}>
                      <Line
                        type="monotone"
                        dataKey="value"
                        stroke={crypto.change >= 0 ? '#4ade80' : '#f87171'}
                        strokeWidth={2}
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {crypto.inWallet && (
                  <div className="text-right min-w-[150px]">
                    <div className="text-slate-400 mb-1">Balance</div>
                    <div className="text-xl text-white mb-1">
                      {crypto.balance.toFixed(4)} {crypto.symbol}
                    </div>
                    <div className="text-slate-400">
                      ${crypto.usdValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </div>
                  </div>
                )}

                {!crypto.inWallet && (
                  <button className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors">
                    Add to Wallet
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredCryptos.length === 0 && (
        <div className="text-center py-12">
          <p className="text-slate-400">No cryptocurrencies found</p>
        </div>
      )}
    </div>
  );
}
