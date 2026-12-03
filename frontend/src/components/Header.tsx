import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Heart, LogOut, Menu, Package, Search, ShoppingBag, UserRound, X } from "lucide-react";
import { toast } from "sonner";
import ThemeToggle from "../common/ThemeToggle";
import { useAuthStore } from "../stores/useAuthStore";
import { useWishlistStore } from "../stores/useWishlistStore";
import CustomInput from "../common/CustomInput";
import Container from "../common/Container";
import useCartStore from "../stores/CartStore";
import { useEffect, useRef, useState } from "react";
import { useProducts } from "../hooks/useProducts";
import type { Product } from "../types/Products";

const shopMenu = [
  {
    title: "Tops",
    to: "/shop",
    links: [
      { label: "T-Shirts", to: "/shop?category=t-shirts" },
      { label: "Shirts", to: "/shop?category=shirts" },
      { label: "Hoodies", to: "/shop?category=hoodies" },
    ],
  },
  {
    title: "Bottoms",
    to: "/shop",
    links: [
      { label: "Jeans", to: "/shop?category=jeans" },
      { label: "Shorts", to: "/shop?category=shorts" },
    ],
  },
  {
    title: "Shop by style",
    to: "/shop",
    links: [
      { label: "Casual", to: "/shop?style=casual" },
      { label: "Formal", to: "/shop?style=formal" },
      { label: "Party", to: "/shop?style=party" },
      { label: "Gym", to: "/shop?style=gym" },
    ],
  },
];

const navLinks = [
  { label: "Under $50", to: "/shop?max=50&sort=price-low" },
  { label: "New Arrivals", to: "/newarrivals" },
  { label: "Brands", to: "/brands" },
  { label: "Contact Us", to: "/contact" },
];

const MAX_SEARCH_SUGGESTIONS = 6;

const navLinkClass = "whitespace-nowrap rounded-full px-3.5 py-2 text-sm text-ink-soft transition-colors hover:bg-mist hover:text-ink";

