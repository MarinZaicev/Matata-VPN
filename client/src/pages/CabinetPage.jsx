import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { deposit, getProfile } from "../services/userService";
import ErrorMessage from "../components/ErrorMessage";

function CabinetPage() {
    const { user } = useAuth();

    const [profile, setProfile] = useState(null);
    const [amount, setAmount] = useState("");
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    async function loadProfile() {
        try {
            const data = await getProfile();
            setProfile(data);
        } catch {
            setError("Не удалось загрузить профиль");
        }
    }

    useEffect(() => {
        loadProfile();
    }, []);

    async function handleDeposit(event) {
        event.preventDefault();

        try {
            setError("");
            setMessage("");

            const data = await deposit(amount);

            setProfile(data);
            setAmount("");
            setMessage("Баланс успешно пополнен");
        } catch (error) {
            setError(error.response?.data?.message || "Ошибка пополнения");
        }
    }

    if (!profile) {
        return <p>Загрузка личного кабинета...</p>;
    }

    return (
        <section>
            <h1>Личный кабинет</h1>

            <div className="card">
                <p><b>Пользователь:</b> {user.username}</p>
                <p><b>Роль:</b> {user.role}</p>
                <p><b>Баланс:</b> {profile.balance} ₽</p>

                {profile.vpnActive ? (
                    <>
                        <p><b>Статус VPN:</b> активен</p>
                        <p><b>Текущий тариф:</b> {profile.activePlan?.name}</p>
                    </>
                ) : (
                    <>
                        <p><b>Статус VPN:</b> не активен</p>
                        <p><b>Текущий тариф:</b> отсутствует</p>
                        <Link to="/shop" className="button">Выбрать тариф</Link>
                    </>
                )}
            </div>

            <div className="card" style={{ marginTop: "20px" }}>
                <h2>Пополнение баланса</h2>

                <form onSubmit={handleDeposit} className="form">
                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="Сумма пополнения"
                    />

                    <button type="submit">Пополнить баланс</button>
                </form>

                {message && <p>{message}</p>}
                {error && <ErrorMessage message={error} />}
            </div>
        </section>
    );
}

export default CabinetPage;
