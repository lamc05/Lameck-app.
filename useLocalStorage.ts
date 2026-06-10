import { useState, useEffect } from "react";

export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((prev: T) => T)) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  const setValue = (value: T | ((prev: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue];
}

export function useRecentlyViewed(maxItems: number = 20) {
  const [recentlyViewed, setRecentlyViewed] = useLocalStorage<string[]>("recentlyViewed", []);

  const addToRecent = (groupId: string) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((id) => id !== groupId);
      return [groupId, ...filtered].slice(0, maxItems);
    });
  };

  return { recentlyViewed, addToRecent };
}

export function useFavorites() {
  const [favorites, setFavorites] = useLocalStorage<string[]>("favorites", []);

  const toggleFavorite = (groupId: string) => {
    setFavorites((prev) => {
      if (prev.includes(groupId)) {
        return prev.filter((id) => id !== groupId);
      }
      return [...prev, groupId];
    });
  };

  const isFavorite = (groupId: string) => favorites.includes(groupId);

  return { favorites, toggleFavorite, isFavorite };
}

export function useTheme() {
  const [theme, setTheme] = useLocalStorage<"light" | "dark">("theme", "light");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === "light" ? "dark" : "light"));

  return { theme, toggleTheme };
}
