import { Copy, Download, ChevronDown, Check } from 'lucide-react';
import { useState } from 'react';

const cryptoOptions = [
  { id: 'btc', name: 'Bitcoin', symbol: 'BTC', network: 'Bitcoin Network' },
  { id: 'eth', name: 'Ethereum', symbol: 'ETH', network: 'Ethereum (ERC-20)' },
  { id: 'usdt', name: 'Tether', symbol: 'USDT', network: 'Ethereum (ERC-20)' },
  { id: 'sol', name: 'Solana', symbol: 'SOL', network: 'Solana Network' },
];

export function Receive() {
  const [selectedCrypto, setSelectedCrypto] = useState(cryptoOptions[0]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [copied, setCopied] = useState(false);

  // Mock wallet address
  const walletAddress = '0x8ba1f109551bD432803012645Ac136ddd64DBA72';

  const handleCopy = () => {
    navigator.clipboard.writeText(walletAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
            <Download className="w-8 h-8 text-green-400" />
          </div>
          <h1 className="text-3xl text-white mb-2">Receive Crypto</h1>
          <p className="text-slate-400">Share your wallet address to receive cryptocurrency</p>
        </div>

        {/* Receive Form */}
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
                    <div className="text-slate-400">{selectedCrypto.network}</div>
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
                        <div className="text-slate-400">{crypto.network}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* QR Code */}
          <div className="flex justify-center py-8">
            <div className="bg-white p-6 rounded-2xl">
              <div className="w-64 h-64 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg flex items-center justify-center">
                {/* Simplified QR code representation */}
                <div className="grid grid-cols-8 gap-1">
                  {Array.from({ length: 64 }).map((_, i) => (
                    <div
                      key={i}
                      className={`w-3 h-3 ${Math.random() > 0.5 ? 'bg-slate-900' : 'bg-white'}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Wallet Address */}
          <div>
            <label className="block text-slate-400 mb-2">Your {selectedCrypto.symbol} Address</label>
            <div className="bg-slate-800/50 border border-white/10 rounded-lg p-4">
              <code className="text-white break-all">{walletAddress}</code>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={handleCopy}
              className="py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-lg flex items-center justify-center gap-2 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-5 h-5" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-5 h-5" />
                  Copy Address
                </>
              )}
            </button>
            <button className="py-3 bg-slate-800/50 border border-white/10 hover:bg-white/5 text-white rounded-lg flex items-center justify-center gap-2 transition-colors">
              <Download className="w-5 h-5" />
              Download QR
            </button>
          </div>

          {/* Warning */}
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 space-y-2">
            <p className="text-blue-400">Important:</p>
            <ul className="text-slate-400 text-sm space-y-1 list-disc list-inside">
              <li>Only send {selectedCrypto.symbol} to this address</li>
              <li>Sending other cryptocurrencies may result in permanent loss</li>
              <li>Ensure you're using the correct network: {selectedCrypto.network}</li>
            </ul>
          </div>

          {/* Network Info */}
          <div className="bg-slate-800/30 rounded-lg p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Network</span>
              <span className="text-white">{selectedCrypto.network}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Min. Deposit</span>
              <span className="text-white">0.0001 {selectedCrypto.symbol}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Confirmations Required</span>
              <span className="text-white">{selectedCrypto.id === 'btc' ? '3' : selectedCrypto.id === 'eth' ? '12' : '1'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
