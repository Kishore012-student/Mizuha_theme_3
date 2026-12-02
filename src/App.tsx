import { useCallback, useEffect, useState } from 'react';
import { TopNav } from './components/TopNav';
import { HeroSection } from './components/HeroSection';
import { StorySection } from './components/StorySection';
import { BenefitsScrollSection } from './components/BenefitsScrollSection';
import { ComparisonSection } from './components/ComparisonSection';
import { EditorialReviewsSection } from './components/EditorialReviewsSection';
import { PackSwitcherSection } from './components/PackSwitcherSection';
import { PaymentWaveSection } from './components/PaymentWaveSection';
import { BrandFooter } from './components/BrandFooter';
import { CartDrawer } from './components/CartDrawer';
import { InfoSheetModal, InfoTab } from './components/InfoSheetModal';
import { CorporateSupplyModal } from './components/CorporateSupplyModal';
import { EsgPage } from './components/EsgPage';
import { PACK_PRODUCTS, PackProduct } from './data/mizuhaContent';
import {
  addOrIncrementItem,
  calculateCartTotals,
  CartItem,
  updateItemQuantity,
} from './utils/cartStore';

type AppPage = 'home' | 'esg';

function readInitialPage(): AppPage {
  if (typeof window !== 'undefined' && window.location.hash.startsWith('#esg')) {
    return 'esg';
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>(readInitialPage);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [corporateFormOpen, setCorporateFormOpen] = useState(false);
  const [infoTab, setInfoTab] = useState<InfoTab | null>(null);

  const totals = calculateCartTotals(cartItems);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash.startsWith('#esg')) {
        setCurrentPage('esg');
      } else {
        setCurrentPage('home');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleOpenEsgPage = useCallback(() => {
    setCurrentPage('esg');
    if (window.location.hash !== '#esg') {
      window.history.pushState(null, '', '#esg');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigateHomeSection = useCallback((sectionId?: string) => {
    const scrollTarget = () => {
      if (sectionId) {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (currentPage !== 'home') {
      setCurrentPage('home');
      window.history.pushState(null, '', sectionId ? `#${sectionId}` : '#top');
      window.setTimeout(scrollTarget, 60);
    } else {
      scrollTarget();
    }
  }, [currentPage]);

  const handleAddPack = useCallback((pack: PackProduct) => {
    setCartItems((prev) =>
      addOrIncrementItem(prev, {
        packId: pack.id,
        name: pack.shortName,
        unitPriceInr: pack.priceInr,
        cansPerPack: pack.cansCount,
      })
    );
    setDrawerOpen(true);
  }, []);

  const handleBuyBestseller = useCallback(() => {
    const bestseller = PACK_PRODUCTS[1]; // 12-Pack Home & Studio
    handleAddPack(bestseller);
  }, [handleAddPack]);

  const handleQuickAddEventPack = useCallback(() => {
    const eventPack = PACK_PRODUCTS[3]; // 48-Pack Utsav & Wedding Box
    handleAddPack(eventPack);
  }, [handleAddPack]);

  const handleUpdateQty = useCallback((packId: string, delta: number) => {
    setCartItems((prev) => updateItemQuantity(prev, packId, delta));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  return (
    <div className="min-h-screen bg-[#EDF5FB] text-[#0A4D9C]">
      <TopNav
        currentPage={currentPage}
        cartCount={totals.itemCount}
        onNavigateHomeSection={handleNavigateHomeSection}
        onOpenEsgPage={handleOpenEsgPage}
        onOpenShop={() => setDrawerOpen(true)}
        onOpenInfo={(tab) => setInfoTab(tab)}
      />

      <main>
        {currentPage === 'esg' ? (
          <EsgPage
            onBackHome={() => handleNavigateHomeSection()}
            onAddPack={handleAddPack}
            onOpenShop={() => setDrawerOpen(true)}
          />
        ) : (
          <>
            <HeroSection />
            <StorySection onBuyNow={() => setCorporateFormOpen(true)} onOpenEsgPage={handleOpenEsgPage} />
            <BenefitsScrollSection />
            <ComparisonSection />
            <EditorialReviewsSection />
            <PackSwitcherSection onAddPack={handleAddPack} />
            <PaymentWaveSection />
          </>
        )}
      </main>

      <BrandFooter
        onOpenShop={() => setCorporateFormOpen(true)}
        onQuickAddEventPack={handleQuickAddEventPack}
        onOpenEsgPage={handleOpenEsgPage}
        onOpenInfo={(tab) => setInfoTab(tab)}
      />

      <CartDrawer
        open={drawerOpen}
        items={cartItems}
        onClose={() => setDrawerOpen(false)}
        onAddPack={handleAddPack}
        onUpdateQty={handleUpdateQty}
        onClearCart={handleClearCart}
      />

      <InfoSheetModal
        activeTab={infoTab}
        onChangeTab={(tab) => setInfoTab(tab)}
        onClose={() => setInfoTab(null)}
      />

      <CorporateSupplyModal
        open={corporateFormOpen}
        onClose={() => setCorporateFormOpen(false)}
      />
    </div>
  );
}
