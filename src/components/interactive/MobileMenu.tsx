import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const links = [
  { label: "Layanan", href: "#layanan" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Proses", href: "#proses" },
  { label: "Harga", href: "#harga" },
  { label: "FAQ", href: "#faq" },
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  // tutup otomatis kalau layar membesar ke desktop
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => desktop.matches && setOpen(false);
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return;

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    const timer = window.setTimeout(
      () => panelRef.current?.querySelector("a")?.focus(),
      80,
    );

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;

      // fokus berputar di antara tombol menu dan isi panel
      const items: HTMLElement[] = [
        buttonRef.current!,
        ...Array.from(panelRef.current!.querySelectorAll("a")),
      ];
      const index = items.indexOf(document.activeElement as HTMLElement);
      const next =
        (index + (e.shiftKey ? -1 : 1) + items.length) % items.length;
      e.preventDefault();
      items[next].focus();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      root.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const close = () => setOpen(false);

  const item = `transition-[opacity,transform] duration-300 ease-out motion-reduce:!delay-0 ${
    open ? "translate-y-0 opacity-100" : "-translate-y-[8px] opacity-0"
  }`;
  const delay = (i: number) => ({
    transitionDelay: open ? `${80 + i * 40}ms` : "0ms",
  });

  const bar =
    "absolute left-0 h-[2px] w-[18px] rounded-full bg-current transition-all duration-300 ease-out";

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="glass flex h-[44px] w-[44px] items-center justify-center rounded-full transition-transform active:scale-[0.95] lg:hidden"
        aria-label={open ? "Tutup menu" : "Buka menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
      >
        <span aria-hidden="true" className="relative block h-[14px] w-[18px]">
          <span
            className={`${bar} ${open ? "top-[6px] rotate-45" : "top-0"}`}
          />
          <span
            className={`${bar} top-[6px] ${open ? "scale-x-0 opacity-0" : ""}`}
          />
          <span
            className={`${bar} ${open ? "top-[6px] -rotate-45" : "top-[12px]"}`}
          />
        </span>
      </button>

      {mounted &&
        createPortal(
          <div className="lg:hidden">
            <div
              aria-hidden="true"
              onClick={close}
              className={`fixed inset-0 z-40 bg-black/20 backdrop-blur-[2px] transition-opacity duration-300 ${
                open ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            />

            <div
              id="mobile-menu"
              ref={panelRef}
              className={`fixed inset-x-[20px] top-[92px] z-[45] origin-top-right rounded-[24px] text-[var(--text)] transition-[opacity,transform,visibility] md:inset-x-[32px] ${
                open
                  ? "visible translate-y-0 scale-100 opacity-100 duration-300 ease-out"
                  : "invisible -translate-y-[12px] scale-95 opacity-0 duration-200 ease-in"
              }`}
            >
              {/* kaca sebagai layer belakang, supaya tidak menimpa posisi fixed panel */}
              <div aria-hidden="true" className="absolute inset-0 -z-10">
                <div className="liquid-glass h-full w-full rounded-[24px]" />
              </div>

              <div className="max-h-[calc(100dvh-112px)] overflow-y-auto p-[12px]">
                <nav aria-label="Menu mobile">
                  <ul>
                    {links.map((link, i) => (
                      <li key={link.href} className={item} style={delay(i)}>
                        <a
                          href={link.href}
                          onClick={close}
                          className="flex h-[52px] items-center rounded-[14px] px-[16px] text-[17px] font-medium transition-colors hover:bg-primary/10 active:bg-primary/15"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div
                  className={`mt-[8px] border-t border-[var(--border)] pt-[12px] ${item}`}
                  style={delay(links.length)}
                >
                  <a
                    href="https://wa.me/6289506027877"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={close}
                    className="btn-glass btn-primary flex h-[48px] items-center justify-center text-[15px] font-semibold"
                  >
                    Konsultasi Gratis
                  </a>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
