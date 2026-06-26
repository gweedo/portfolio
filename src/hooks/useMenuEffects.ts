import { useEffect } from 'react';
import type { RefObject } from 'react';
import { DESKTOP_BP } from '../utils/tokens';

export interface MenuAdapter {
  setScrollLock(open: boolean): void;
  focusFirstLink(): void;
}

export const domAdapter: MenuAdapter = {
  setScrollLock(open) {
    document.body.style.overflow = open ? 'hidden' : '';
    document.body.style.position = open ? 'fixed' : '';
    document.body.style.width = open ? '100%' : '';
  },
  focusFirstLink() {
    document.querySelector<HTMLAnchorElement>('#at-mobile-menu a')?.focus();
  },
};


export function useMenuEffects(
  open: boolean,
  setOpen: (open: boolean) => void,
  navRef: RefObject<HTMLElement | null>,
  burgerRef: RefObject<HTMLButtonElement | null>,
  adapter: MenuAdapter = domAdapter,
) {
  useEffect(() => {
    if (!open) {
      adapter.setScrollLock(false);
      return;
    }
    adapter.setScrollLock(true);
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    const onPointer = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      adapter.setScrollLock(false);
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  useEffect(() => {
    if (open) adapter.focusFirstLink();
    else burgerRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth > DESKTOP_BP && open) setOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [open]);
}
