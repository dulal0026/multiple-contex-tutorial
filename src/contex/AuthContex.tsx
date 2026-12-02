"use client"


import { createContext,
    useContext,
    useState,
    useEffect,
    type ReactNode
 } from "react"

 import type { User } from "@/types/user"


 interface AuthContextType {
    user: User | null
    isAuthenticated: boolean,
    isLoading: boolean
    login: (email: string, password:string) => boolean
    logout: () => void
 }

 const AuthContex = 
 createContext<AuthContextType | undefined>(undefined)

 export function AuthProvider({
    children
 }:{
    children: ReactNode
 }) {
    const [user, setUser] = useState<User | null>(null) 
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
     try {
      const savedUser = localStorage.getItem("user");

      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    } catch {
      localStorage.removeItem("user");
    } finally {
      setIsLoading(false);
    }
    },[])
    
    const login = (
        email: string,
        password: string
    ): boolean => {
        if (
            email === "admin@gmail.com" &&
            password === "123456"
        ) {
            const loggedInUser: User = {
                id: 1,
                name: "admin",
                email: email,
                role: "admin"
            }
            setUser(loggedInUser)
            localStorage.setItem(
                "user",
                JSON.stringify(loggedInUser)
            )
            return true

        }
        return false
    }

    const logout = () => {
        setUser(null)
        localStorage.removeItem("user")
    }

    const isAuthenticated = user != null

    return (
        <AuthContex.Provider
        value={{
            user,
            isAuthenticated,
            isLoading,
            login,
            logout
        }}>
            {children}
        </AuthContex.Provider>
    )
}

export function useAuth() {
    const contex = useContext(AuthContex)

    if (contex === undefined) {
        throw new Error("useAuth must be used within AuthProvider")
    }
    return contex
}