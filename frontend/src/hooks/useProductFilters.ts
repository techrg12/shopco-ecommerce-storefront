import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import type { ProductFilters, SortOption } from "../types/Products";
import { SORT_OPTIONS } from "../utils/productFilters";

type ListKey = "colors" | "sizes";
type SingleKey = "q" | "category" | "style" | "sort";

const readList = (params: URLSearchParams, key: ListKey) =>
    params.get(key)?.split(",").filter(Boolean) ?? [];

const readNumber = (params: URLSearchParams, key: string) => {
    const value = params.get(key);
    return value === null || value === "" || Number.isNaN(Number(value)) ? null : Number(value);
};

const isSortOption = (value: string | null): value is SortOption =>
    SORT_OPTIONS.some((option) => option.value === value);

// Keeps every shop filter in the URL so results can be shared and survive a refresh.
export const useProductFilters = (defaultSort: SortOption = "popular") => {
    const [searchParams, setSearchParams] = useSearchParams();

    const filters: ProductFilters = useMemo(() => {
        const sort = searchParams.get("sort");
        return {
            query: searchParams.get("q")?.trim() ?? "",
            category: searchParams.get("category") ?? "",
            style: searchParams.get("style") ?? "",
            colors: readList(searchParams, "colors"),
            sizes: readList(searchParams, "sizes"),
            minPrice: readNumber(searchParams, "min"),
            maxPrice: readNumber(searchParams, "max"),
            sort: isSortOption(sort) ? sort : defaultSort,
            page: readNumber(searchParams, "page") ?? 1,
        };
    }, [searchParams, defaultSort]);

    const updateParams = useCallback((update: (params: URLSearchParams) => void, keepPage = false) => {
        setSearchParams((current) => {
            const next = new URLSearchParams(current);
            update(next);
            if (!keepPage) next.delete("page");
            return next;
        }, { preventScrollReset: true });
    }, [setSearchParams]);

    const setSingle = useCallback((key: SingleKey, value: string) => {
        updateParams((params) => {
            if (value) params.set(key, value);
            else params.delete(key);
        });
    }, [updateParams]);

    const toggleListValue = useCallback((key: ListKey, value: string) => {
        updateParams((params) => {
            const current = readList(params, key);
            const next = current.includes(value) ? current.filter((item) => item !== value) : [...current, value];
            if (next.length) params.set(key, next.join(","));
            else params.delete(key);
        });
    }, [updateParams]);

    const setPriceRange = useCallback((min: number | null, max: number | null) => {
        updateParams((params) => {
            if (min) params.set("min", String(min));
            else params.delete("min");
            if (max !== null) params.set("max", String(max));
            else params.delete("max");
        });
    }, [updateParams]);

    const setPage = useCallback((page: number) => {
        updateParams((params) => {
            if (page > 1) params.set("page", String(page));
            else params.delete("page");
        }, true);
    }, [updateParams]);

    const clearFilters = useCallback(() => {
        updateParams((params) => {
            ["category", "style", "colors", "sizes", "min", "max", "q"].forEach((key) => params.delete(key));
        });
    }, [updateParams]);

    const activeFilterCount =
        Number(Boolean(filters.query)) + Number(Boolean(filters.category)) + Number(Boolean(filters.style)) +
        filters.colors.length + filters.sizes.length +
        Number(filters.minPrice !== null || filters.maxPrice !== null);

    return { filters, setSingle, toggleListValue, setPriceRange, setPage, clearFilters, activeFilterCount };
};
