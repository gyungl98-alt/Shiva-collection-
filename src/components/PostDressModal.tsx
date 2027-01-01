import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { X, UploadCloud, AlertCircle, Clock, Sparkles } from 'lucide-react';

export const PostDressModal: React.FC = () => {
  const { isCommunityPostModalOpen, setIsCommunityPostModalOpen, addCommunityPost, language } = useStore();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [userName, setUserName] = useState('');
  const [category, setCategory] = useState('Ethnic & Festive');
  const [imageUrl, setImageUrl] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  if (!isCommunityPostModalOpen) return null;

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
      setErrorMessage('Photo size should be under 650KB for cloud storage (or paste an image URL)');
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
    if (!title.trim() || !userName.trim()) {
      setErrorMessage('Please enter style title and your name');
      return;
    }
    if (!imageUrl || !isValidImageUrl(imageUrl)) {
      setErrorMessage('Please upload a valid photo or paste an http(s) image URL');
      return;
    }
    if (imageUrl.length > 900000) {
      setErrorMessage('Photo data is too large. Please select a smaller image or paste a URL.');
      return;
    }

    addCommunityPost({
      title: title.trim(),
      description: description.trim(),
      userName: userName.trim(),
      category,
      imageUrl
    });

    setIsCommunityPostModalOpen(false);

    // Reset
    setTitle('');
    setDescription('');
    setUserName('');
    setImageUrl('');
    setErrorMessage('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 bg-stone-950/75 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[calc(100dvh-1.5rem)] overflow-y-auto p-4 sm:p-6 border border-stone-200 shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between pb-3 border-b border-stone-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-stone-900">
                {language === 'hi' ? 'अपनी पसंद की ड्रेस शेयर करें' : 'Share a Dress Style You Love'}
              </h3>
              <p className="text-[11px] text-stone-500">
                Community Trend Board · Live for 30 Days
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsCommunityPostModalOpen(false)}
            className="p-1.5 text-stone-400 hover:text-stone-700 rounded-lg hover:bg-stone-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 30-Day Notice Banner */}
        <div className="my-3 p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
          <Clock className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            {language === 'hi'
              ? 'आपकी यह पोस्ट वेबसाइट पर ठीक १ महीने (३० दिन) के लिए लाइव रहेगी। ३० दिन बाद यह अपने आप हट जाएगी!'
              : 'Your dress post will remain active on Shiva Collection for exactly 1 month (30 days) for community likes and shares, and will automatically expire afterwards.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2 text-xs">
          {errorMessage && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-rose-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Photo */}
          <div>
            <label className="block font-semibold text-stone-800 mb-1">
              Dress / Outfit Photo <span className="text-rose-500">*</span>
            </label>

            {imageUrl ? (
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-stone-200 bg-stone-100">
                <img src={imageUrl} alt="Outfit preview" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => setImageUrl('')}
                  className="absolute top-2 right-2 bg-stone-900/80 text-white text-[11px] px-2.5 py-1 rounded hover:bg-stone-950"
                >
                  Change Photo
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center border-2 border-dashed border-stone-300 rounded-xl p-6 hover:border-stone-500 transition-colors cursor-pointer bg-stone-50">
                <UploadCloud className="w-8 h-8 text-stone-400 mb-2" />
                <span className="font-semibold text-stone-700">Upload Dress Photo</span>
                <span className="text-[11px] text-stone-400">JPG, PNG, WEBP</span>
                <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
              </label>
            )}
          </div>

          {/* Style Title */}
          <div>
            <label className="block font-semibold text-stone-800 mb-1">
              Dress Style Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Sage Green Chikankari Kurta or Oversized Baggy Fit"
              className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-900 bg-white"
              required
            />
          </div>

          {/* User Name & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-stone-800 mb-1">
                Your Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="e.g. Pooja Sharma"
                className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-900 bg-white"
                required
              />
            </div>

            <div>
              <label className="block font-semibold text-stone-800 mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-900 bg-white cursor-pointer"
              >
                <option value="Ethnic & Festive">Ethnic & Festive</option>
                <option value="Streetwear">Streetwear</option>
                <option value="Casual">Casual</option>
                <option value="Men">Men</option>
                <option value="Women">Women</option>
              </select>
            </div>
          </div>

          {/* Caption */}
          <div>
            <label className="block font-semibold text-stone-800 mb-1">
              Why do you like this style?
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              placeholder="Tell why you liked this outfit or where you would wear it..."
              className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-900 bg-white"
            />
          </div>

          {/* Submit */}
          <div className="pt-3 border-t border-stone-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsCommunityPostModalOpen(false)}
              className="px-4 py-2 text-stone-600 hover:text-stone-900 font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-stone-950 hover:bg-stone-800 text-white font-semibold rounded-lg shadow-sm transition-colors cursor-pointer"
            >
              Post for 30 Days
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
