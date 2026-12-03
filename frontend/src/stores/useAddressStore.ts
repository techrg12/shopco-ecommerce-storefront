import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AddressState } from "../types/Common";

export const useAddressStore = create<AddressState>()(
    persist(
        (set) => ({
            addresses: [],
            defaultAddressId: null,
            addAddress: (address) => set((state) => {
                const id = crypto.randomUUID();
                return {
                    addresses: [...state.addresses, { ...address, id }],
                    defaultAddressId: state.defaultAddressId ?? id,
                };
            }),
            removeAddress: (id) => set((state) => {
                const addresses = state.addresses.filter((address) => address.id !== id);
                const defaultAddressId = state.defaultAddressId === id ? addresses[0]?.id ?? null : state.defaultAddressId;
                return { addresses, defaultAddressId };
            }),
            setDefaultAddress: (id) => set({ defaultAddressId: id }),
        }),
        { name: "address_storage" }
    )
)
