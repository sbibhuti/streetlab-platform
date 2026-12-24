'use client';

import { useState } from 'react';

import {
  BrandProvider,
  Button,
  Container,
  Input,
  Select,
  Typography,
  brands,
  type BrandName,
} from '@streetlab-platform/design-system';

export default function Home() {
  const [activeBrand, setActiveBrand] =
    useState<BrandName>('streetlab');

  return (
    <main className="min-h-screen bg-white py-10">
      <Container size="xl">
        <div className="space-y-8">
          <Typography variant="h1">
            StreetLab Design System
          </Typography>

          <div className="flex flex-wrap gap-3">
            {(Object.keys(brands) as BrandName[]).map((brand) => (
              <button
                key={brand}
                onClick={() => setActiveBrand(brand)}
                className={`rounded-lg border px-4 py-2 ${activeBrand === brand
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-300 bg-white text-slate-900'
                  }`}
              >
                {brands[brand].name}
              </button>
            ))}
          </div>

          <BrandProvider brand={activeBrand}>
            <div className="space-y-4 rounded-xl border p-8">
              <Typography variant="h2">
                {brands[activeBrand].name}
              </Typography>

              <Typography variant="body">
                This is the active brand theme preview.
              </Typography>

              <div className="flex flex-wrap gap-3">
                <Button>Order Now</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Learn More</Button>
              </div>
            </div>
          </BrandProvider>

          <div className="space-y-4">
            <Input
              label="Email Address"
              type="email"
              placeholder="Enter your email"
              helperText="Use your registered email address."
              required
            />

            <Input
              label="Phone Number"
              type="tel"
              placeholder="Enter your phone number"
              error="Please enter a valid phone number."
            />

            <Input
              label="Customer ID"
              placeholder="Customer ID"
              disabled
            />
          </div>

          <div className="space-y-4">
            <Select
              label="Select Restaurant"
              placeholder="Choose a restaurant"
              options={[
                { label: 'StreetLab', value: 'streetlab' },
                { label: 'Burger House', value: 'burger-house' },
                { label: 'Green Bowl', value: 'green-bowl' },
              ]}
              helperText="Choose your preferred restaurant."
              required
            />

            <Select
              label="Delivery Location"
              placeholder="Select delivery location"
              options={[
                { label: 'Bhubaneswar', value: 'bhubaneswar' },
                { label: 'Cuttack', value: 'cuttack' },
              ]}
              error="Please select a delivery location."
            />
          </div>
        </div>
      </Container>
    </main>
  );
}