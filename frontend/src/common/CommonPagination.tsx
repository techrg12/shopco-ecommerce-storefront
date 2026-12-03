import { ArrowLeft, ArrowRight } from "lucide-react"
import type { PaginationProps } from "../types/Common"
import CustomButton from "./CustomButton"

// Shows every page when there are few, otherwise first, last and the pages around the current one.
const getPageItems = (page: number, totalPages: number): (number | "gap")[] => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, index) => index + 1)
    const pages = new Set([1, totalPages, page - 1, page, page + 1])
    const visible = [...pages].filter((item) => item >= 1 && item <= totalPages).sort((a, b) => a - b)
    return visible.flatMap((item, index) => (index > 0 && item - visible[index - 1] > 1 ? ["gap" as const, item] : [item]))
}

const CommonPagination = ({ page, totalPages, onPageChange }: PaginationProps) => {
    if (totalPages <= 1) return null

    return (
        <nav aria-label="Pagination" className="mt-14 flex items-center justify-between gap-4 border-t border-line pt-6">
            <CustomButton
                title={<><ArrowLeft className="size-4" /> <span className="hidden sm:inline">Previous</span></>}
                type="button"
                onClick={() => onPageChange(page - 1)}
                disabled={page === 1}
                ariaLabel="Previous page"
                className="btn btn-outline btn-sm"
            />
            <div className="flex items-center gap-1">
                {getPageItems(page, totalPages).map((item, index) => item === "gap"
                    ? <span key={`gap-${index}`} className="px-1 text-muted">…</span>
                    : (
                        <CustomButton
                            key={item}
                            title={item.toString()}
                            type="button"
                            onClick={() => onPageChange(item)}
                            ariaLabel={`Page ${item}`}
                            className={`size-10 rounded-full text-sm font-medium tabular-nums transition-all ${page === item
                                ? "bg-ink text-white"
                                : "text-muted hover:bg-mist hover:text-ink"
                                }`}
                        />
                    ))}
            </div>
            <CustomButton
                title={<><span className="hidden sm:inline">Next</span> <ArrowRight className="size-4" /></>}
                type="button"
                onClick={() => onPageChange(page + 1)}
                disabled={page === totalPages}
                ariaLabel="Next page"
                className="btn btn-outline btn-sm"
            />
        </nav>
    )
}

export default CommonPagination
