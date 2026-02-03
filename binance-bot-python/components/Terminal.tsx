import React, { useState } from 'react';
import { OrderFormValues, OrderSide, OrderType } from '../types';
import { placeOrder } from '../services/binance';
import { ArrowUpCircle, ArrowDownCircle, Loader2 } from 'lucide-react';

interface TerminalProps {
  apiKey: string;
  apiSecret: string;
}

const Terminal: React.FC<TerminalProps> = ({ apiKey, apiSecret }) => {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<OrderFormValues>({
    symbol: 'BTCUSDT',
    side: OrderSide.BUY,
    type: OrderType.MARKET,
    quantity: '0.001',
    price: '50000',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await placeOrder(apiKey, apiSecret, form);
    } catch (err) {
      // Logged in service
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-800 rounded-lg border border-slate-700 p-6 shadow-xl">
      <h2 className="text-xl font-bold text-slate-100 mb-6 flex items-center gap-2">
        <span className="w-2 h-6 bg-blue-500 rounded-full"/>
        Trading Terminal
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Symbol */}
        <div>
          <label className="block text-xs uppercase font-semibold text-slate-400 mb-1">Symbol</label>
          <input
            type="text"
            value={form.symbol}
            onChange={(e) => setForm({ ...form, symbol: e.target.value.toUpperCase() })}
            className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-slate-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none font-mono"
            placeholder="e.g. BTCUSDT"
            required
          />
        </div>

        {/* Side Selector */}
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => setForm({ ...form, side: OrderSide.BUY })}
            className={`flex items-center justify-center gap-2 py-3 rounded font-bold transition-all ${
              form.side === OrderSide.BUY
                ? 'bg-green-600 text-white shadow-lg shadow-green-900/20'
                : 'bg-slate-900 text-slate-400 hover:bg-slate-800 border border-slate-700'
            }`}
          >
            <ArrowUpCircle size={18} /> BUY
          </button>
          <button
            type="button"
            onClick={() => setForm({ ...form, side: OrderSide.SELL })}
            className={`flex items-center justify-center gap-2 py-3 rounded font-bold transition-all ${
              form.side === OrderSide.SELL
                ? 'bg-red-600 text-white shadow-lg shadow-red-900/20'
                : 'bg-slate-900 text-slate-400 hover:bg-slate-800 border border-slate-700'
            }`}
          >
            <ArrowDownCircle size={18} /> SELL
          </button>
        </div>

        {/* Order Type */}
        <div className="flex bg-slate-900 p-1 rounded border border-slate-700">
          {[OrderType.MARKET, OrderType.LIMIT].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setForm({ ...form, type })}
              className={`flex-1 py-1.5 text-sm font-medium rounded transition-colors ${
                form.type === type ? 'bg-slate-700 text-slate-100' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Quantity & Price */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs uppercase font-semibold text-slate-400 mb-1">Quantity</label>
            <input
              type="number"
              step="0.001"
              value={form.quantity}
              onChange={(e) => setForm({ ...form, quantity: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-slate-100 focus:ring-2 focus:ring-blue-500 outline-none font-mono"
              required
            />
          </div>
          <div>
            <label className={`block text-xs uppercase font-semibold mb-1 ${
              form.type === OrderType.LIMIT ? 'text-slate-400' : 'text-slate-600'
            }`}>Price</label>
            <input
              type="number"
              step="0.1"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              disabled={form.type === OrderType.MARKET}
              className={`w-full bg-slate-900 border border-slate-700 rounded p-3 text-slate-100 outline-none font-mono transition-opacity ${
                form.type === OrderType.MARKET ? 'opacity-50 cursor-not-allowed' : 'focus:ring-2 focus:ring-blue-500'
              }`}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-4 rounded font-bold text-lg uppercase tracking-wide transition-all ${
            form.side === OrderSide.BUY 
              ? 'bg-green-600 hover:bg-green-500 text-white' 
              : 'bg-red-600 hover:bg-red-500 text-white'
          } ${loading ? 'opacity-80 cursor-wait' : ''}`}
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <Loader2 className="animate-spin" /> Processing...
            </span>
          ) : (
            `Place ${form.side} Order`
          )}
        </button>
      </form>
    </div>
  );
};

export default Terminal;