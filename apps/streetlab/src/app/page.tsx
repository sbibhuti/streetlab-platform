import { BrandProvider, HomeHero, MenuCategories, StorefrontHeader } from '@streetlab-platform/design-system';
import { menuCategories } from '../data/menu-categories';

export default function HomePage() {
  return (
    <>
      <StorefrontHeader brand="streetlab" />

      <BrandProvider brand="streetlab">
        <main>
          <HomeHero
            image="/images/hero-banner.jpg"
            imageAlt="Freshly prepared restaurant food"
            title="Big Flavor. Freshly Made."
            description="Discover our signature favorites, made fresh and ready to order."
          />

          <MenuCategories categories={menuCategories} />
        </main>
      </BrandProvider>
    </>
  );
}