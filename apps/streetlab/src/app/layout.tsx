import { Providers } from '@streetlab-platform/design-system';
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
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
