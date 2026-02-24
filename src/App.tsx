/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import { AIHub } from './pages/AIHub';
import { PhotoEnhancer } from './pages/PhotoEnhancer';
import { ImageAnalyzer } from './pages/ImageAnalyzer';
import { GenerativeStudio } from './pages/GenerativeStudio';
import { DeepQuery } from './pages/DeepQuery';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="catalog" element={<Catalog />} />
            <Route path="ai" element={<AIHub />} />
            <Route path="enhance" element={<PhotoEnhancer />} />
            <Route path="analyze" element={<ImageAnalyzer />} />
            <Route path="studio" element={<GenerativeStudio />} />
            <Route path="query" element={<DeepQuery />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
