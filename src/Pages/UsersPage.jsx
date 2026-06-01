import UsersList from "../Components/UsersList";
import AddUserButton from "../Components/AddUserButton";
import { useContext } from "react";
import { AuthContext } from "../Context/AuthContext.jsx";

const UsersPage = () => {
    const { user } = useContext(AuthContext)

    return (
        <div className="p-4">
            <div className="mb-4 text-sm text-gray-600">
                Usuarioa: <span className="font-medium">{user?.email}</span> | Role:{' '}
                <span className="font-medium">{user?.role}</span>
            </div>
            <AddUserButton />
            <UsersList />
        </div>
    );
}

export default UsersPage;