import { createContext, useState } from "react";
import { login, register } from "./auth/services/auth.api";

export const AuthContext = createContext();

export function AuthProvider ({children}){
    const [user, setuser] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleLogin = async( username, password ) => {
        setLoading(true);
        try {
            const response = await login(username, password);
            setuser(response.user);
            return response;
        } 
        catch (error) {
            console.error(error);
            throw error;
        }
        finally{
            setLoading(false);
        }
    }

    const handleRegister = async( username, email, password ) => {
        setLoading(true);
        try {
            const response = await register(username, email, password);
            setuser(response.user);
            return response;
        } catch (error) {
            console.error(error);
            throw error;
        }
        finally{
            setLoading(false);
        }
    }

    return(
        <AuthContext.Provider value={{ user, loading, handleLogin, handleRegister}}>
            {children}
        </AuthContext.Provider>
    )
}