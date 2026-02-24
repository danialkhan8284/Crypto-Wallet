import { TrendingUp, TrendingDown, ArrowUpRight, ArrowDownLeft, Eye, EyeOff } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useState } from 'react';
import { Link } from 'react-router';

const portfolioData = [
  { date: 'Dec 5', value: 42500 },
  { date: 'Dec 6', value: 45200 },
  { date: 'Dec 7', value: 43800 },
  { date: 'Dec 8', value: 47100 },
  { date: 'Dec 9', value: 46300 },
  { date: 'Dec 10', value: 49800 },
  { date: 'Dec 11', value: 52340 },
];

const cryptoAssets = [
  {
    id: 'btc',
    name: 'Bitcoin',
    symbol: 'BTC',
    balance: 1.2456,
    value: 52340.25,
    usdValue: 65198.47,
    change: 5.23,
    chartData: [40, 45, 43, 50, 48, 55, 52],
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
  },
];

const recentTransactions = [
  {
    id: 1,
    type: 'receive',
    crypto: 'BTC',
    amount: 0.0234,
    usdValue: 1234.56,
    date: '2 hours ago',
    status: 'completed',
  },
  {
    id: 2,
    type: 'send',
    crypto: 'ETH',
    amount: 1.5,
    usdValue: 3511.68,
    date: '5 hours ago',
    status: 'completed',
  },
  {
    id: 3,
    type: 'receive',
    crypto: 'SOL',
    amount: 12.5,
    usdValue: 1230.63,
    date: '1 day ago',
    status: 'completed',
  },
];

export function Dashboard() {
  const [hideBalance, setHideBalance] = useState(false);
  const totalBalance = 105962.09;
  const portfolioChange = 8.34;

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl text-white mb-2">Dashboard</h1>
          <p className="text-slate-400">Welcome back! Here's your portfolio overview.</p>
        </div>
        <div className="flex gap-3">
          <Link
            to="/send"
            className="px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-lg flex items-center gap-2 transition-colors"
          >
            <ArrowUpRight className="w-5 h-5" />
            Send
          </Link>
          <Link
            to="/receive"
            className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg flex items-center gap-2 transition-colors"
          >
            <ArrowDownLeft className="w-5 h-5" />
            Receive
          </Link>
        </div>
      </div>

      {/* Portfolio Balance Card */}
      <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <span className="text-purple-100">Total Portfolio Value</span>
            <button
              onClick={() => setHideBalance(!hideBalance)}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              {hideBalance ? (
                <EyeOff className="w-5 h-5 text-white" />
              ) : (
                <Eye className="w-5 h-5 text-white" />
              )}
            </button>
          </div>
          <div className="mb-6">
            <div className="text-5xl text-white mb-2">
              {hideBalance ? '••••••' : `$${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
            </div>
            <div className="flex items-center gap-2">
              {portfolioChange >= 0 ? (
                <TrendingUp className="w-5 h-5 text-green-300" />
              ) : (
                <TrendingDown className="w-5 h-5 text-red-300" />
              )}
              <span className={`${portfolioChange >= 0 ? 'text-green-300' : 'text-red-300'}`}>
                {portfolioChange >= 0 ? '+' : ''}{portfolioChange}% this week
              </span>
            </div>
          </div>

          {/* Mini Chart */}
          <div className="h-24">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={portfolioData}>
                <defs>
                  <linearGradient id="portfolioGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="white" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="white" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="white"
                  strokeWidth={2}
                  fill="url(#portfolioGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Crypto Assets */}
      <div>
        <h2 className="text-2xl text-white mb-4">Your Assets</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {cryptoAssets.map((asset) => (
            <div
              key={asset.id}
              className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-xl p-6 hover:border-purple-500/50 transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <span className="text-white">{asset.symbol.charAt(0)}</span>
                  </div>
                  <div>
                    <div className="text-white">{asset.name}</div>
                    <div className="text-slate-400">{asset.symbol}</div>
                  </div>
                </div>
                <div
                  className={`flex items-center gap-1 px-2 py-1 rounded ${
                    asset.change >= 0 ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                  }`}
                >
                  {asset.change >= 0 ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  <span>{Math.abs(asset.change)}%</span>
                </div>
              </div>

              <div className="flex items-end justify-between">
                <div>
                  <div className="text-slate-400 mb-1">Balance</div>
                  <div className="text-2xl text-white mb-1">
                    {hideBalance ? '••••••' : asset.balance.toFixed(4)}
                  </div>
                  <div className="text-slate-400">
                    {hideBalance ? '••••••' : `$${asset.usdValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                  </div>
                </div>
                <div className="h-16 w-32">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={asset.chartData.map((val, idx) => ({ value: val }))}>
                      <Line
                        type="monotone"
                        dataKey="value"
                        stroke={asset.change >= 0 ? '#4ade80' : '#f87171'}
                        strokeWidth={2}
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Transactions */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl text-white">Recent Transactions</h2>
          <Link to="/transactions" className="text-purple-400 hover:text-purple-300 transition-colors">
            View all
          </Link>
        </div>
        <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden">
          {recentTransactions.map((tx) => (
            <div
              key={tx.id}
              className="flex items-center justify-between p-6 border-b border-white/10 last:border-b-0 hover:bg-white/5 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    tx.type === 'receive'
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-purple-500/20 text-purple-400'
                  }`}
                >
                  {tx.type === 'receive' ? (
                    <ArrowDownLeft className="w-6 h-6" />
                  ) : (
                    <ArrowUpRight className="w-6 h-6" />
                  )}
                </div>
                <div>
                  <div className="text-white mb-1">
                    {tx.type === 'receive' ? 'Received' : 'Sent'} {tx.crypto}
                  </div>
                  <div className="text-slate-400">{tx.date}</div>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-white mb-1 ${tx.type === 'receive' ? 'text-green-400' : ''}`}>
                  {tx.type === 'receive' ? '+' : '-'}{tx.amount} {tx.crypto}
                </div>
                <div className="text-slate-400">
                  ${tx.usdValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
