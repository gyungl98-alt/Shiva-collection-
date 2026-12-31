import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { StoreProduct, CommunityStylePost, StoreInfo, Language, ProductCategory, AUTHORIZED_ADMIN_EMAIL } from '../types';
import { initialStoreInfo, initialProducts, initialCommunityPosts, translations } from '../data/initialData';
import { collection, doc, setDoc, deleteDoc, onSnapshot, query, limit } from 'firebase/firestore';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { db, auth, googleProvider, OperationType, buildFirestoreErrorInfo } from '../lib/firebase';

const stripUndefined = <T extends Record<string, unknown>>(obj: T): Partial<T> => {
  const cleaned: Partial<T> = {};
  (Object.keys(obj) as Array<keyof T>).forEach((key) => {
    if (obj[key] !== undefined) {
      cleaned[key] = obj[key];
    }
  });
  return cleaned;
};

interface StoreContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof typeof translations.en) => string;
  storeInfo: StoreInfo;
  updateStoreInfo: (info: Partial<StoreInfo>) => void;

  // Admin Authentication & Authorization
  isAdmin: boolean;
  adminEmail: string | null;
  authReady: boolean;
  isAdminLoginModalOpen: boolean;
  setIsAdminLoginModalOpen: (open: boolean) => void;
  loginAdmin: () => Promise<{ success: boolean; error?: string }>;
  logoutAdmin: () => Promise<void>;
  requestAddProduct: () => void;

  // Store Products (Owner Managed)
  products: StoreProduct[];
  addProduct: (product: Omit<StoreProduct, 'id' | 'createdAt'>) => void;
  updateProduct: (id: string, updates: Partial<StoreProduct>) => void;
  deleteProduct: (id: string) => void;
  toggleOfferDeal: (id: string) => void;
  toggleBannerFeatured: (id: string) => void;

  // Community Posts (30-day auto-expiry)
  activeCommunityPosts: CommunityStylePost[];
  expiredCommunityPosts: CommunityStylePost[];
  runBackgroundFreshnessCheck: (manual?: boolean) => { expiredCount: number; activeCount: number };
  lastFreshnessAuditTime: string;
  addCommunityPost: (post: Omit<CommunityStylePost, 'id' | 'likesCount' | 'sharesCount' | 'createdAt' | 'expiresAt' | 'userLiked'>) => void;
  likeCommunityPost: (id: string) => void;
  shareCommunityPost: (post: CommunityStylePost) => void;
  getDaysRemaining: (expiresAt: string) => number;

  // Modals & Navigation
  isAddProductModalOpen: boolean;
  setIsAddProductModalOpen: (open: boolean) => void;
  isCommunityPostModalOpen: boolean;
  setIsCommunityPostModalOpen: (open: boolean) => void;
  selectedProduct: StoreProduct | null;
  setSelectedProduct: (prod: StoreProduct | null) => void;

  // Search & Filtering
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: ProductCategory;
  setSelectedCategory: (cat: ProductCategory) => void;

  // WhatsApp Helpers
  getWhatsAppProductInquiryUrl: (product: StoreProduct) => string;
  getWhatsAppGeneralContactUrl: () => string;

  // Toast
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY_PREFIX = 'trendwear_store_v3_';

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Language
  const [language, setLanguageState] = useState<Language>(() => {
    return (localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}lang`) as Language) || 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}lang`, lang);
  };

  const t = (key: keyof typeof translations.en): string => {
    return translations[language][key] || translations.en[key] || '';
  };

  // Store Info
  const [storeInfo, setStoreInfo] = useState<StoreInfo>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}store_info`);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (
          !parsed.whatsappNumber ||
          parsed.whatsappNumber !== '917985226521' ||
          parsed.address !== initialStoreInfo.address ||
          parsed.landmark !== initialStoreInfo.landmark ||
          parsed.city !== initialStoreInfo.city
        ) {
          const updated = {
            ...parsed,
            phone: initialStoreInfo.phone,
            whatsappNumber: initialStoreInfo.whatsappNumber,
            displayWhatsapp: initialStoreInfo.displayWhatsapp,
            name: initialStoreInfo.name,
            address: initialStoreInfo.address,
            addressHi: initialStoreInfo.addressHi,
            city: initialStoreInfo.city,
            landmark: initialStoreInfo.landmark,
            landmarkHi: initialStoreInfo.landmarkHi,
            mapLink: initialStoreInfo.mapLink,
          };
          localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}store_info`, JSON.stringify(updated));
          return updated;
        }
        return parsed;
      } catch {
        return initialStoreInfo;
      }
    }
    return initialStoreInfo;
  });

  const updateStoreInfo = (updates: Partial<StoreInfo>) => {
    if (!isAdmin) {
      showToast(`Unauthorized: Only verified admin ${AUTHORIZED_ADMIN_EMAIL} can update store details.`);
      setIsAdminLoginModalOpen(true);
      return;
    }
    setStoreInfo((prev) => {
      const updated = { ...prev, ...updates };
      localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}store_info`, JSON.stringify(updated));
      return updated;
    });
  };

  // Admin Authentication State (Strictly verified Firebase Google Sign-In for govindprabhakar0@gmail.com)
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [authReady, setAuthReady] = useState<boolean>(!auth);
  const [isAdminLoginModalOpen, setIsAdminLoginModalOpen] = useState(false);

  const isAdmin = Boolean(
    adminEmail?.toLowerCase() === AUTHORIZED_ADMIN_EMAIL.toLowerCase() &&
      (!auth ||
        (auth.currentUser?.emailVerified &&
          auth.currentUser.email?.toLowerCase() === AUTHORIZED_ADMIN_EMAIL.toLowerCase()))
  );

  const ensureAdminSession = (actionLabel: string): boolean => {
    if (!isAdmin) {
      showToast(`Unauthorized: Only verified admin ${AUTHORIZED_ADMIN_EMAIL} can ${actionLabel}.`);
      setIsAdminLoginModalOpen(true);
      return false;
    }
    return true;
  };

  useEffect(() => {
    // Clean up legacy insecure localStorage admin flag
    localStorage.removeItem(`${LOCAL_STORAGE_KEY_PREFIX}admin_email`);

    if (!auth) {
      setAuthReady(true);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (
        user?.email &&
        user.emailVerified &&
        user.email.toLowerCase() === AUTHORIZED_ADMIN_EMAIL.toLowerCase()
      ) {
        setAdminEmail(user.email.toLowerCase());
      } else {
        setAdminEmail(null);
      }
      setAuthReady(true);
    });

    return () => unsubscribe();
  }, []);

  const loginAdmin = async (): Promise<{ success: boolean; error?: string }> => {
    if (!auth) {
      return {
        success: false,
        error: 'Firebase Authentication is not configured on this host yet. Add your Firebase secrets in GitHub Settings to enable admin sign-in.'
      };
    }

    try {
      const credential = await signInWithPopup(auth, googleProvider);
      const signedInEmail = credential.user.email?.toLowerCase() || '';
      const isVerified = credential.user.emailVerified;

      if (signedInEmail !== AUTHORIZED_ADMIN_EMAIL.toLowerCase() || !isVerified) {
        await signOut(auth);
        setAdminEmail(null);
        return {
          success: false,
          error: `Access Denied: Only verified Google account ${AUTHORIZED_ADMIN_EMAIL} is authorized to manage Shiva Collection.`
        };
      }

      setAdminEmail(signedInEmail);
      showToast(`Welcome Admin! Verified as ${signedInEmail}`);
      return { success: true };
    } catch (error) {
      const code = (error as { code?: string })?.code || '';
      if (code === 'auth/popup-closed-by-user') {
        return { success: false, error: 'Sign-in cancelled. Please try again.' };
      }
      if (code === 'auth/unauthorized-domain') {
        return {
          success: false,
          error: `This domain (${window.location.hostname}) is not authorized in Firebase Auth → Settings → Authorized domains.`
        };
      }
      if (code === 'auth/popup-blocked') {
        return { success: false, error: 'Popup blocked by browser. Please allow popups and try again.' };
      }
      console.error('Admin Google Sign-In error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unable to sign in with Google right now.'
      };
    }
  };

  const logoutAdmin = async () => {
    if (auth) {
      try {
        await signOut(auth);
      } catch (e) {
        console.warn('Sign out warning:', e);
      }
    }
    setAdminEmail(null);
    showToast('Admin logged out. Store is now in visitor view.');
  };

  const requestAddProduct = () => {
    if (isAdmin) {
      setIsAddProductModalOpen(true);
    } else {
      setIsAdminLoginModalOpen(true);
    }
  };

  // Store Products (Owner can list, edit, put in banner, or mark as clearance sale)
  const [products, setProducts] = useState<StoreProduct[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}products`);
    if (!saved) return initialProducts;
    try {
      const parsed = JSON.parse(saved) as StoreProduct[];
      const dummyProductIds = new Set([
        'prod-01', 'prod-02', 'prod-03', 'prod-04', 'prod-05',
        'prod-deal-01', 'prod-deal-02'
      ]);
      return Array.isArray(parsed) ? parsed.filter((p) => !dummyProductIds.has(p.id)) : initialProducts;
    } catch {
      return initialProducts;
    }
  });

  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}products`, JSON.stringify(products));
  }, [products]);

  // Real-time Firestore sync for Products (read-only listener; no writes inside onSnapshot)
  useEffect(() => {
    if (!db) return;
    const firestore = db;
    try {
      const productsQuery = query(collection(firestore, 'products'), limit(100));
      const unsub = onSnapshot(productsQuery, (snapshot) => {
        const dummyProductIds = new Set([
          'prod-01', 'prod-02', 'prod-03', 'prod-04', 'prod-05',
          'prod-deal-01', 'prod-deal-02'
        ]);
        const cloudProducts: StoreProduct[] = [];
        snapshot.forEach((d) => {
          const item = d.data() as StoreProduct;
          if (!dummyProductIds.has(item.id || d.id)) {
            cloudProducts.push(item);
          }
        });
        cloudProducts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        setProducts(cloudProducts);
      }, (err) => {
        console.warn('Firestore products stream error:', JSON.stringify(buildFirestoreErrorInfo(err, OperationType.LIST, 'products')));
      });
      return () => unsub();
    } catch (e) {
      console.warn('Firestore error:', e);
    }
  }, []);

  const addProduct = (newProd: Omit<StoreProduct, 'id' | 'createdAt'>) => {
    if (!ensureAdminSession('list products')) return;

    const id = `prod-${Date.now()}`;
    const product: StoreProduct = {
      ...newProd,
      id,
      createdAt: new Date().toISOString()
    };
    const previousProducts = products;
    setProducts((prev) => [product, ...prev]);
    if (db) {
      const payload = stripUndefined(product as unknown as Record<string, unknown>);
      setDoc(doc(db, 'products', id), payload).catch((e) => {
        setProducts(previousProducts);
        console.error('Firestore Error:', JSON.stringify(buildFirestoreErrorInfo(e, OperationType.CREATE, `products/${id}`)));
        showToast('Cloud save blocked — please sign in as authorized admin.');
      });
    }
    showToast(`Added product "${product.name}" to Shiva Collection${db ? ' (Cloud Saved)' : ''}!`);
  };

  const updateProduct = (id: string, updates: Partial<StoreProduct>) => {
    if (!ensureAdminSession('edit products')) return;
    const previousProducts = products;
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
    if (db) {
      const payload = stripUndefined(updates as unknown as Record<string, unknown>);
      setDoc(doc(db, 'products', id), payload, { merge: true }).catch((e) => {
        setProducts(previousProducts);
        console.error('Firestore Error:', JSON.stringify(buildFirestoreErrorInfo(e, OperationType.UPDATE, `products/${id}`)));
        showToast('Cloud update failed — verify admin sign-in.');
      });
    }
    showToast(db ? 'Product updated successfully in Cloud!' : 'Product updated successfully!');
  };

  const deleteProduct = (id: string) => {
    if (!ensureAdminSession('delete products')) return;
    const target = products.find((p) => p.id === id);
    const previousProducts = products;
    setProducts((prev) => prev.filter((p) => p.id !== id));
    if (db) {
      deleteDoc(doc(db, 'products', id)).catch((e) => {
        setProducts(previousProducts);
        console.error('Firestore Error:', JSON.stringify(buildFirestoreErrorInfo(e, OperationType.DELETE, `products/${id}`)));
        showToast('Cloud delete failed — verify admin sign-in.');
      });
    }
    showToast(`"${target?.name || 'Product'}" deleted from shop by Admin`);
  };

  const toggleOfferDeal = (id: string) => {
    if (!ensureAdminSession('set deals')) return;
    const previousProducts = products;
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const nextState = !p.isOfferDeal;
          showToast(nextState ? 'Marked as Offer / Sale Deal' : 'Moved to Regular Catalog');
          const updated = { ...p, isOfferDeal: nextState, category: nextState ? ('Deals & Sale' as ProductCategory) : ('Traditional' as ProductCategory) };
          if (db) {
            setDoc(doc(db, 'products', id), { isOfferDeal: nextState, category: updated.category }, { merge: true }).catch((e) => {
              setProducts(previousProducts);
              console.error('Firestore Error:', JSON.stringify(buildFirestoreErrorInfo(e, OperationType.UPDATE, `products/${id}`)));
              showToast('Cloud update failed — verify admin sign-in.');
            });
          }
          return updated;
        }
        return p;
      })
    );
  };

  const toggleBannerFeatured = (id: string) => {
    if (!ensureAdminSession('pin to banner')) return;
    const previousProducts = products;
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const nextState = !p.isBannerFeatured;
          showToast(nextState ? 'Featured in Top Banner' : 'Removed from Top Banner');
          if (db) {
            setDoc(doc(db, 'products', id), { isBannerFeatured: nextState }, { merge: true }).catch((e) => {
              setProducts(previousProducts);
              console.error('Firestore Error:', JSON.stringify(buildFirestoreErrorInfo(e, OperationType.UPDATE, `products/${id}`)));
              showToast('Cloud update failed — verify admin sign-in.');
            });
          }
          return { ...p, isBannerFeatured: nextState };
        }
        return p;
      })
    );
  };

  // Community Posts with 30-Day Auto-Expiry
  const [communityPosts, setCommunityPosts] = useState<CommunityStylePost[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}community_posts`);
    if (!saved) return initialCommunityPosts;
    try {
      const parsed = JSON.parse(saved) as CommunityStylePost[];
      const dummyPostIds = new Set(['post-01', 'post-02', 'post-03', 'post-04-expired']);
      return Array.isArray(parsed) ? parsed.filter((p) => !dummyPostIds.has(p.id)) : initialCommunityPosts;
    } catch {
      return initialCommunityPosts;
    }
  });

  // Real-time Firestore sync for Community Posts (read-only listener; no writes inside onSnapshot)
  useEffect(() => {
    if (!db) return;
    const firestore = db;
    try {
      const postsQuery = query(collection(firestore, 'community_posts'), limit(100));
      const unsub = onSnapshot(postsQuery, (snapshot) => {
        const dummyPostIds = new Set(['post-01', 'post-02', 'post-03', 'post-04-expired']);
        const cloudPosts: CommunityStylePost[] = [];
        snapshot.forEach((d) => {
          const item = d.data() as CommunityStylePost;
          if (!dummyPostIds.has(item.id || d.id)) {
            cloudPosts.push(item);
          }
        });
        setCommunityPosts(cloudPosts);
      }, (err) => {
        console.warn('Firestore community stream error:', JSON.stringify(buildFirestoreErrorInfo(err, OperationType.LIST, 'community_posts')));
      });
      return () => unsub();
    } catch (e) {
      console.warn('Firestore error:', e);
    }
  }, []);

  const [lastFreshnessAuditTime, setLastFreshnessAuditTime] = useState<string>(() => {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  });

  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}community_posts`, JSON.stringify(communityPosts));
  }, [communityPosts]);

  // Background check function that automatically scans, flags, and archives posts older than 30 days
  const runBackgroundFreshnessCheck = (manual = false): { expiredCount: number; activeCount: number } => {
    const now = Date.now();
    let newlyFlagged = 0;

    setCommunityPosts((prev) => {
      const updated = prev.map((post) => {
        const isTimeExpired = new Date(post.expiresAt).getTime() <= now;
        const isAgeExceeded = (now - new Date(post.createdAt).getTime()) >= (30 * 24 * 60 * 60 * 1000);
        const shouldBeExpired = isTimeExpired || isAgeExceeded;

        if (shouldBeExpired && !post.isExpired) {
          newlyFlagged += 1;
          const updatedPost = {
            ...post,
            isExpired: true,
            status: 'expired' as const,
            archivedAt: new Date().toISOString()
          };
          if (db && isAdmin) {
            setDoc(doc(db, 'community_posts', post.id), { isExpired: true, status: 'expired', archivedAt: updatedPost.archivedAt }, { merge: true }).catch((e) => {
              console.warn('Firestore Error:', JSON.stringify(buildFirestoreErrorInfo(e, OperationType.UPDATE, `community_posts/${post.id}`)));
            });
          }
          return updatedPost;
        }
        return post;
      });
      return updated;
    });

    const checkTimeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setLastFreshnessAuditTime(checkTimeString);

    const activeCount = communityPosts.filter((p) => !p.isExpired && new Date(p.expiresAt).getTime() > now).length;
    const expiredCount = communityPosts.filter((p) => p.isExpired || new Date(p.expiresAt).getTime() <= now).length;

    if (manual) {
      if (newlyFlagged > 0) {
        showToast(`Freshness Check: ${newlyFlagged} post(s) exceeded the 30-day limit and were auto-flagged.`);
      } else {
        showToast(`Freshness Check Passed: All ${activeCount} active styles are within 30 days.`);
      }
    }

    return { expiredCount, activeCount };
  };

  // Run automated background check on mount and every 60 seconds
  useEffect(() => {
    // Initial run
    runBackgroundFreshnessCheck(false);

    // Periodic heartbeat check every 60 seconds
    const interval = setInterval(() => {
      runBackgroundFreshnessCheck(false);
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  // Filter out any post that is older than 30 days (Auto-hidden from active public feed)
  const activeCommunityPosts = useMemo(() => {
    const now = Date.now();
    return communityPosts
      .filter((post) => {
        if (post.isExpired || post.status === 'expired') return false;
        const expireTime = new Date(post.expiresAt).getTime();
        return expireTime > now; // Only keep posts whose 30-day window is active
      })
      .sort((a, b) => b.likesCount - a.likesCount);
  }, [communityPosts]);

  // Track flagged/expired posts (>30 days old)
  const expiredCommunityPosts = useMemo(() => {
    const now = Date.now();
    return communityPosts
      .filter((post) => {
        return post.isExpired || post.status === 'expired' || new Date(post.expiresAt).getTime() <= now;
      })
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [communityPosts]);

  const addCommunityPost = (
    postData: Omit<CommunityStylePost, 'id' | 'likesCount' | 'sharesCount' | 'createdAt' | 'expiresAt' | 'userLiked'>
  ) => {
    const now = new Date();
    // 30 days expiration (1 month)
    const expiry = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

    const newPost: CommunityStylePost = {
      ...postData,
      id: `comm-${Date.now()}`,
      likesCount: 1,
      userLiked: true,
      sharesCount: 0,
      createdAt: now.toISOString(),
      expiresAt: expiry.toISOString()
    };

    setCommunityPosts((prev) => [newPost, ...prev]);
    if (db) {
      const { userLiked: _clientOnly, ...cloudPost } = newPost;
      void _clientOnly;
      setDoc(doc(db, 'community_posts', newPost.id), stripUndefined(cloudPost as unknown as Record<string, unknown>)).catch((e) => {
        console.error('Firestore Error:', JSON.stringify(buildFirestoreErrorInfo(e, OperationType.CREATE, `community_posts/${newPost.id}`)));
      });
    }
    showToast('Your dress style was shared! It will be live for 30 days.');
  };

  const likeCommunityPost = (id: string) => {
    setCommunityPosts((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const isLiked = p.userLiked;
          const newLikes = isLiked ? Math.max(0, p.likesCount - 1) : p.likesCount + 1;
          if (db) {
            setDoc(doc(db, 'community_posts', id), { likesCount: newLikes }, { merge: true }).catch((e) => {
              console.warn('Firestore Error:', JSON.stringify(buildFirestoreErrorInfo(e, OperationType.UPDATE, `community_posts/${id}`)));
            });
          }
          return {
            ...p,
            likesCount: newLikes,
            userLiked: !isLiked
          };
        }
        return p;
      })
    );
  };

  const shareCommunityPost = (post: CommunityStylePost) => {
    const newShares = post.sharesCount + 1;
    if (db) {
      setDoc(doc(db, 'community_posts', post.id), { sharesCount: newShares }, { merge: true }).catch((e) => {
        console.warn('Firestore Error:', JSON.stringify(buildFirestoreErrorInfo(e, OperationType.UPDATE, `community_posts/${post.id}`)));
      });
    }

    setCommunityPosts((prev) =>
      prev.map((p) => (p.id === post.id ? { ...p, sharesCount: newShares } : p))
    );

    const shareText = `Check out this dress style shared on Shiva Collection:\n*${post.title}*\nShared by: ${post.userName}\n${post.description}\n\nVote for this style before it expires: ${window.location.origin}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const getDaysRemaining = (expiresAt: string): number => {
    const diff = new Date(expiresAt).getTime() - Date.now();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  };

  // Modals & Search
  const [isAddProductModalOpen, setIsAddProductModalOpen] = useState(false);
  const [isCommunityPostModalOpen, setIsCommunityPostModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<StoreProduct | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('All');

  // WhatsApp Contact Helpers (Strictly for questions and inquiry, NO automated online orders)
  const getWhatsAppProductInquiryUrl = (product: StoreProduct): string => {
    const phone = storeInfo.whatsappNumber.replace(/[^0-9]/g, '');
    const isOffer = product.isOfferDeal ? ' [Clearance Deal Offer]' : '';
    const message = `Namaste ${storeInfo.name}! 🙏\n\nI am inquiring about this item from your boutique:\n*${product.name}*${isOffer}\nPrice: ₹${product.salePrice.toLocaleString('en-IN')}\n\nCould you please share if this is available for trial or purchase at your store?\nThank you!`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  };

  const getWhatsAppGeneralContactUrl = (): string => {
    const phone = storeInfo.whatsappNumber.replace(/[^0-9]/g, '');
    const message = `Namaste ${storeInfo.name}! 🙏\nI have a question regarding clothing available at your boutique.`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  };

  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((cur) => (cur === msg ? null : cur));
    }, 2800);
  };

  return (
    <StoreContext.Provider
      value={{
        language,
        setLanguage,
        t,
        storeInfo,
        updateStoreInfo,
        isAdmin,
        adminEmail,
        authReady,
        isAdminLoginModalOpen,
        setIsAdminLoginModalOpen,
        loginAdmin,
        logoutAdmin,
        requestAddProduct,
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        toggleOfferDeal,
        toggleBannerFeatured,
        activeCommunityPosts,
        expiredCommunityPosts,
        runBackgroundFreshnessCheck,
        lastFreshnessAuditTime,
        addCommunityPost,
        likeCommunityPost,
        shareCommunityPost,
        getDaysRemaining,
        isAddProductModalOpen,
        setIsAddProductModalOpen,
        isCommunityPostModalOpen,
        setIsCommunityPostModalOpen,
        selectedProduct,
        setSelectedProduct,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        getWhatsAppProductInquiryUrl,
        getWhatsAppGeneralContactUrl,
        toastMessage,
        showToast
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within StoreProvider');
  }
  return context;
};
