"use client";

import React, { createContext, useContext, useState } from "react";

interface MenuModalContextType {
  isMenuOpen: boolean;
  openMenu: () => void;
  closeMenu: () => void;
}

const MenuModalContext = createContext<MenuModalContextType>({
  isMenuOpen: false,
  openMenu: () => {},
  closeMenu: () => {},
});

export function MenuModalProvider({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const openMenu = () => setIsMenuOpen(true);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <MenuModalContext.Provider value={{ isMenuOpen, openMenu, closeMenu }}>
      {children}
    </MenuModalContext.Provider>
  );
}

export function useMenuModal() {
  return useContext(MenuModalContext);
}
