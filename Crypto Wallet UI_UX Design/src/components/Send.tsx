import { ArrowUpRight, QrCode, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const cryptoOptions = [
  { id: 'btc', name: 'Bitcoin', symbol: 'BTC', balance: 1.2456, usdValue: 65198.47 },
  { id: 'eth', name: 'Ethereum', symbol: 'ETH', balance: 8.9234, usdValue: 20890.34 },
  { id: 'usdt', name: 'Tether', symbol: 'USDT', balance: 15420.00, usdValue: 15420.00 },
  { id: 'sol', name: 'Solana', symbol: 'SOL', balance: 45.2341, usdValue: 4453.28 },
];

export function Send() {
  const [selectedCrypto, setSelectedCrypto] = useState(cryptoOptions[0]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [recipientAddress, setRecipientAddress] = useState('');
  const [amount, setAmount] = useState('');
  const [memo, setMemo] = useState('');

  const handleMaxAmount = () => {
    setAmount(selectedCrypto.balance.toString());
  };

  const usdAmount = amount ? (parseFloat(amount) * (selectedCrypto.usdValue / selectedCrypto.balance)).toFixed(2) : '0.00';
  const networkFee = 0.0001;
  const networkFeeUsd = (networkFee * (selectedCrypto.usdValue / selectedCrypto.balance)).toFixed(2);

  return (
    <div className="p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-4">
            <ArrowUpRight className="w-8 h-8 text-purple-400" />
          </div>
          <h1 className="text-3xl text-white mb-2">Send Crypto</h1>
          <p className="text-slate-400">Transfer cryptocurrency to another wallet</p>
        </div>

        {/* Send Form */}
        <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-xl p-6 space-y-6">
          {/* Select Cryptocurrency */}
          <div>
            <label className="block text-slate-400 mb-2">Select Cryptocurrency</label>
            <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="w-full bg-slate-800/50 border border-white/10 rounded-lg p-4 flex items-center justify-between hover:border-purple-500/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <span className="text-white">{selectedCrypto.symbol.charAt(0)}</span>
                  </div>
                  <div className="text-left">
                    <div className="text-white">{selectedCrypto.name}</div>
                    <div className="text-slate-400">
                      Balance: {selectedCrypto.balance.toFixed(4)} {selectedCrypto.symbol}
                    </div>
                  </div>
                </div>
                <ChevronDown className="w-5 h-5 text-slate-400" />
              </button>

              {showDropdown && (
                <div className="absolute z-10 w-full mt-2 bg-slate-800 border border-white/10 rounded-lg overflow-hidden">
                  {cryptoOptions.map((crypto) => (
                    <button
                      key={crypto.id}
                      onClick={() => {
                        setSelectedCrypto(crypto);
                        setShowDropdown(false);
                      }}
                      className="w-full p-4 flex items-center gap-3 hover:bg-white/5 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                        <span className="text-white">{crypto.symbol.charAt(0)}</span>
                      </div>
                      <div className="text-left flex-1">
                        <div className="text-white">{crypto.name}</div>
                        <div className="text-slate-400">
                          {crypto.balance.toFixed(4)} {crypto.symbol}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Recipient Address */}
          <div>
            <label className="block text-slate-400 mb-2">Recipient Address</label>
            <div className="relative">
              <input
                type="text"
                value={recipientAddress}
                onChange={(e) => setRecipientAddress(e.target.value)}
                placeholder="Enter wallet address"
                className="w-full bg-slate-800/50 border border-white/10 rounded-lg px-4 py-3 pr-12 text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-500 transition-colors"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 p-2 hover:bg-white/10 rounded transition-colors">
                <QrCode className="w-5 h-5 text-slate-400" />
              </button>
            </div>
          </div>

          {/* Amount */}
          <div>
            <label className="block text-slate-400 mb-2">Amount</label>
            <div className="relative">
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full bg-slate-800/50 border border-white/10 rounded-lg px-4 py-3 pr-20 text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-500 transition-colors"
              />
              <button
                onClick={handleMaxAmount}
                className="absolute right-3 top-1/2 -translate-y-1/2 px-3 py-1 bg-purple-500 hover:bg-purple-600 text-white rounded transition-colors"
              >
                MAX
              </button>
            </div>
            {amount && (
              <div className="mt-2 text-slate-400">
                ≈ ${usdAmount}
              </div>
            )}
          </div>

          {/* Memo (Optional) */}
          <div>
            <label className="block text-slate-400 mb-2">Memo (Optional)</label>
            <input
              type="text"
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              placeholder="Add a note"
              className="w-full bg-slate-800/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-500 transition-colors"
            />
          </div>

          {/* Transaction Summary */}
          <div className="bg-slate-800/30 rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between text-slate-400">
              <span>Amount</span>
              <span className="text-white">
                {amount || '0.00'} {selectedCrypto.symbol}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-400">
              <span>Network Fee</span>
              <span className="text-white">
                {networkFee} {selectedCrypto.symbol} (${networkFeeUsd})
              </span>
            </div>
            <div className="border-t border-white/10 pt-3 flex items-center justify-between">
              <span className="text-white">Total</span>
              <div className="text-right">
                <div className="text-xl text-white">
                  {(parseFloat(amount || '0') + networkFee).toFixed(4)} {selectedCrypto.symbol}
                </div>
                <div className="text-slate-400">
                  ≈ ${(parseFloat(usdAmount) + parseFloat(networkFeeUsd)).toFixed(2)}
                </div>
              </div>
            </div>
          </div>

          {/* Send Button */}
          <button
            disabled={!recipientAddress || !amount || parseFloat(amount) <= 0}
            className="w-full py-4 bg-purple-500 hover:bg-purple-600 text-white rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ArrowUpRight className="w-5 h-5" />
            Send {selectedCrypto.symbol}
          </button>

          {/* Warning */}
          <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
            <p className="text-yellow-500 text-sm">
              Please double-check the recipient address. Cryptocurrency transactions cannot be reversed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
