/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './components/ThemeProvider';
import Layout from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import Technology from './pages/Technology';
import Tracking from './pages/Tracking';
import Contact from './pages/Contact';

export default function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="world-speed-theme">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="services" element={<Services />} />
            <Route path="technology" element={<Technology />} />
            <Route path="tracking" element={<Tracking />} />
            <Route path="contact" element={<Contact />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

