import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { Props } from "../types/Common";

const queryClient = new QueryClient();

export default function QueryProvider({ children }: Props) {
    return (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    )
}