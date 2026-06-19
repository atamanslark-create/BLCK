import React, { useState } from 'react';
import { ShoppingBag, ShoppingCart, Tag, Check, CheckCircle2, ChevronRight, Sparkles, X, Heart } from 'lucide-react';
import { ShopItem } from '../types';
import { INITIAL_SHOP_ITEMS } from '../data';

interface ShopPageProps {
  shopItems: ShopItem[];
}

export default function ShopPage({ shopItems }: ShopPageProps) {
  const [selectedSize, setSelectedSize] = useState<Record<string, string>>({
    'shop-hud-1': 'M',
    'shop-hud-2': 'L',
    'shop-cap-1': 'One Size'
  });
  
  const [cart, setCart] = useState<{ item: ShopItem; size: string; count: number }[]>([]);
  const [showCartDrawer, setShowCartDrawer] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);
  const [checkoutName, setCheckoutName] = useState('');
  const [checkoutPhone, setCheckoutPhone] = useState('');
  const [checkoutAddress, setCheckoutAddress] = useState('');
  const [orderId, setOrderId] = useState('');

  const updateSize = (itemId: string, size: string) => {
    setSelectedSize(prev => ({ ...prev, [itemId]: size }));
  };

  const handleAddToCart = (item: ShopItem) => {
    const size = selectedSize[item.id] || 'M';
    
    // Check if duplicate
    const existing = cart.find(c => c.item.id === item.id && c.size === size);
    if (existing) {
      setCart(cart.map(c => (c.item.id === item.id && c.size === size) ? { ...c, count: c.count + 1 } : c));
    } else {
      setCart([...cart, { item, size, count: 1 }]);
    }
    
    // Auto trigger drawer view
    setShowCartDrawer(true);
  };

  const handleRemoveFromCart = (itemId: string, size: string) => {
    setCart(cart.filter(c => !(c.item.id === itemId && c.size === size)));
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0 || !checkoutName || !checkoutPhone || !checkoutAddress) return;

    setOrderId(`GB-${Math.floor(100000 + Math.random() * 900000)}`);
    setCheckoutComplete(true);
  };

  const resetCheckout = () => {
    setCart([]);
    setCheckoutName('');
    setCheckoutPhone('');
    setCheckoutAddress('');
    setCheckoutComplete(false);
    setShowCartDrawer(false);
  };

  const totalSum = cart.reduce((acc, current) => acc + (current.item.price * current.count), 0);

  return (
    <div className="py-12 bg-[#09090b] min-h-screen">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-left relative">
        
        {/* Title banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-purple-400" />
              <h2 className="text-lg sm:text-xl font-black text-white uppercase tracking-wider">Магазин Мерчу GameBro UA</h2>
            </div>
            <p className="text-xs text-slate-505 uppercase tracking-widest font-mono font-bold mt-1">Одяг та аксесуари преміум якості для українських геймерів</p>
          </div>

          {/* Quick Cart button */}
          <button
            onClick={() => setShowCartDrawer(true)}
            className="flex items-center gap-2.5 px-5 py-2.5 bg-[#121214] border border-slate-800 hover:border-purple-500/25 text-white text-xs font-black uppercase tracking-widest rounded-sm transition-all cursor-pointer shadow-md select-none sticky top-24 z-10 shrink-0"
          >
            <ShoppingCart className="w-4 h-4 text-purple-400" />
            <span>Кошик</span>
            {cart.length > 0 && (
              <span className="bg-purple-600 font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                {cart.reduce((a, c) => a + c.count, 0)}
              </span>
            )}
          </button>
        </div>

        {/* Product Catalog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {shopItems.map((item) => {
            const currentSelected = selectedSize[item.id] || 'M';
            return (
              <div 
                key={item.id}
                className="group bg-[#121214] border border-slate-800 hover:border-purple-500/20 rounded-sm overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-xl"
              >
                
                {/* Image panel */}
                <div className="relative h-56 sm:h-64 bg-black overflow-hidden relative shrink-0">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover opacity-80 group-hover:scale-103 group-hover:opacity-100 transition duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121214] to-transparent" />
                  
                  {/* Category overlay label */}
                  <span className="absolute top-4 left-4 text-[8px] font-black uppercase tracking-widest px-3 py-1 bg-purple-500/10 border border-purple-500/25 rounded-sm text-purple-400">
                    {item.category}
                  </span>

                  {/* Hot status indicator */}
                  <span className="absolute top-4 right-4 text-[8px] font-mono font-bold text-white bg-red-650 px-2 py-0.5 rounded-sm flex items-center gap-1 uppercase tracking-widest shadow-sm">
                    🚀 HOT SELL
                  </span>
                </div>

                {/* Info and size panels */}
                <div className="p-5 flex-grow flex flex-col justify-between text-left space-y-4">
                  <div className="space-y-1.5">
                    <h3 className="text-xs sm:text-xs font-black text-white uppercase tracking-wider leading-relaxed">
                      {item.name}
                    </h3>
                    <p className="text-[10px] text-slate-500 leading-normal line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  {/* Pricing and sizing row */}
                  <div className="space-y-3 pt-2">
                    
                    {/* Size Selector */}
                    {item.sizes.length > 1 && (
                      <div className="space-y-1">
                        <span className="text-[8px] font-mono font-bold uppercase tracking-widest text-slate-500 block">Розмір одягу:</span>
                        <div className="flex items-center gap-1.5">
                          {item.sizes.map((sz) => (
                            <button
                              key={sz}
                              type="button"
                              onClick={() => updateSize(item.id, sz)}
                              className={`w-7.5 h-7.5 rounded-sm border text-[9px] font-black font-semibold transition-all cursor-pointer ${
                                currentSelected === sz 
                                  ? 'border-purple-500 bg-purple-500/10 text-purple-300' 
                                  : 'border-slate-800 text-slate-400 hover:border-slate-705'
                              }`}
                            >
                              {sz}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Price with checkout button split row */}
                    <div className="flex items-center justify-between border-t border-slate-850 pt-4">
                      <div>
                        <span className="text-sm font-black font-mono text-purple-405">{item.price} ₴</span>
                        <p className="text-[7.5px] text-slate-500 font-mono tracking-widest uppercase">НАЯВНІСТЬ НА СКЛАДІ: ТАК</p>
                      </div>

                      <button
                        onClick={() => handleAddToCart(item)}
                        className="p-2 px-5 bg-gradient-to-r from-purple-700 to-indigo-700 hover:brightness-110 active:scale-95 text-white text-[9px] font-black uppercase tracking-wider rounded-sm transition-all shadow-md shadow-purple-500/10 cursor-pointer"
                      >
                        Придбати
                      </button>
                    </div>

                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* FULL SHOPPING CART DRAWER OVERLAY */}
        {showCartDrawer && (
          <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/85 backdrop-blur-sm">
            <div className="w-full max-w-md h-full bg-[#0c0c0e] border-l border-slate-800 p-6 flex flex-col justify-between overflow-y-auto no-scrollbar shadow-2xl relative text-left">
              
              {/* Drawer close */}
              <button 
                onClick={() => setShowCartDrawer(false)}
                className="absolute top-6 right-6 p-1 text-slate-400 hover:text-white rounded-full hover:bg-slate-850/50 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-black text-white uppercase tracking-widest font-sans">Оформлення Замовлення</h3>
                  <p className="text-[9px] text-slate-500 uppercase tracking-widest font-mono font-bold mt-1">кошик та доставка</p>
                </div>

                {checkoutComplete ? (
                  /* ORDER COMPLETE VIEW */
                  <div className="py-8 text-center space-y-4">
                    <div className="w-16 h-16 bg-green-500/10 border border-green-500/20 text-green-405 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8 animate-bounce fill-green-500/10" />
                    </div>
                    <h4 className="text-sm font-black text-white uppercase tracking-widest">ДЯКУЄМО ЗА ЗАМОВЛЕННЯ!</h4>
                    <p className="text-xs text-slate-400 leading-relaxed max-w-xs mx-auto">
                      Дякуємо, що купуєте в <b>GameBro UA Store</b>. Код замовлення: <b className="text-purple-400 font-mono">{orderId}</b>. Наші менеджери зателефонують вам найближчим часом через Telegram/Viber для підтвердження відправки Новою Поштою.
                    </p>
                    <div className="pt-4">
                      <button
                        onClick={resetCheckout}
                        className="w-full py-2.5 bg-[#121214] border border-slate-800 text-slate-400 hover:text-white font-bold text-xs uppercase tracking-widest rounded-sm cursor-pointer"
                      >
                        Повернутись до магазину
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Standard CART LIST and SUBMIT FORM */
                  <div className="space-y-6">
                    
                    {/* Cart list items */}
                    <div className="space-y-3.5 max-h-[170px] overflow-y-auto pr-1 no-scrollbar">
                      {cart.map((cartItem) => (
                        <div 
                          key={`${cartItem.item.id}-${cartItem.size}`}
                          className="flex items-center justify-between p-2.5 bg-[#09090b] border border-slate-850 rounded-sm"
                        >
                          <div className="flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-sm bg-[#121214] overflow-hidden">
                              <img src={cartItem.item.image} alt="" className="w-full h-full object-cover" />
                            </div>
                            <div className="text-left">
                              <h5 className="text-[10px] font-black text-white uppercase tracking-wide truncate max-w-[130px]">{cartItem.item.name}</h5>
                              <p className="text-[8px] text-slate-500 uppercase font-mono tracking-widest mt-0.5">Розмір: <b className="text-purple-400">{cartItem.size}</b> / К-сть: {cartItem.count}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="text-[11px] font-black font-mono text-purple-450">{cartItem.item.price * cartItem.count} ₴</span>
                            <button
                              onClick={() => handleRemoveFromCart(cartItem.item.id, cartItem.size)}
                              className="text-slate-505 hover:text-red-400 p-1 cursor-pointer"
                              title="Видалити з кошика"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}

                      {cart.length === 0 && (
                        <div className="text-center py-12 text-slate-500 text-xs">Ваш кошик абсолютно порожній.</div>
                      )}
                    </div>

                    {totalSum > 0 && (
                      /* FORM FORM */
                      <form onSubmit={handleCheckoutSubmit} className="space-y-3.5 border-t border-slate-850 pt-4">
                        
                        <div className="flex justify-between items-center text-xs text-white uppercase tracking-wider font-bold mb-3 font-sans">
                          <span>Загальна Вартість:</span>
                          <span className="text-purple-405 font-black font-mono">{totalSum} ₴</span>
                        </div>

                        <div className="text-left">
                          <label className="block text-[8.5px] font-mono text-slate-505 uppercase tracking-widest mb-1">Прізвище та Ім'я отримувача</label>
                          <input 
                            type="text" 
                            required
                            placeholder="Коцюруба Богдан"
                            value={checkoutName}
                            onChange={(e) => setCheckoutName(e.target.value)}
                            className="w-full px-3 py-2 bg-[#09090b] border border-slate-800 focus:border-purple-500 text-xs text-white rounded-sm outline-none"
                          />
                        </div>

                        <div className="text-left">
                          <label className="block text-[8.5px] font-mono text-slate-505 uppercase tracking-widest mb-1">Мобільний номер зв'язку</label>
                          <input 
                            type="tel" 
                            required
                            placeholder="098 765 4321"
                            value={checkoutPhone}
                            onChange={(e) => setCheckoutPhone(e.target.value)}
                            className="w-full px-3 py-2 bg-[#09090b] border border-slate-800 focus:border-purple-500 text-xs text-white rounded-sm outline-none font-mono"
                          />
                        </div>

                        <div className="text-left">
                          <label className="block text-[8.5px] font-mono text-slate-550 uppercase tracking-widest mb-1">Адреса доставки (Нова Пошта)</label>
                          <textarea 
                            rows={2}
                            required
                            placeholder="Київ, відділення №45 (вул. Кіберспорту)"
                            value={checkoutAddress}
                            onChange={(e) => setCheckoutAddress(e.target.value)}
                            className="w-full px-3 py-2 bg-[#09090b] border border-slate-800 focus:border-purple-500 text-xs text-white rounded-sm outline-none resize-none"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full mt-4 py-3 bg-gradient-to-r from-purple-700 to-indigo-700 hover:brightness-110 text-white font-black text-xs uppercase tracking-widest rounded-sm transition-all cursor-pointer shadow-lg shadow-purple-500/15"
                        >
                          ОФОРМИТИ ЗАМОВЛЕННЯ 📦
                        </button>

                      </form>
                    )}

                  </div>
                )}
              </div>

              {/* Back to catalog if not checkoutcomplete */}
              {!checkoutComplete && (
                <button
                  type="button"
                  onClick={() => setShowCartDrawer(false)}
                  className="w-full py-2.5 bg-[#121214] border border-slate-805 text-slate-400 hover:text-white font-bold text-xs uppercase tracking-widest rounded-sm transition-colors cursor-pointer mt-4"
                >
                  Повернутись до покупок
                </button>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
