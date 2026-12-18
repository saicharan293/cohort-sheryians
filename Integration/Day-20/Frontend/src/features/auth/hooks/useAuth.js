import { useContext } from "react"
import { AuthContext } from "../auth.context"
import { login, register } from "../services/auth.api";

export const useAuth = () => {
    const context = useContext(AuthContext);

    const { user, setUser, loading, setLoading } = context;

    const handleLogin = async (username, password) => {
        setLoading(true);
        
        const res = await login(username, password);
        setUser(res.data);
        setLoading(false);
    }

    const handleRegister = async(username, email, password) => {
        setLoading(true);
        const res = await register(username, email, password);
        setUser(res.data);
        setLoading(false);
    }

    return { user, loading, handleLogin, handleRegister };
}