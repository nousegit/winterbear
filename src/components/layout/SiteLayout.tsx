import { useEffect, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { Check, X } from "lucide-react";
import { useUiStore } from "../../store/uiStore";
import { AnnouncementBar } from "../navigation/AnnouncementBar";
import { Navbar } from "../navigation/Navbar";
import { CartDrawer } from "./CartDrawer";
import { Footer } from "./Footer";
import { QuickViewDialog } from "../product/QuickViewDialog";

interface SiteLayoutProps {
  children: ReactNode;
}

export function SiteLayout({ children }: SiteLayoutProps) {
  const { pathname, hash } = useLocation();
  const toast = useUiStore((state) => state.toast);
  const clearToast = useUiStore((state) => state.clearToast);
  const openCartDrawer = useUiStore((state) => state.openCartDrawer);

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const scrollAttempt = () => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          return true;
        }
        return false;
      };
      if (!scrollAttempt()) {
        const timer = setTimeout(scrollAttempt, 80);
        return () => clearTimeout(timer);
      }
    } else {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [pathname, hash]);

  return (
    <div className="min-h-dvh flex flex-col bg-[#F8F7F4] text-[#292722]">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <AnnouncementBar />
      <Navbar />

      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>

      <Footer />

      <QuickViewDialog />
      <CartDrawer />

      {/* Centralized Polite Live Region Toast */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="fixed bottom-4 sm:bottom-5 left-3 right-3 sm:left-auto sm:right-5 z-50 pointer-events-none flex justify-end"
      >
        {toast && (
          <div className="pointer-events-auto flex items-center gap-3 bg-[#292722] text-[#F8F7F4] border border-[#9380A7]/50 px-4 py-3 shadow-xl w-full sm:w-auto sm:max-w-md">
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#9380A7] text-[#F8F7F4] shrink-0">
              <Check size={12} aria-hidden="true" />
            </span>
            <p className="m-0 text-xs sm:text-sm leading-snug flex-1">
              {toast.text}
            </p>
            {toast.text.toLowerCase().includes("bag") && (
              <button
                type="button"
                onClick={() => {
                  clearToast();
                  openCartDrawer();
                }}
                className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#E8E1EE] underline underline-offset-4 shrink-0 cursor-pointer py-1"
              >
                View Bag
              </button>
            )}
            <button
              type="button"
              onClick={clearToast}
              aria-label="Dismiss notification"
              className="text-[#C8C2B8] hover:text-[#F8F7F4] p-1.5 shrink-0 cursor-pointer"
            >
              <X size={14} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
