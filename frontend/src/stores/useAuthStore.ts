import { create } from "zustand";
import type { AuthState } from "../types/Auth";
import { devtools, persist } from "zustand/middleware"

export const useAuthStore = create<AuthState>()(
    devtools(
        persist(
            (set) => ({
                //state inital value
                isAuthenticated: false,
                token: null,
                user: null,

                //setAuth action
                setAuth: (user, token) => set(() => ({
                    user: user,
                    token: token,
                    isAuthenticated: true
                })),

                //logout action
                logOut: () => set(() => ({
                    user: null,
                    token: null,
                    isAuthenticated: false
                }))
            }),
            {
                name: "auth_storage", //storage name
            }
        )
    )
)