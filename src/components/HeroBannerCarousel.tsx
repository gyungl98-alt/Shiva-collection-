import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useStore } from '../context/StoreContext';
import { ChevronLeft, ChevronRight, Sparkles, MessageCircle, Eye, MapPin, PlusCircle } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';

export const HeroBannerCarousel: React.FC = () => {
  const {
    products,
    storeInfo,
    isAdmin,
    requestAddProduct,
    language,
    setSelectedProduct,
    getWhatsAppProductInquiryUrl,
    getWhatsAppGeneralContactUrl
  } = useStore();

  // Pick owner's banner-featured products (or top 3 newest products)
  const bannerProducts = products.filter((p) => p.isBannerFeatured);
  const displayProducts = bannerProducts.length > 0 ? bannerProducts : products.slice(0, 3);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const minSwipeDistance = 50;

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % (displayProducts.length || 1));
  }, [displayProducts.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + displayProducts.length) % (displayProducts.length || 1));
  }, [displayProducts.length]);

  // 2-second auto slide
  useEffect(() => {
    if (isPaused || displayProducts.length <= 1) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = setInterval(() => {
      nextSlide();
    }, 2000);

    return () => clearInterval(timer);
  }, [isPaused, displayProducts.length, nextSlide]);

  // Touch swipe support
  const onTouchStart = (e: React.TouchEvent) => {
    touchEndX.current = null;
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const onTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > minSwipeDistance) {
      nextSlide();
    } else if (distance < -minSwipeDistance) {
      prevSlide();
    }
  };

  if (!displayProducts.length) {
    return (
      <section className="relative w-full overflow-hidden bg-gradient-to-br from-stone-950 via-stone-900 to-amber-950 text-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-2xl space-y-5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/15 border border-amber-400/35 text-amber-300 text-xs font-semibold rounded-md tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{language === 'hi' ? 'शिवा कलेक्शन बुटीक' : 'Welcome to Shiva Collection'}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              {language === 'hi' ? storeInfo.taglineHi : storeInfo.tagline}
            </h1>

            <p className="text-stone-300 text-sm sm:text-base flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
              <span>
                {language === 'hi'
                  ? `${storeInfo.addressHi}, ${storeInfo.city}`
                  : `${storeInfo.address}, ${storeInfo.city}`}
              </span>
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={getWhatsAppGeneralContactUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold rounded-lg shadow-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{language === 'hi' ? 'व्हाट्सएप पर संपर्क करें' : 'Chat on WhatsApp'}</span>
              </a>

              {isAdmin && (
                <button
                  onClick={requestAddProduct}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-amber-500 hover:bg-amber-400 text-stone-950 text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>{language === 'hi' ? 'पहला कपड़ा जोड़ें' : 'Add First Product'}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const currentProduct = displayProducts[currentIndex] || displayProducts[0];
  const inquiryUrl = getWhatsAppProductInquiryUrl(currentProduct);

  return (
    <section
      className="relative w-full overflow-hidden bg-stone-900 text-stone-100 select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      aria-label="New Arrivals Banner Carousel"
    >
      <div className="relative min-h-[460px] sm:min-h-[520px] flex items-center">
        {/* Banner Images with crossfade */}
        {displayProducts.map((prod, index) => {
          const isActive = index === currentIndex;
          return (
            <div
              key={prod.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <ImageWithFallback
                src={prod.imageUrl}
                alt={prod.name}
                className="w-full h-full object-cover object-center brightness-[0.72]"
                fallbackTitle={prod.name}
                fallbackCategory={prod.category}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-950/60 to-transparent" />
            </div>
          );
        })}

        {/* Content Box */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
          <div className="max-w-xl space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-semibold rounded-md tracking-wider uppercase backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>
                {language === 'hi' ? 'ताज़ा आगमन · नया स्टॉक' : 'New Arrival · Boutique Drop'}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
              {language === 'hi' ? currentProduct.nameHi || currentProduct.name : currentProduct.name}
            </h1>

            <p className="text-stone-300 text-xs sm:text-sm leading-relaxed max-w-lg line-clamp-3">
              {language === 'hi' ? currentProduct.descriptionHi || currentProduct.description : currentProduct.description}
            </p>

            {/* Price Tag */}
            <div className="flex items-baseline gap-3 pt-1">
              <span className="text-2xl font-bold text-amber-400 font-mono tabular-nums">
                ₹{currentProduct.salePrice.toLocaleString('en-IN')}
              </span>
              {currentProduct.originalPrice > currentProduct.salePrice && (
                <span className="text-sm text-stone-400 line-through font-mono tabular-nums">
                  ₹{currentProduct.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={inquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold rounded-lg shadow-lg hover:shadow-emerald-600/25 transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{language === 'hi' ? 'व्हाट्सएप पर पूछें' : 'Ask on WhatsApp'}</span>
              </a>

              <button
                onClick={() => setSelectedProduct(currentProduct)}
                className="inline-flex items-center gap-1.5 px-4 py-3 bg-stone-900/70 hover:bg-stone-800 text-stone-200 border border-stone-700/60 text-sm font-medium rounded-lg backdrop-blur-sm transition-colors cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                <span>{language === 'hi' ? 'विवरण देखें' : 'View Garment'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Carousel Prev/Next Buttons */}
        <button
          onClick={prevSlide}
          className="absolute top-3 sm:top-1/2 sm:-translate-y-1/2 left-3 sm:left-6 z-20 p-2 sm:p-2.5 rounded-full bg-stone-900/50 hover:bg-stone-900/80 text-stone-200 border border-stone-700/50 backdrop-blur-sm transition-transform active:scale-95 cursor-pointer"
          aria-label="Previous banner"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute top-3 sm:top-1/2 sm:-translate-y-1/2 right-3 sm:right-6 z-20 p-2 sm:p-2.5 rounded-full bg-stone-900/50 hover:bg-stone-900/80 text-stone-200 border border-stone-700/50 backdrop-blur-sm transition-transform active:scale-95 cursor-pointer"
          aria-label="Next banner"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Indicator dots */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {displayProducts.map((_, dotIdx) => (
            <button
              key={dotIdx}
              onClick={() => setCurrentIndex(dotIdx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                dotIdx === currentIndex ? 'w-7 bg-amber-400' : 'w-2 bg-stone-500/70 hover:bg-stone-400'
              }`}
              aria-label={`Slide ${dotIdx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
