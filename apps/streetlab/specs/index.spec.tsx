import React from 'react';
import { render } from '@testing-library/react';
import Page from '../src/app/page';
import { Providers } from '@streetlab-platform/design-system';

describe('Page', () => {
  it('should render successfully', () => {
    const { baseElement } = render(
      <Providers>
        <Page />
      </Providers>
    );

    expect(baseElement).toBeTruthy();
  });
});
