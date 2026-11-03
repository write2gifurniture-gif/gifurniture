'use client';

import { createContext, useContext } from 'react';

const NavMenuContext = createContext(null);

// Populated server-side (see app/layout.jsx) so the real nav items are
// present in the very first render — no client fetch, no fallback flash.
// `sidebarItems` is the menu assigned to the "Sidebar" position in the admin
// panel; it is null when no menu is assigned there.
export function NavMenuProvider({ items, sidebarItems = null, children }) {
  return (
    <NavMenuContext.Provider value={{ items, sidebarItems }}>
      {children}
    </NavMenuContext.Provider>
  );
}

export function useNavMenu() {
  const ctx = useContext(NavMenuContext);
  if (!ctx) {
    throw new Error('useNavMenu must be used within a NavMenuProvider');
  }
  return ctx.items;
}

// Items for the storefront left sidebar: the "Sidebar" menu when one is
// assigned, otherwise the header menu.
export function useSidebarMenu() {
  const ctx = useContext(NavMenuContext);
  if (!ctx) {
    throw new Error('useSidebarMenu must be used within a NavMenuProvider');
  }
  return ctx.sidebarItems?.length ? ctx.sidebarItems : ctx.items;
}
