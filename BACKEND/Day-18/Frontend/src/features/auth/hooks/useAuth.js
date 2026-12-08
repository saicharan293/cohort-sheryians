import { useContext } from "react";
import { AuthContext } from "../auth.context";


// HOOKS
export function useAuth(){
    const context = useContext(AuthContext);

    return context;
}