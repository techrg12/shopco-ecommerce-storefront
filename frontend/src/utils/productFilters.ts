import type { Product, ProductFilters, SortOption } from "../types/Products";

export const SORT_OPTIONS: { value: SortOption, label: string }[] = [
    { value: "popular", label: "Most Popular" },
    { value: "newest", label: "Newest First" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "rating", label: "Top Rated" },
];

export const toSlug = (value: string) =>
    value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Colours travel in the URL without the leading "#".
export const toColorParam = (hex: string) => hex.replace("#", "").toUpperCase();

const matchesQuery = (product: Product, query: string) => {
    if (!query) return true;
    const haystack = [product.title, product.category, product.dressStyle].join(" ").toLowerCase();
    return query.toLowerCase().split(/\s+/).every((word) => haystack.includes(word));
};

export const filterProducts = (products: Product[], filters: ProductFilters) =>
    products.filter((product) => {
        if (!matchesQuery(product, filters.query)) return false;
        if (filters.category && toSlug(product.category ?? "") !== filters.category) return false;
        if (filters.style && toSlug(product.dressStyle ?? "") !== filters.style) return false;
        if (filters.minPrice !== null && product.price < filters.minPrice) return false;
        if (filters.maxPrice !== null && product.price > filters.maxPrice) return false;
        if (filters.colors.length && !product.colors?.some((color) => filters.colors.includes(toColorParam(color)))) return false;
        if (filters.sizes.length && !product.sizes?.some((size) => filters.sizes.includes(toSlug(size)))) return false;
        return true;
    });

export const sortProducts = (products: Product[], sort: SortOption) => {
    const sorted = [...products];
    switch (sort) {
        case "newest":
            return sorted.sort((a, b) => b.id - a.id);
        case "price-low":
            return sorted.sort((a, b) => a.price - b.price);
        case "price-high":
            return sorted.sort((a, b) => b.price - a.price);
        case "rating":
            return sorted.sort((a, b) => b.rating - a.rating);
        default:
            return sorted;
    }
};

export const paginate = <T,>(items: T[], page: number, pageSize: number) => {
    const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
    const currentPage = Math.min(Math.max(1, page), totalPages);
    return {
        pageItems: items.slice((currentPage - 1) * pageSize, currentPage * pageSize),
        totalPages,
        currentPage,
    };
};

export const getPriceCeiling = (products: Product[]) =>
    Math.ceil(Math.max(0, ...products.map((product) => product.price)) / 10) * 10;
