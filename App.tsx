import type { ReactElement } from 'react';
import { Providers } from './src/app/Providers';
import { Router } from './src/app/Router';

export default function App(): ReactElement {
  return (
    <Providers>
      <Router />
    </Providers>
  );
}
