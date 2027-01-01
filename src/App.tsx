import React from 'react';
import { StoreProvider } from './context/StoreContext';
import { Header } from './components/Header';
import { HeroBannerCarousel } from './components/HeroBannerCarousel';
import { StoreProductCatalog } from './components/StoreProductCatalog';
import { OfferDealsSection } from './components/OfferDealsSection';
import { CommunityTrendsSection } from './components/CommunityTrendsSection';
import { TookitSection } from './components/TookitSection';
import { AboutAndContact } from './components/AboutAndContact';
import { Footer } from './components/Footer';
import { AddProductModal } from './components/AddProductModal';
import { AdminLoginModal } from './components/AdminLoginModal';
import { PostDressModal } from './components/PostDressModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Toast } from './components/Toast';

const MainLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-stone-50 text-stone-900 selection:bg-amber-100 selection:text-amber-900">
      {/* 3-Zone Clean Header */}
      <Header />

      <main className="flex-1 pb-[calc(3.5rem+env(safe-area-inset-bottom))] sm:pb-0">
        {/* 1. Top Banner Carousel: Features Owner's Recent New Arrival Drops */}
        <HeroBannerCarousel />

        {/* 2. Main Store Products Catalog: Listed by Owner */}
        <StoreProductCatalog />

        {/* 3. Offer & Clearance Deals Section: Owner Sells Old Products at Lower Price */}
        <OfferDealsSection />

        {/* 4. Customer Community Dress Posts: Stays Live for 30 Days (1 Month) with Like & Share */}
        <CommunityTrendsSection />

        {/* 5. Tookit.in Smart Shopping Utility Section */}
        <TookitSection />

        {/* 6. Physical Boutique Location, Timings & Direct WhatsApp Chat */}
        <AboutAndContact />
      </main>

      {/* Clean Footer */}
      <Footer />

      {/* Owner Modal: Add / List Product in Store, Banner or Sale Deals */}
      <AddProductModal />

      {/* Admin Authentication Modal: Restricted to govindprabhakar0@gmail.com */}
      <AdminLoginModal />

      {/* Customer Modal: Post Dress Style (Auto-expires in 30 days) */}
      <PostDressModal />

      {/* Garment Details & WhatsApp Inquiry Modal */}
      <ProductDetailModal />

      {/* Floating WhatsApp Direct Chat Button */}
      <FloatingWhatsApp />

      {/* Mobile-Friendly Bottom Navigation */}
      <MobileBottomNav />

      {/* Notification Toast */}
      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <MainLayout />
    </StoreProvider>
  );
}
