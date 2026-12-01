"use client";

import { createContext, useContext, useEffect, useState } from "react";

type WishlistContextType = {
    ids: Array<string | number>;
    isSaved: (id: string | number) => boolean;
    toggle: (id: string | number) => void;
};

const WishlistContext = createContext<WishlistContextType | null>(null);
const STORAGE_KEY = "sportic-wishlist";

export const WishlistProvider = ({ children }: { children: React.ReactNode }) => {
    const [ids, setIds] = useState<Array<string | number>>([]);

    useEffect(() => {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) setIds(JSON.parse(raw));
        } catch {
            /* ignore */
        }
    }, []);

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
        } catch {
            /* ignore */
        }
    }, [ids]);

    const isSaved = (id: string | number) => ids.some((entry) => String(entry) === String(id));

    const toggle = (id: string | number) => {
        setIds((prev) =>
            prev.some((entry) => String(entry) === String(id))
                ? prev.filter((entry) => String(entry) !== String(id))
                : [...prev, id],
        );
    };

    return (
        <WishlistContext.Provider value={{ ids, isSaved, toggle }}>
            {children}
        </WishlistContext.Provider>
    );
};

export const useWishlist = () => {
    const context = useContext(WishlistContext);
    if (!context) throw new Error("useWishlist must be used within WishlistProvider");
    return context;
};
