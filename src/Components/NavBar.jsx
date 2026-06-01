
import { Link, useNavigate } from "@tanstack/react-router"
import { useContext } from "react"
import { AuthContext } from "../Context/AuthContext"

const NavBar = () => {
    const { user, logout } = useContext(AuthContext)
    const navigate = useNavigate()

    const handleLogout = () => {
        logout()
        navigate({ to: '/login' })
    }

    return (
        <nav className="bg-gray-800 text-white px-6 py-4 flex justify-between items-center shadow">
            <Link to="/" className="text-lg font-medium hover:text-gray-300">
            Home
            </Link>
            <div className="flex gap-4 items-center">
                {user && (
                    <Link to="/libraries" className="text-lg font-medium hover:text-gray-300">
                        Bibliotecas
                    </Link>
                )}
                <Link to="/users" className="text-lg font-medium hover:text-gray-300">
                    Users
                </Link>
                {!user ? (
                    <Link to="/login" className="text-lg font-medium hover:text-gray-300">
                        Login
                    </Link>
                ) : (
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="text-lg font-medium hover:text-gray-300"
                    >
                        Logout
                    </button>
                )}
            </div>
        </nav>
    )
}

export default NavBar;