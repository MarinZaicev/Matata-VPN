import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getPlanById } from "../services/planService";
import { buyPlan } from "../services/userService";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function PlanDetailPage() {
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [plan, setPlan] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        async function loadPlan() {
            try {
                const data = await getPlanById(id);
                setPlan(data);
            } catch {
                setError("Тариф не найден");
            } finally {
                setLoading(false);
            }
        }

        loadPlan();
    }, [id]);

    async function handleBuy() {
        if (!user) {
            navigate("/login");
            return;
        }

        try {
            setError("");
            setMessage("");

            await buyPlan(plan.id);

            setMessage("Тариф успешно куплен. VPN активирован.");

            setTimeout(() => {
                navigate("/cabinet");
            }, 1000);
        } catch (error) {
            setError(error.response?.data?.message || "Ошибка покупки тарифа");
        }
    }

    if (loading) return <Loader />;

    if (error && !plan) return <ErrorMessage message={error} />;

    return (
        <section className="card">
            <h1>{plan.name}</h1>
            <p>{plan.description}</p>
            <p><b>Цена:</b> {plan.price} ₽</p>
            <p><b>Срок действия:</b> {plan.durationDays} дней</p>
            <p><b>Скорость:</b> {plan.speedLimit}</p>
            <p><b>Количество устройств:</b> {plan.devices}</p>

            <button onClick={handleBuy}>Купить тариф</button>

            {!user && (
                <p>
                    Для покупки необходимо <Link to="/login">войти</Link>.
                </p>
            )}

            {message && <p>{message}</p>}
            {error && <ErrorMessage message={error} />}
        </section>
    );
}

export default PlanDetailPage;
