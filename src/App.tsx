import { useState } from 'react';
import Home from './pages/Home';
import { MappingPage } from './pages/mapping/MappingPage';
import { PipelinePage } from './pages/pipeline/PipelinePage';
import { TenantPage } from './pages/tenant/TenantPage';

export type Page = 'home' | 'mapping' | 'pipeline' | 'tenant';

export default function App() {
  const [page, setPage] = useState<Page>('home');

  switch (page) {
    case 'mapping':
      return <MappingPage onBack={() => setPage('home')} />;
    case 'pipeline':
      return <PipelinePage onBack={() => setPage('home')} />;
    case 'tenant':
      return <TenantPage onBack={() => setPage('home')} />;
    default:
      return <Home onNavigate={setPage} />;
  }
}
