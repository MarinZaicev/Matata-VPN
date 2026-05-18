import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Header() {
    const { user, logout } = useAuth();

    return (
        <header className="header">
            <Link to="/" className="logo">
                Matata VPN
            </Link>

            <nav>
                <Link to="/">Главная</Link>
                <Link to="/shop">Магазин</Link>

                {user && (
                    <Link to="/cabinet">
                        Личный кабинет
                    </Link>
                )}

                {user?.role === "admin" && (
                    <Link to="/admin">
                        Админ-панель
                    </Link>
                )}

                {!user ? (
                    <>
                        <Link to="/login">Вход</Link>
                        <Link to="/register">Регистрация</Link>
                    </>
                ) : (
                    <button onClick={logout}>
                        Выйти
                    </button>
                )}
            </nav>
        </header>
    );
}

export default Header;
