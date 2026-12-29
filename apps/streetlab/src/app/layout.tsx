import { BrandProvider, FacebookIcon, InstagramIcon, Providers, StorefrontFooter, StorefrontHeader, XIcon, YouTubeIcon } from '@streetlab-platform/design-system';
import './global.css';

export const metadata = {
  title: 'StreetLab | Online Food Ordering',
  description:
    'Explore our menu and order your favorite meals online.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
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

  return (
    <html lang="en">
      <body>
        <Providers>
          <BrandProvider brand="streetlab">
            <StorefrontHeader brand="streetlab" />
            {children}
            <StorefrontFooter
              brandName="StreetLab"
              orderTitle="Ready for something delicious?"
              orderDescription="Explore our menu and discover your next favorite meal."
              orderButtonLabel="Explore Our Menu"
              orderButtonHref="/menu"
              socialLinks={socialLinks}
            />
          </BrandProvider>
        </Providers>
      </body>
    </html>
  )
}
