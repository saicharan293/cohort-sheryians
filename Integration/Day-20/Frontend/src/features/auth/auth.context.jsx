import { useState } from "react";
import { Children } from "react";
import { createContext } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({Children}) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);

    return(
        <AuthContext.Provider value={{user, loading, setUser, setLoading}}>
            {Children}
        </AuthContext.Provider>
    )
}