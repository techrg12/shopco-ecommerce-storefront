import { createContext } from "react";

interface UserContextType {
    userName: string;
}

export const UserContext = createContext<UserContextType | null>(null);

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
    const userName = "Rohit";

    return (
        <UserContext.Provider value={{ userName }}>
            {children}
        </UserContext.Provider>
    )
}
