import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Theme = "light" | "dark";
type FontSize = "normal" | "large" | "xlarge";

type AppState = {
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;
  fontSize: FontSize;
  setFontSize: (s: FontSize) => void;
  highContrast: boolean;
  setHighContrast: (b: boolean) => void;
  walletBalance: number;
  addToWallet: (n: number) => void;
  cart: { id: string; name: string; price: number; qty: number; image: string }[];
  addToCart: (item: { id: string; name: string; price: number; image: string }) => void;
  updateCart: (id: string, qty: number) => void;
  clearCart: () => void;
  rewardPoints: number;
  user: { name: string; email: string; phone: string; avatar: string; tier: string };
};

const Ctx = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [fontSize, setFontSize] = useState<FontSize>("normal");
  const [highContrast, setHighContrast] = useState(false);
  const [walletBalance, setWalletBalance] = useState(2_450_000);
  const [cart, setCart] = useState<AppState["cart"]>([]);
  const [rewardPoints] = useState(3420);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.classList.toggle("a11y-large", fontSize === "large");
    root.classList.toggle("a11y-xlarge", fontSize === "xlarge");
    root.classList.toggle("a11y-high-contrast", highContrast);
  }, [theme, fontSize, highContrast]);

  const value: AppState = {
    theme,
    setTheme,
    toggleTheme: () => setTheme((t) => (t === "light" ? "dark" : "light")),
    fontSize,
    setFontSize,
    highContrast,
    setHighContrast,
    walletBalance,
    addToWallet: (n) => setWalletBalance((b) => b + n),
    cart,
    addToCart: (item) =>
      setCart((c) => {
        const existing = c.find((i) => i.id === item.id);
        if (existing) return c.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
        return [...c, { ...item, qty: 1 }];
      }),
    updateCart: (id, qty) =>
      setCart((c) => (qty <= 0 ? c.filter((i) => i.id !== id) : c.map((i) => (i.id === id ? { ...i, qty } : i)))),
    clearCart: () => setCart([]),
    rewardPoints,
    user: {
      name: "Alex Rivera",
      email: "alex.rivera@universalride.app",
      phone: "+62 812 3456 7890",
      avatar: "🧑‍💼",
      tier: "Gold",
    },
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useApp must be used within AppProvider");
  return v;
}
