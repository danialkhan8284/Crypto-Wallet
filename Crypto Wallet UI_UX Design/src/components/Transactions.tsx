import { ArrowUpRight, ArrowDownLeft, Search, Filter, Download } from 'lucide-react';
import { useState } from 'react';

const transactions = [
  {
    id: 1,
    type: 'receive',
    crypto: 'BTC',
    amount: 0.0234,
    usdValue: 1234.56,
    from: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
    to: '0x8ba1f109551bD432803012645Ac136ddd64DBA72',
    date: 'Dec 11, 2025 14:32',
    status: 'completed',
    txHash: '0xab12cd34ef56gh78ij90kl12mn34op56qr78st90uv12wx34yz56',
  },
  {
    id: 2,
    type: 'send',
    crypto: 'ETH',
    amount: 1.5,
    usdValue: 3511.68,
    from: '0x8ba1f109551bD432803012645Ac136ddd64DBA72',
    to: '0x95aD61b0a150d79219dCF64E1E6Cc01f0B64C4cE',
    date: 'Dec 11, 2025 09:15',
    status: 'completed',
    txHash: '0xbc23de45fg67hi89jk01lm23no45pq67rs89tu01vw23xy45za67',
  },
  {
    id: 3,
    type: 'receive',
    crypto: 'SOL',
    amount: 12.5,
    usdValue: 1230.63,
    from: '0x5A0b54D5dc17e0AadC383d2db43B0a0D3E029c4c',
    to: '0x8ba1f109551bD432803012645Ac136ddd64DBA72',
    date: 'Dec 10, 2025 18:47',
    status: 'completed',
    txHash: '0xcd34ef56gh78ij90kl12mn34op56qr78st90uv12wx34yz56ab12',
  },
  {
    id: 4,
    type: 'send',
    crypto: 'USDT',
    amount: 500,
    usdValue: 500,
    from: '0x8ba1f109551bD432803012645Ac136ddd64DBA72',
    to: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
    date: 'Dec 10, 2025 12:23',
    status: 'completed',
    txHash: '0xde45fg67hi89jk01lm23no45pq67rs89tu01vw23xy45za67bc23',
  },
  {
    id: 5,
    type: 'receive',
    crypto: 'BTC',
    amount: 0.5,
    usdValue: 26170.13,
    from: '0x95aD61b0a150d79219dCF64E1E6Cc01f0B64C4cE',
    to: '0x8ba1f109551bD432803012645Ac136ddd64DBA72',
    date: 'Dec 9, 2025 21:08',
    status: 'completed',
    txHash: '0xef56gh78ij90kl12mn34op56qr78st90uv12wx34yz56ab12cd34',
  },
  {
    id: 6,
    type: 'send',
    crypto: 'ETH',
    amount: 2.3,
    usdValue: 5384.58,
    from: '0x8ba1f109551bD432803012645Ac136ddd64DBA72',
    to: '0x5A0b54D5dc17e0AadC383d2db43B0a0D3E029c4c',
    date: 'Dec 9, 2025 15:42',
    status: 'completed',
    txHash: '0xfg67hi89jk01lm23no45pq67rs89tu01vw23xy45za67bc23de45',
  },
  {
    id: 7,
    type: 'receive',
    crypto: 'SOL',
    amount: 25,
    usdValue: 2461.25,
    from: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
    to: '0x8ba1f109551bD432803012645Ac136ddd64DBA72',
    date: 'Dec 8, 2025 10:15',
    status: 'completed',
    txHash: '0xgh78ij90kl12mn34op56qr78st90uv12wx34yz56ab12cd34ef56',
  },
  {
    id: 8,
    type: 'send',
    crypto: 'USDT',
    amount: 1200,
    usdValue: 1200,
    from: '0x8ba1f109551bD432803012645Ac136ddd64DBA72',
    to: '0x95aD61b0a150d79219dCF64E1E6Cc01f0B64C4cE',
    date: 'Dec 7, 2025 16:29',
    status: 'completed',
    txHash: '0xhi89jk01lm23no45pq67rs89tu01vw23xy45za67bc23de45fg67',
  },
];

