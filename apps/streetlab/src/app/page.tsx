import { BrandProvider, FacebookIcon, FeaturedProducts, FeedbackSection, HomeHero, InstagramIcon, KnowMoreSection, MenuCategories, PromoBanner, SignupSection, StorefrontFooter, StorefrontHeader, XIcon, YouTubeIcon } from '@streetlab-platform/design-system';
import { menuCategories } from '../data/menu-categories';

const socialLinks = [
  {
    label: 'youtube',
    href: '/youtube',
    icon: <YouTubeIcon />
  },
  {
    label: 'facebook',
    href: '/facebook',
    icon: <FacebookIcon />
  },
  {
    label: 'X',
    href: '/X',
    icon: <XIcon />
  },
  {
    label: 'instagram',
    href: '/instagram',
    icon: <InstagramIcon />
  }
]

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

          <SignupSection />

          <MenuCategories categories={menuCategories} />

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

      <StorefrontFooter
        brandName="StreetLab"
        orderTitle="Ready for something delicious?"
        orderDescription="Explore our menu and discover your next favorite meal."
        orderButtonLabel="Explore Our Menu"
        orderButtonHref="/menu"
        socialLinks={socialLinks}
      />
    </>
  );
}