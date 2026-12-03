import { useContext } from "react";
import { AuthContext } from "../auth.context";
import { login, register, logout } from "../services/auth.api";



export const useAuth = () => {

    const context = useContext(AuthContext)
    const { user, setUser, loading } = context


    const handleLogin = async ({ email, password }) => {
        const data = await login({ email, password })
        setUser(data.user)
    }

    const handleRegister = async ({ username, email, password }) => {
        const data = await register({ username, email, password })
        setUser(data.user)
    }

    const handleLogout = async () => {
        await logout()
        setUser(null)
    }

    return { user, loading, handleRegister, handleLogin, handleLogout }
}