const Header = () => {
  const { data } = useProducts();
  const location = useLocation();
  const timerRef = useRef<number | undefined>(undefined);
  const navigate = useNavigate();
  const cartItems = useCartStore((state) => state.cartItem);
  const wishlistCount = useWishlistStore((state) => state.ids.length);
  const { user, isAuthenticated, logOut } = useAuthStore((state) => state);
  const [searchQuery, setSearchQuery] = useState<Product[]>([]);
  const [searchText, setSearchText] = useState("");
  const [isAnnouncementVisible, setIsAnnouncementVisible] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsMobileSearchOpen(false);
    setSearchQuery([]);
  }, [location.pathname, location.search]);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => e.key === "Escape" && setSearchQuery([]);
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const submitSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const query = searchText.trim();
    if (!query) return;
    window.clearTimeout(timerRef.current);
    setSearchQuery([]);
    navigate(`/shop?q=${encodeURIComponent(query)}`);
  };

  const handleLogout = () => {
    logOut();
    toast.success("You've been signed out");
  };

  const onHandleSearch = (value: string) => {
    setSearchText(value);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = window.setTimeout(() => {
      if (!value.trim()) {
        setSearchQuery([]);
        return;
      }

      if (!data) return;
      const words = value.toLowerCase().trim().split(/\s+/);
      const searchProducts = data.filter((items) => {
        const haystack = [items.title, items.category, items.dressStyle].join(" ").toLowerCase();
        return words.every((word) => haystack.includes(word));
      });
      setSearchQuery(searchProducts);
    }, 250);
  };

  const searchField = (
    <form role="search" onSubmit={submitSearch} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setSearchQuery([])} className="relative w-full">
      <CustomInput
        className="h-11 w-full rounded-full border border-transparent bg-mist pr-4 pl-11 text-sm transition-all placeholder:text-muted hover:border-line focus:border-ink focus:bg-white focus:ring-4 focus:ring-ink/5 focus:outline-none"
        name="search"
        type="search"
        placeholder="Search for products..."
        hasPreIcon={true}
        value={searchText}
        onChange={(e) => onHandleSearch(e.target.value)}
      />
      <AnimatePresence>
        {searchQuery.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="absolute top-full right-0 left-0 z-50 mt-2 max-h-96 overflow-y-auto rounded-2xl border border-line bg-white p-2 shadow-float"
          >
            <p className="eyebrow px-3 pt-2 pb-1">{searchQuery.length} results</p>
            {searchQuery.slice(0, MAX_SEARCH_SUGGESTIONS).map((items) => (
              <Link
                key={items.id}
                to={`/product/${items.id}`}
                className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-mist"
              >
                <img src={items.image} alt="" className="size-12 rounded-lg bg-mist object-cover" />
                <span className="flex-1 truncate text-sm font-medium">{items.title}</span>
                <span className="text-sm text-muted tabular-nums">${items.price}</span>
              </Link>
            ))}
            <button type="submit" className="mt-1 flex w-full items-center justify-center gap-1.5 rounded-xl border-t border-line px-3 pt-3 pb-2 text-sm font-medium transition-colors hover:text-muted">
              See all {searchQuery.length} results <ArrowRight className="size-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );

  return (
    <>
      {isAnnouncementVisible && (
        <div className="relative bg-ink text-white">
          <Container className="flex h-10 items-center justify-center">
            <p className="text-center text-xs md:text-[13px]">
              <span className="text-white/70">Use code <span className="font-semibold text-white">WELCOME20</span> for 20% off your first order.</span>{" "}
              <Link to="/register" className="font-medium underline-offset-4 hover:underline">
                Sign up now
              </Link>
            </p>
            <button
              type="button"
              onClick={() => setIsAnnouncementVisible(false)}
              className="absolute right-3 hidden size-7 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white md:inline-flex"
              aria-label="Dismiss announcement"
            >
              <X className="size-4" />
            </button>
          </Container>
        </div>
      )}

      <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/80 backdrop-blur-xl backdrop-saturate-150">
        <Container className="flex h-[72px] items-center gap-4 lg:gap-8">
          <button
            type="button"
            className="btn-icon -ml-2 lg:hidden"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="size-5" />
          </button>

          <Link to="/" className="font-display text-[26px] font-extrabold tracking-[-0.04em] text-ink md:text-[28px]">
            SHOP.CO
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden lg:block" aria-label="Main">
            <ul className="flex items-center">
              <li className="group relative">
                <Link to="/shop" className={`${navLinkClass} inline-flex items-center gap-1`}>
                  Shop
                  <ChevronDown className="size-3.5 transition-transform duration-200 group-hover:rotate-180" />
                </Link>
                <div className="invisible absolute top-full left-0 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <div className="grid w-[640px] grid-cols-[1fr_1fr_1fr_190px] gap-6 rounded-3xl border border-line bg-white p-6 shadow-float">
                    {shopMenu.map((section) => (
                      <div key={section.title}>
                        <Link to={section.to} className="mb-3 block text-sm font-semibold text-ink hover:underline">
                          {section.title}
                        </Link>
                        <ul className="space-y-2">
                          {section.links.map((link) => (
                            <li key={link.to}>
                              <Link to={link.to} className="text-sm text-muted transition-colors hover:text-ink">
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <Link
                      to="/newarrivals"
                      className="group/promo flex flex-col justify-between rounded-2xl bg-ink p-4 text-white"
                    >
                      <span className="eyebrow text-white/60">New season</span>
                      <span className="font-display text-xl leading-tight font-bold">
                        Fresh drops every week
                        <ArrowRight className="mt-2 size-4 transition-transform group-hover/promo:translate-x-1" />
                      </span>
                    </Link>
                  </div>
                </div>
              </li>
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className={navLinkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto hidden w-full max-w-md xl:block">{searchField}</div>

          <div className="ml-auto flex items-center gap-1 xl:ml-0">
            <button
              type="button"
              className="btn-icon xl:hidden"
              onClick={() => setIsMobileSearchOpen((open) => !open)}
              aria-label="Search"
              aria-expanded={isMobileSearchOpen}
            >
              <Search className="size-5" />
            </button>

            <ThemeToggle className="btn-icon hidden sm:inline-flex" />

            <Link to="/wishlist" className="btn-icon relative hidden sm:inline-flex" aria-label={`Wishlist, ${wishlistCount} items`}>
              <Heart className="size-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-0.5 right-0.5 flex min-w-[18px] items-center justify-center rounded-full bg-ink px-1 text-[10px] leading-[18px] font-semibold text-white tabular-nums ring-2 ring-paper">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link to="/cart" className="btn-icon relative" aria-label={`Cart, ${cartItems.length} items`}>
              <ShoppingBag className="size-5" />
              {cartItems.length > 0 && (
                <span className="absolute top-0.5 right-0.5 flex min-w-[18px] items-center justify-center rounded-full bg-accent px-1 text-[10px] leading-[18px] font-semibold text-snow tabular-nums ring-2 ring-paper">
                  {cartItems.length}
                </span>
              )}
            </Link>

            <div className="group relative">
              <button type="button" className="btn-icon" aria-label="Account" aria-haspopup="true">
                <UserRound className="size-5" />
              </button>
              <div className="invisible absolute top-full right-0 pt-2 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                <div className="w-60 rounded-2xl border border-line bg-white p-2 shadow-float">
                  {isAuthenticated && user ? (
                    <>
                      <div className="px-3 pt-2 pb-3">
                        <p className="truncate text-sm font-semibold">{user.first_name} {user.last_name}</p>
                        <p className="truncate text-[13px] text-muted">{user.email}</p>
                      </div>
                      <div className="border-t border-line pt-1">
                        <Link to="/account" className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-mist"><UserRound className="size-4" /> My account</Link>
                        <Link to="/account?tab=orders" className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-mist"><Package className="size-4" /> Orders</Link>
                        <Link to="/wishlist" className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-mist"><Heart className="size-4" /> Wishlist</Link>
                        <button type="button" onClick={handleLogout} className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-accent transition-colors hover:bg-accent-soft"><LogOut className="size-4" /> Log out</button>
                      </div>
                    </>
                  ) : (
                    <>
                      <p className="px-3 pt-2 pb-3 text-[13px] text-muted">Welcome to SHOP.CO</p>
                      <Link to="/login" className="btn btn-primary btn-sm w-full">
                        Sign In
                      </Link>
                      <Link to="/register" className="mt-1 block rounded-xl px-3 py-2.5 text-center text-sm transition-colors hover:bg-mist">
                        Create an account
                      </Link>
                      <div className="mt-1 border-t border-line pt-1">
                        <Link to="/account?tab=orders" className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-mist"><Package className="size-4" /> Orders</Link>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Container>

        <AnimatePresence initial={false}>
          {isMobileSearchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="xl:hidden"
            >
              <Container className="pb-4">{searchField}</Container>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.aside
              className="absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col bg-paper shadow-float"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              aria-label="Mobile menu"
            >
              <div className="flex h-[72px] items-center justify-between border-b border-line px-5">
                <span className="font-display text-2xl font-extrabold tracking-[-0.04em]">SHOP.CO</span>
                <button type="button" className="btn-icon -mr-2" onClick={() => setIsMobileMenuOpen(false)} aria-label="Close menu">
                  <X className="size-5" />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto px-5 py-6" aria-label="Mobile">
                <Link to="/shop" className="flex items-center justify-between py-3 font-display text-2xl font-bold">
                  Shop all <ArrowRight className="size-5" />
                </Link>
                <div className="mt-2 mb-4 space-y-4 rounded-2xl bg-mist p-4">
                  {shopMenu.map((section) => (
                    <div key={section.title}>
                      <Link to={section.to} className="text-sm font-semibold">
                        {section.title}
                      </Link>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {section.links.map((link) => (
                          <Link key={link.to} to={link.to} className="chip">
                            {link.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                {navLinks.map((link) => (
                  <Link key={link.to} to={link.to} className="flex items-center justify-between border-b border-line py-4 text-lg font-medium">
                    {link.label}
                    <ArrowRight className="size-4 text-muted" />
                  </Link>
                ))}
                <Link to="/wishlist" className="flex items-center justify-between border-b border-line py-4 text-lg font-medium">
                  <span className="flex items-center gap-2">Wishlist {wishlistCount > 0 && <span className="chip py-0.5 tabular-nums">{wishlistCount}</span>}</span>
                  <Heart className="size-4 text-muted" />
                </Link>
                <Link to="/account" className="flex items-center justify-between border-b border-line py-4 text-lg font-medium">
                  My account
                  <UserRound className="size-4 text-muted" />
                </Link>
                <div className="flex items-center justify-between py-4 text-lg font-medium">
                  Appearance
                  <ThemeToggle className="btn-icon -mr-2 border border-line" />
                </div>
              </nav>
              <div className="grid grid-cols-2 gap-3 border-t border-line p-5">
                {isAuthenticated ? (
                  <button type="button" onClick={handleLogout} className="btn btn-outline col-span-2">
                    <LogOut className="size-4" /> Log out
                  </button>
                ) : (
                  <>
                    <Link to="/login" className="btn btn-outline">Sign In</Link>
                    <Link to="/register" className="btn btn-primary">Register</Link>
                  </>
                )}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
