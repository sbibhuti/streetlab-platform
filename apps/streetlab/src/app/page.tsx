import {
  BrandProvider,
  FeaturedProducts,
  FeedbackSection,
  HomeHero,
  KnowMoreSection,
  PromoBanner,
  SignupSection,

} from '@streetlab-platform/design-system';

export default function HomePage() {
  return (
    <>
      <BrandProvider brand="streetlab">
        <main>
          <HomeHero
            image="/images/hero-banner.jpg"
            imageAlt="Freshly prepared restaurant food"
            title="Big Flavor. Freshly Made."
            description="Discover our signature favorites, made fresh and ready to order."
          />

          <SignupSection />

          <FeaturedProducts />

          <PromoBanner
            eyebrow="A Little Something Special"
            title="Good Food. Great Deals."
            description="Discover delicious favorites and enjoy more of what you love. Explore our menu and find your next favorite meal."
            image="/images/promo-banner.jpg"
            imageAlt="Freshly prepared food served for sharing"
            buttonLabel="Explore Our Menu"
            buttonHref="/menu"
          />

          <FeedbackSection />

          <KnowMoreSection
            image="/images/streetlab-story.jpg"
            imageAlt="Fresh ingredients being prepared in a restaurant kitchen"
          />
        </main>
      </BrandProvider>
    </>
  );
}