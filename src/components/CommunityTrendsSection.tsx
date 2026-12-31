import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Heart, Share2, PlusCircle, Clock, Sparkles, RefreshCw, ShieldCheck, Archive } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';

export const CommunityTrendsSection: React.FC = () => {
  const {
    activeCommunityPosts,
    expiredCommunityPosts,
    runBackgroundFreshnessCheck,
    lastFreshnessAuditTime,
    likeCommunityPost,
    shareCommunityPost,
    getDaysRemaining,
    setIsCommunityPostModalOpen,
    language,
    t
  } = useStore();

  const [activeTab, setActiveTab] = useState<'active' | 'archived'>('active');
  const [isAuditing, setIsAuditing] = useState(false);

  const handleManualAudit = () => {
    setIsAuditing(true);
    setTimeout(() => {
      runBackgroundFreshnessCheck(true);
      setIsAuditing(false);
    }, 400);
  };

  const displayedPosts = activeTab === 'active' ? activeCommunityPosts : expiredCommunityPosts;

  return (
    <section id="community-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-stone-200">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-stone-200">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-50 text-rose-700 text-xs font-semibold rounded-md uppercase tracking-wider mb-2 border border-rose-200">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Customer Style Picks (1 Month Auto-Expire)</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight">
            {t('communityHeading')}
          </h2>
          <p className="text-stone-500 text-sm mt-1 max-w-2xl leading-relaxed">
            {t('communitySub')}
          </p>
        </div>

        {/* Post Dress Button */}
        <button
          onClick={() => setIsCommunityPostModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-3 bg-stone-950 hover:bg-stone-800 text-white text-xs sm:text-sm font-semibold rounded-lg shadow-sm transition-all cursor-pointer shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>{t('postDressBtn')}</span>
        </button>
      </div>

      {/* Background Freshness Monitor Bar */}
      <div className="my-6 p-4 bg-stone-100/90 rounded-xl border border-stone-200/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-start sm:items-center gap-2.5">
          <div className="p-1.5 rounded-full bg-emerald-100 text-emerald-700 shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2 font-semibold text-stone-900">
              <span>{t('freshnessBadge')}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[11px] font-normal text-stone-500">
                (Last verified: {lastFreshnessAuditTime})
              </span>
            </div>
            <p className="text-stone-600 text-[11px] mt-0.5">
              {t('freshnessRule')}
            </p>
          </div>
        </div>

        {/* Manual Freshness Check Trigger Button */}
        <button
          onClick={handleManualAudit}
          disabled={isAuditing}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 bg-white hover:bg-stone-50 text-stone-700 border border-stone-200 rounded-lg text-xs font-semibold shadow-2xs transition-colors cursor-pointer shrink-0 self-start sm:self-auto"
          title="Scan and auto-flag any posts older than 30 days"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-stone-500 ${isAuditing ? 'animate-spin' : ''}`} />
          <span>{t('runFreshnessCheck')}</span>
        </button>
      </div>

      {/* Tabs: Active Feed (<30 Days) vs Archived (>30 Days) */}
      <div className="mb-6 flex items-center justify-between border-b border-stone-200 pb-3">
        <div className="inline-flex p-1 bg-stone-200/70 rounded-lg border border-stone-200">
          <button
            onClick={() => setActiveTab('active')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              activeTab === 'active'
                ? 'bg-white text-stone-950 shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <span>{t('activePostsTab')}</span>
            <span className="ml-1.5 px-1.5 py-0.2 text-[10px] rounded-full bg-stone-100 font-mono">
              {activeCommunityPosts.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('archived')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer flex items-center gap-1 ${
              activeTab === 'archived'
                ? 'bg-white text-stone-950 shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Archive className="w-3.5 h-3.5" />
            <span>{t('archivedPostsTab')}</span>
            <span className="ml-1.5 px-1.5 py-0.2 text-[10px] rounded-full bg-stone-100 font-mono">
              {expiredCommunityPosts.length}
            </span>
          </button>
        </div>

        <span className="text-[11px] text-stone-500 hidden sm:inline">
          {activeTab === 'active'
            ? 'Live styles shared by customers within 30 days'
            : 'Stale styles auto-hidden from the active feed'}
        </span>
      </div>

      {/* Community Posts Grid */}
      {displayedPosts.length === 0 ? (
        <div className="py-16 text-center bg-white rounded-xl border border-stone-200 max-w-md mx-auto p-8 shadow-sm">
          <p className="font-semibold text-stone-800 text-sm">
            {activeTab === 'active'
              ? 'No active customer dress posts right now'
              : 'No archived posts yet (>30 days)'}
          </p>
          <p className="text-xs text-stone-400 mt-1">
            {activeTab === 'active'
              ? 'Be the first to share an outfit look for 30 days!'
              : 'Posts older than 30 days will appear here once auto-archived.'}
          </p>
          {activeTab === 'active' && (
            <button
              onClick={() => setIsCommunityPostModalOpen(true)}
              className="mt-4 px-4 py-2 bg-stone-900 text-white text-xs font-semibold rounded-lg hover:bg-stone-800"
            >
              {t('postDressBtn')}
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedPosts.map((post) => {
            const isPostExpired = post.isExpired || post.status === 'expired' || activeTab === 'archived';
            const daysLeft = isPostExpired ? 0 : getDaysRemaining(post.expiresAt);
            const isExpiringSoon = !isPostExpired && daysLeft <= 3;
            const isLiked = post.userLiked;

            return (
              <div
                key={post.id}
                className={`bg-white rounded-xl border overflow-hidden flex flex-col justify-between transition-all ${
                  isPostExpired
                    ? 'border-stone-200 opacity-75 grayscale-20'
                    : 'border-stone-200 shadow-sm hover:shadow-md'
                }`}
              >
                {/* Image */}
                <div className="relative aspect-[4/5] bg-stone-100 overflow-hidden">
                  <ImageWithFallback
                    src={post.imageUrl}
                    alt={post.title}
                    className="w-full h-full object-cover"
                    fallbackTitle={post.title}
                    fallbackCategory={post.category}
                  />

                  {/* Expiry Badge */}
                  {isPostExpired ? (
                    <div className="absolute top-3 left-3 bg-stone-800/90 backdrop-blur-sm text-stone-200 text-[11px] font-semibold px-2.5 py-1 rounded flex items-center gap-1.5 border border-stone-600">
                      <Archive className="w-3 h-3 text-stone-300" />
                      <span>Auto-Archived (&gt;30 Days)</span>
                    </div>
                  ) : (
                    <div
                      className={`absolute top-3 left-3 backdrop-blur-sm text-[11px] font-semibold px-2.5 py-1 rounded flex items-center gap-1.5 shadow-sm ${
                        isExpiringSoon
                          ? 'bg-amber-500/95 text-stone-950 font-bold'
                          : 'bg-stone-900/85 text-stone-100'
                      }`}
                    >
                      <Clock className="w-3 h-3 text-amber-400" />
                      <span>
                        {isExpiringSoon ? `${t('expiresSoon')} (${daysLeft}d left)` : `${daysLeft} ${t('daysLeft')}`}
                      </span>
                    </div>
                  )}

                  <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm text-stone-800 text-[11px] font-medium px-2 py-0.5 rounded border border-stone-200">
                    {post.category}
                  </div>
                </div>

                {/* Details */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[11px] text-stone-400 mb-1 flex items-center justify-between">
                      <span>Posted by {post.userName}</span>
                      {isPostExpired && post.archivedAt && (
                        <span className="text-[10px] text-stone-400">Archived</span>
                      )}
                    </div>

                    <h3 className="font-display text-sm font-bold text-stone-900 leading-snug line-clamp-2">
                      {post.title}
                    </h3>

                    {post.description && (
                      <p className="text-xs text-stone-600 line-clamp-2 mt-1.5 leading-relaxed">
                        "{post.description}"
                      </p>
                    )}
                  </div>

                  {/* Interaction Bar: Like and WhatsApp Share */}
                  <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
                    <button
                      onClick={() => !isPostExpired && likeCommunityPost(post.id)}
                      disabled={isPostExpired}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors border ${
                        isPostExpired
                          ? 'bg-stone-50 border-stone-200 text-stone-400 cursor-not-allowed'
                          : isLiked
                          ? 'bg-rose-50 border-rose-300 text-rose-600 cursor-pointer'
                          : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50 cursor-pointer'
                      }`}
                    >
                      <Heart
                        className={`w-3.5 h-3.5 ${isLiked ? 'fill-rose-500 text-rose-500' : ''}`}
                      />
                      <span className="font-mono tabular-nums">{post.likesCount}</span>
                      <span>{isLiked ? 'Liked' : 'Like'}</span>
                    </button>

                    <button
                      onClick={() => shareCommunityPost(post)}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-stone-50 hover:bg-emerald-50 text-stone-700 hover:text-emerald-700 border border-stone-200 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                      title="Share outfit on WhatsApp"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>{t('shareBtn')} ({post.sharesCount})</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
