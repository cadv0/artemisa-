import React from 'react';
import { NuxtRouterProvider, NuxtPage } from './NuxtRouter';
import { WelcomePage } from './pages/WelcomePage';
import { WorkshopPage } from './pages/WorkshopPage';

export default function App() {
  return (
    <NuxtRouterProvider>
      <NuxtPage
        routes={{
          '/': <WelcomePage />,
          '/taller': <WorkshopPage />,
        }}
      />
    </NuxtRouterProvider>
  );
}
