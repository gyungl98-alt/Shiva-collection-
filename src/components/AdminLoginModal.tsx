import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { X, Lock, ShieldCheck, AlertCircle, Loader2 } from 'lucide-react';
import { AUTHORIZED_ADMIN_EMAIL } from '../types';

export const AdminLoginModal: React.FC = () => {
  const {
    isAdminLoginModalOpen,
    setIsAdminLoginModalOpen,
    loginAdmin,
    setIsAddProductModalOpen,
    language
  } = useStore();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (!isAdminLoginModalOpen) return null;

  const handleGoogleSignIn = async () => {
    setErrorMessage('');
    setIsSubmitting(true);

    try {
      const res = await loginAdmin();
      if (res.success) {
        setIsAdminLoginModalOpen(false);
        setIsAddProductModalOpen(true);
      } else {
        setErrorMessage(res.error || 'Access Denied: Only authorized Google account is allowed.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-7 border border-stone-200 shadow-2xl animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-stone-100">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-50 text-amber-700 border border-amber-200/80">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-stone-900">
                {language === 'hi' ? 'एडमिन गूगल लॉगिन' : 'Store Admin Verification'}
              </h3>
              <p className="text-[11px] text-stone-500 font-mono">
                Shiva Collection Product Listing
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsAdminLoginModalOpen(false)}
            className="p-1 text-stone-400 hover:text-stone-700 rounded-lg hover:bg-stone-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Security Notice */}
        <div className="my-4 p-3.5 bg-amber-50/80 rounded-xl border border-amber-200/80 text-xs text-amber-950 space-y-1">
          <div className="flex items-center gap-1.5 font-semibold text-amber-900">
            <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0" />
            <span>{language === 'hi' ? 'केवल वेरिफाइड एडमिन' : 'Verified Google Admin Only'}</span>
          </div>
          <p className="text-amber-800 text-[11px] leading-relaxed">
            {language === 'hi'
              ? `केवल ${AUTHORIZED_ADMIN_EMAIL} गूगल अकाउंट से साइन-इन करके ही प्रोडक्ट जोड़, बदल या हटा सकता है।`
              : `Only a verified Google Sign-In as ${AUTHORIZED_ADMIN_EMAIL} can list, edit, or delete products in Shiva Collection.`}
          </p>
        </div>

        {errorMessage && (
          <div className="mb-4 p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        <div className="space-y-4 text-xs">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={handleGoogleSignIn}
            className="w-full py-3 px-4 bg-stone-900 hover:bg-stone-800 disabled:opacity-60 disabled:cursor-not-allowed text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2.5 transition-colors cursor-pointer shadow-sm"
          >
            {isSubmitting ? (
              <Loader2 className="w-4 h-4 animate-spin text-amber-400" />
            ) : (
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.22 1.18-3.25 0-6.01-2.2-6.99-5.15H1.01v3.14C3.05 21.2 7.24 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.01 14.02c-.25-.74-.39-1.54-.39-2.37s.14-1.63.39-2.37V6.14H1.01C.37 7.42 0 8.87 0 11.65s.37 4.23 1.01 5.51l4-3.14z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.24 0 3.05 2.8 1.01 6.86l4 3.14c.98-2.95 3.74-5.25 6.99-5.25z"
                />
              </svg>
            )}
            <span>
              {isSubmitting
                ? language === 'hi' ? 'वेरिफाई हो रहा है...' : 'Verifying with Google...'
                : language === 'hi' ? 'Google से Admin Sign-In करें' : 'Sign in with Google'}
            </span>
          </button>

          <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-500">
            <span>
              {language === 'hi'
                ? 'कस्टमर स्टाइल बोर्ड सभी के लिए खुला है।'
                : 'Customer Style Board is open to everyone.'}
            </span>
            <button
              type="button"
              onClick={() => setIsAdminLoginModalOpen(false)}
              className="text-stone-600 hover:underline cursor-pointer"
            >
              {language === 'hi' ? 'रद्द करें' : 'Cancel'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
