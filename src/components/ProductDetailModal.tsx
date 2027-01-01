import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { X, MessageCircle, ShieldCheck, Ruler, Tag, Trash2 } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';

export const ProductDetailModal: React.FC = () => {
  const { selectedProduct, setSelectedProduct, getWhatsAppProductInquiryUrl, language, t, isAdmin, deleteProduct } = useStore();

  const [selectedSize, setSelectedSize] = useState<string>('');

  if (!selectedProduct) return null;

  const inquiryUrl = getWhatsAppProductInquiryUrl(selectedProduct);
  const savings = selectedProduct.originalPrice - selectedProduct.salePrice;

  return (
    <div className="fixed inset-0 z-50 flex items-start md:items-center justify-center p-3 sm:p-4 bg-stone-950/75 backdrop-blur-sm overflow-y-auto">
      <div className="relative bg-white rounded-2xl max-w-3xl w-full max-h-[calc(100dvh-1.5rem)] flex flex-col md:flex-row overflow-y-auto md:overflow-hidden border border-stone-200 shadow-2xl animate-in zoom-in-95 duration-200">
        <button
          onClick={() => setSelectedProduct(null)}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image (Left) */}
        <div className="w-full md:w-1/2 aspect-[4/3] md:aspect-[4/5] md:min-h-0 bg-stone-100 relative">
          <ImageWithFallback
            src={selectedProduct.imageUrl}
            alt={selectedProduct.name}
            className="w-full h-full object-cover"
            fallbackTitle={selectedProduct.name}
            fallbackCategory={selectedProduct.category}
          />
          {selectedProduct.isOfferDeal && (
            <div className="absolute top-3 left-3 bg-red-600 text-white font-mono text-xs font-bold px-2.5 py-1 rounded shadow">
              CLEARANCE DEAL
            </div>
          )}
        </div>

        {/* Content (Right) */}
        <div className="w-full md:w-1/2 p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="text-[11px] font-semibold text-stone-500 uppercase tracking-wider">
              {selectedProduct.category}
            </div>

            <h3 className="font-display text-2xl font-bold text-stone-900 leading-snug">
              {language === 'hi' ? selectedProduct.nameHi || selectedProduct.name : selectedProduct.name}
            </h3>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-bold text-stone-950 font-mono tabular-nums">
                ₹{selectedProduct.salePrice.toLocaleString('en-IN')}
              </span>
              {selectedProduct.originalPrice > selectedProduct.salePrice && (
                <span className="text-sm text-stone-400 line-through font-mono tabular-nums">
                  ₹{selectedProduct.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
              {savings > 0 && (
                <span className="text-xs text-emerald-700 font-semibold font-mono">
                  (Save ₹{savings.toLocaleString('en-IN')})
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              {language === 'hi'
                ? selectedProduct.descriptionHi || selectedProduct.description
                : selectedProduct.description}
            </p>

            {/* Sizes */}
            {selectedProduct.sizes && selectedProduct.sizes.length > 0 && (
              <div className="space-y-1.5 pt-2 border-t border-stone-100">
                <span className="text-xs font-semibold text-stone-800">Available Sizes:</span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProduct.sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold border cursor-pointer ${
                        selectedSize === sz
                          ? 'bg-stone-950 text-white border-stone-950'
                          : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Colors */}
            {selectedProduct.colors && selectedProduct.colors.length > 0 && (
              <div className="text-xs text-stone-600">
                Colors: <strong>{selectedProduct.colors.join(', ')}</strong>
              </div>
            )}
          </div>

          {/* Action */}
          <div className="pt-6 border-t border-stone-100 space-y-3 mt-4">
            <a
              href={inquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t('askOnWhatsapp')}</span>
            </a>

            <div className="text-[11px] text-stone-500 text-center flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-stone-400" />
              <span>Direct communication with local store staff on WhatsApp</span>
            </div>

            {/* Admin Delete Action (Strictly for authorized admin govindprabhakar0@gmail.com) */}
            {isAdmin && (
              <div className="pt-3 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => {
                    const confirmDelete = window.confirm(
                      `Are you sure you want to permanently delete "${selectedProduct.name}" from Shiva Collection?\n\nThis will remove it from both your shop catalog and Cloud Firestore database.`
                    );
                    if (confirmDelete) {
                      deleteProduct(selectedProduct.id);
                      setSelectedProduct(null);
                    }
                  }}
                  className="w-full py-2.5 px-3 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  title="Admin: Delete from shop"
                >
                  <Trash2 className="w-4 h-4 text-rose-600" />
                  <span>Admin: Delete This Garment from Store</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
