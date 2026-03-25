"use client";
import * as React from "react";
import type { SortDir, SortKey } from "@/types/useSort";

export function useSort<T>(
    items: T[],
    getName: (x: T) => string,
    getDept: (x: T) => string
) {
    const [sortKey, setSortKey] = React.useState<SortKey>("name");
    const [sortDir, setSortDir] = React.useState<SortDir>("asc");

    const sorted = React.useMemo(() => {
        const copy = [...items];
        const dir = sortDir === "asc" ? 1 : -1;

        copy.sort((a, b) => {
            const av = (sortKey === "name" ? getName(a) : getDept(a)).toLowerCase();
            const bv = (sortKey === "name" ? getName(b) : getDept(b)).toLowerCase();
            return av.localeCompare(bv) * dir;
        });

        return copy;
    } , [items, sortKey, sortDir, getName, getDept]);

    const toggleSort = React.useCallback((key: SortKey) => {
        setSortKey((prevKey) => {
            if (prevKey !== key) return key;
            return prevKey;
        });

        setSortDir((prevDir) => (prevDir === "asc" ? "desc" : "asc"));
    }, []);
    return { sorted, sortKey, sortDir, toggleSort };
}