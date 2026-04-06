import React,{ createContext, useContext, useState } from "react"


const Auth = createContext()

const AuthContext = ({ children }) => {

    const [isAuth, setIsAuth] = useState(false)
    const [user, setUser] = React.useState({})

    React.useEffect(() => {
        const user = JSON.parse(localStorage.getItem("user"))
        if (user) {
            setIsAuth(true)
            setUser(user)
        } else {
            setIsAuth(false)
            setUser({})
        }
    }, [])

    const handleLogout = () => {
        setIsAuth(false)
        setUser({})
        localStorage.removeItem("user")
    }

    return (
        <Auth.Provider value={{ isAuth, setIsAuth, user, setUser , handleLogout }}>
            {children}
        </Auth.Provider>
    )
}

export default AuthContext

export const useAuthContext = () => useContext(Auth)