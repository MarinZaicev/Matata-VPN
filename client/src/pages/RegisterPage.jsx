import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import ErrorMessage from "../components/ErrorMessage";

function RegisterPage() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const { register } = useAuth();
    const navigate = useNavigate();

    async function handleSubmit(event) {
        event.preventDefault();

        try {
            setError("");
            await register(username, password);
            navigate("/cabinet");
        } catch (error) {
            setError(error.response?.data?.message || "Ошибка регистрации");
        }
    }

    return (
        <section>
            <h1>Регистрация</h1>

            <form onSubmit={handleSubmit} className="form">
                <input
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Логин"
                />

                <input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Пароль"
                    type="password"
                />

                {error && <ErrorMessage message={error} />}

                <button type="submit">Зарегистрироваться</button>
            </form>
        </section>
    );
}

export default RegisterPage;
