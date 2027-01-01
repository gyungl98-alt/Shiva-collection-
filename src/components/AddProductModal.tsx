import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { X, UploadCloud, AlertCircle, Sparkles, Star, Flame } from 'lucide-react';
import { ProductCategory, AUTHORIZED_ADMIN_EMAIL } from '../types';

export const AddProductModal: React.FC = () => {
  const { isAddProductModalOpen, setIsAddProductModalOpen, addProduct, isAdmin, language } = useStore();

  const [name, setName] = useState('');
  const [nameHi, setNameHi] = useState('');
  const [description, setDescription] = useState('');
  const [descriptionHi, setDescriptionHi] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [originalPrice, setOriginalPrice] = useState<number>(2499);
  const [salePrice, setSalePrice] = useState<number>(1799);
  const [category, setCategory] = useState<ProductCategory>('Traditional');
  const [isBannerFeatured, setIsBannerFeatured] = useState(false);
  const [isOfferDeal, setIsOfferDeal] = useState(false);
  const [sizes, setSizes] = useState<string[]>(['S', 'M', 'L', 'XL']);
  const [colors, setColors] = useState<string>('Maroon, Gold');
  const [errorMessage, setErrorMessage] = useState('');

  if (!isAddProductModalOpen || !isAdmin) return null;

  const isValidImageUrl = (url: string) =>
    /^https?:\/\//i.test(url) || /^data:image\/(png|jpeg|jpg|webp|gif);base64,/i.test(url);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMessage('Please select a valid image file (PNG, JPG, WebP, or GIF)');
      return;
    }

    if (file.size > 650 * 1024) {
      setErrorMessage('Image size must be under 650KB for cloud storage (or paste an image URL)');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setImageUrl(reader.result as string);
      setErrorMessage('');
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMessage('Please enter garment name');
      return;
    }
    if (!imageUrl || !isValidImageUrl(imageUrl)) {
      setErrorMessage('Please upload a valid image or provide an http(s) image URL');
      return;
    }
    if (imageUrl.length > 900000) {
      setErrorMessage('Image data is too large for Firestore. Please choose a smaller image or paste a URL.');
      return;
    }

    addProduct({
      name: name.trim(),
      nameHi: nameHi.trim() || undefined,
      description: description.trim(),
      descriptionHi: descriptionHi.trim() || undefined,
      imageUrl,
      originalPrice: Number(originalPrice),
      salePrice: Number(salePrice),
      isBannerFeatured,
      isOfferDeal,
      category: isOfferDeal ? 'Deals & Sale' : category,
      sizes,
      colors: colors.split(',').map((c) => c.trim()).filter(Boolean)
    });

    setIsAddProductModalOpen(false);

    // Reset
    setName('');
    setNameHi('');
    setDescription('');
    setImageUrl('');
    setIsBannerFeatured(false);
    setIsOfferDeal(false);
    setErrorMessage('');
  };

  const toggleSize = (sz: string) => {
    setSizes((prev) => (prev.includes(sz) ? prev.filter((s) => s !== sz) : [...prev, sz]));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 bg-stone-950/75 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-xl w-full max-h-[calc(100dvh-1.5rem)] overflow-y-auto p-4 sm:p-6 border border-stone-200 shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between pb-3 border-b border-stone-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500 text-stone-950 flex items-center justify-center font-bold text-xs shadow-xs">
              SC
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-stone-900">
                {language === 'hi' ? 'शिवा कलेक्शन — नया कपड़ा जोड़ें' : 'Shiva Collection — Add Garment'}
              </h3>
              <p className="text-[11px] text-amber-800 font-medium">
                Admin: {AUTHORIZED_ADMIN_EMAIL}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsAddProductModalOpen(false)}
            className="p-1.5 text-stone-400 hover:text-stone-700 rounded-lg hover:bg-stone-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4 text-xs">
          {errorMessage && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-rose-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Garment Image Upload */}
          <div>
            <label className="block font-semibold text-stone-800 mb-1">
              Garment Photo <span className="text-rose-500">*</span>
            </label>

            {imageUrl ? (
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-stone-200 bg-stone-100">
                <img src={imageUrl} alt="Garment preview" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => setImageUrl('')}
                  className="absolute top-2 right-2 bg-stone-900/80 text-white text-[11px] px-2.5 py-1 rounded hover:bg-stone-950"
                >
                  Change Image
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <label className="flex flex-col items-center justify-center border-2 border-dashed border-stone-300 rounded-xl p-5 hover:border-stone-500 transition-colors cursor-pointer bg-stone-50">
                  <UploadCloud className="w-7 h-7 text-stone-400 mb-1" />
                  <span className="font-semibold text-stone-700">Upload Photo from Phone/PC</span>
                  <span className="text-[11px] text-stone-400">JPG, PNG, WEBP</span>
                  <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                </label>
                <div className="text-center text-[11px] text-stone-400">or enter image web URL</div>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full px-3 py-2 border border-stone-200 rounded-lg bg-white"
                />
              </div>
            )}
          </div>

          {/* Names */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-stone-800 mb-1">
                Product Name (English) <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Pure Linen Mandarin Shirt"
                className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-900 bg-white"
                required
              />
            </div>
            <div>
              <label className="block font-semibold text-stone-800 mb-1">
                Product Name (Hindi - Optional)
              </label>
              <input
                type="text"
                value={nameHi}
                onChange={(e) => setNameHi(e.target.value)}
                placeholder="e.g. शुद्ध लिनन मंदारिन शर्ट"
                className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-900 bg-white"
              />
            </div>
          </div>

          {/* Pricing */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-stone-800 mb-1">
                Original Price (₹)
              </label>
              <input
                type="number"
                value={originalPrice}
                onChange={(e) => setOriginalPrice(Number(e.target.value))}
                className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-900 bg-white font-mono"
                required
              />
            </div>

            <div>
              <label className="block font-semibold text-stone-800 mb-1">
                Selling / Deal Price (₹) <span className="text-rose-500">*</span>
              </label>
              <input
                type="number"
                value={salePrice}
                onChange={(e) => setSalePrice(Number(e.target.value))}
                className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-900 bg-white font-mono font-bold"
                required
              />
            </div>
          </div>

          {/* Placement Options (Banner vs Clearance Sale Deal) */}
          <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 space-y-2.5">
            <span className="font-semibold text-stone-800 block text-xs">
              Where to Showcase this Garment:
            </span>

            {/* Banner Toggle */}
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isBannerFeatured}
                onChange={(e) => setIsBannerFeatured(e.target.checked)}
                className="rounded accent-amber-600 cursor-pointer"
              />
              <span className="flex items-center gap-1 font-medium text-stone-800">
                <Star className="w-3.5 h-3.5 text-amber-600 fill-amber-600" />
                Feature on Top Homepage Banner (New Arrival / Recent Cloth)
              </span>
            </label>

            {/* Offer Deal / Sale Section Toggle */}
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isOfferDeal}
                onChange={(e) => setIsOfferDeal(e.target.checked)}
                className="rounded accent-red-600 cursor-pointer"
              />
              <span className="flex items-center gap-1 font-medium text-stone-800">
                <Flame className="w-3.5 h-3.5 text-red-600" />
                Place in "Offer & Clearance Deals" Section (Sell old stock at lower price)
              </span>
            </label>
          </div>

          {/* Category */}
          {!isOfferDeal && (
            <div>
              <label className="block font-semibold text-stone-800 mb-1">Clothing Style Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ProductCategory)}
                className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-900 bg-white cursor-pointer"
              >
                <option value="Traditional">Traditional (पारंपरिक)</option>
                <option value="Party Wear">Party Wear (पार्टी वियर)</option>
                <option value="Casual">Casual (कैजुअल)</option>
                <option value="Festive">Festive (उत्सव / फेस्टिव)</option>
                <option value="Streetwear">Streetwear (स्ट्रीटवियर)</option>
                <option value="Formal">Formal (फॉर्मल)</option>
              </select>
            </div>
          )}

          {/* Sizes */}
          <div>
            <label className="block font-semibold text-stone-800 mb-1">Available Sizes</label>
            <div className="flex flex-wrap gap-1.5">
              {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((sz) => {
                const active = sizes.includes(sz);
                return (
                  <button
                    type="button"
                    key={sz}
                    onClick={() => toggleSize(sz)}
                    className={`px-3 py-1 text-xs rounded border font-medium cursor-pointer transition-colors ${
                      active
                        ? 'bg-stone-900 text-white border-stone-900'
                        : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block font-semibold text-stone-800 mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              placeholder="Fabric details, fit, occasion..."
              className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-900 bg-white"
            />
          </div>

          {/* Buttons */}
          <div className="pt-3 border-t border-stone-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsAddProductModalOpen(false)}
              className="px-4 py-2 text-stone-600 hover:text-stone-900 font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-stone-950 hover:bg-stone-800 text-white font-semibold rounded-lg shadow-sm transition-colors cursor-pointer"
            >
              List in Store
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
