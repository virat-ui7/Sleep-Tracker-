'use client';

import { useState } from 'react';

export const useMobileMenu = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const openMenu = () => setMobileMenuOpen(true);
  const closeMenu = () => setMobileMenuOpen(false);
  const toggleMenu = () => setMobileMenuOpen((prev) => !prev);

  return {
    mobileMenuOpen,
    openMenu,
    closeMenu,
    toggleMenu,
  };
};