export function Transactions() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'send' | 'receive'>('all');

  const filteredTransactions = transactions.filter(tx => {
    const matchesSearch = tx.crypto.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.txHash.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterType === 'all' || tx.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const truncateAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl text-white mb-2">Transactions</h1>
          <p className="text-slate-400">View and manage your transaction history</p>
        </div>
        <button className="px-6 py-3 bg-slate-900/50 border border-white/10 hover:bg-white/5 text-white rounded-lg flex items-center gap-2 transition-colors">
          <Download className="w-5 h-5" />
          Export
        </button>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-lg pl-12 pr-4 py-3 text-white placeholder:text-slate-400 focus:outline-none focus:border-purple-500 transition-colors"
          />
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={() => setFilterType('all')}
            className={`px-4 py-3 rounded-lg transition-colors ${
              filterType === 'all'
                ? 'bg-purple-500 text-white'
                : 'bg-slate-900/50 border border-white/10 text-slate-400 hover:text-white'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilterType('send')}
            className={`px-4 py-3 rounded-lg transition-colors flex items-center gap-2 ${
              filterType === 'send'
                ? 'bg-purple-500 text-white'
                : 'bg-slate-900/50 border border-white/10 text-slate-400 hover:text-white'
            }`}
          >
            <ArrowUpRight className="w-4 h-4" />
            Sent
          </button>
          <button
            onClick={() => setFilterType('receive')}
            className={`px-4 py-3 rounded-lg transition-colors flex items-center gap-2 ${
              filterType === 'receive'
                ? 'bg-purple-500 text-white'
                : 'bg-slate-900/50 border border-white/10 text-slate-400 hover:text-white'
            }`}
          >
            <ArrowDownLeft className="w-4 h-4" />
            Received
          </button>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left p-6 text-slate-400">Type</th>
                <th className="text-left p-6 text-slate-400">Asset</th>
                <th className="text-left p-6 text-slate-400">Amount</th>
                <th className="text-left p-6 text-slate-400">From</th>
                <th className="text-left p-6 text-slate-400">To</th>
                <th className="text-left p-6 text-slate-400">Date</th>
                <th className="text-left p-6 text-slate-400">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((tx) => (
                <tr
                  key={tx.id}
                  className="border-b border-white/10 last:border-b-0 hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <td className="p-6">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        tx.type === 'receive'
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-purple-500/20 text-purple-400'
                      }`}
                    >
                      {tx.type === 'receive' ? (
                        <ArrowDownLeft className="w-5 h-5" />
                      ) : (
                        <ArrowUpRight className="w-5 h-5" />
                      )}
                    </div>
                  </td>
                  <td className="p-6">
                    <div className="text-white">{tx.crypto}</div>
                  </td>
                  <td className="p-6">
                    <div className={`text-white mb-1 ${tx.type === 'receive' ? 'text-green-400' : ''}`}>
                      {tx.type === 'receive' ? '+' : '-'}{tx.amount} {tx.crypto}
                    </div>
                    <div className="text-slate-400">
                      ${tx.usdValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </div>
                  </td>
                  <td className="p-6">
                    <code className="text-slate-400 text-sm">{truncateAddress(tx.from)}</code>
                  </td>
                  <td className="p-6">
                    <code className="text-slate-400 text-sm">{truncateAddress(tx.to)}</code>
                  </td>
                  <td className="p-6">
                    <div className="text-white">{tx.date}</div>
                  </td>
                  <td className="p-6">
                    <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full">
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {filteredTransactions.length === 0 && (
        <div className="text-center py-12">
          <p className="text-slate-400">No transactions found</p>
        </div>
      )}
    </div>
  );
}
