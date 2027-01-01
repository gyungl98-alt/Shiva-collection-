import React from 'react';
import { useStore } from '../context/StoreContext';
import { Home, Grid, Flame, Sparkles, PlusCircle, MessageCircle } from 'lucide-react';

export const MobileBottomNav: React.FC = () => {
  const {
    setIsCommunityPostModalOpen,
    setIsAddProductModalOpen,
    getWhatsAppGeneralContactUrl
  } = useStore();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <nav className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-stone-900 text-stone-300 border-t border-stone-800 min-h-14 pb-[env(safe-area-inset-bottom)] px-3 flex items-center justify-around shadow-2xl">
      <button
        onClick={() => scrollTo('products-section')}
        className="flex flex-col items-center justify-center text-[10px] font-medium text-stone-300 hover:text-white cursor-pointer"
      >
        <Grid className="w-4 h-4 mb-0.5" />
        <span>Shop</span>
      </button>

      <button
        onClick={() => scrollTo('deals-section')}
        className="flex flex-col items-center justify-center text-[10px] font-semibold text-red-400 hover:text-red-300 cursor-pointer"
      >
        <Flame className="w-4 h-4 mb-0.5" />
        <span>Deals</span>
      </button>

      {/* Center Post Button: Prompts customer to post dress or owner to add product */}
      <button
        onClick={() => setIsCommunityPostModalOpen(true)}
        className="flex flex-col items-center justify-center -mt-3 p-2 bg-amber-500 text-stone-950 rounded-full shadow-lg border-2 border-stone-900 cursor-pointer active:scale-95 transition-transform"
        aria-label="Post a Dress"
        title="Post a Dress (30-Day Post)"
      >
        <PlusCircle className="w-5 h-5" />
      </button>

      <button
        onClick={() => scrollTo('community-section')}
        className="flex flex-col items-center justify-center text-[10px] font-medium text-stone-300 hover:text-white cursor-pointer"
      >
        <Sparkles className="w-4 h-4 mb-0.5" />
        <span>Trends</span>
      </button>

      <a
        href={getWhatsAppGeneralContactUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center text-[10px] font-semibold text-emerald-400 hover:text-emerald-300"
      >
        <MessageCircle className="w-4 h-4 mb-0.5" />
        <span>Chat</span>
      </a>
    </nav>
  );
};
