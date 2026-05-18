import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deletePlan, getPlans } from "../services/planService";
import PlanCard from "../components/PlanCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function AdminPage() {
    const [plans, setPlans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    async function loadPlans() {
        try {
            const data = await getPlans();
            setPlans(data);
        } catch {
            setError("Ошибка загрузки тарифов");
        } finally {
            setLoading(false);
        }
    }

    async function handleDelete(id) {
        try {
            await deletePlan(id);
            setPlans(plans.filter((plan) => plan.id !== id));
        } catch {
            setError("Ошибка удаления тарифа");
        }
    }

    useEffect(() => {
        loadPlans();
    }, []);

    if (loading) {
        return <Loader />;
    }

    return (
        <section>
            <h1>Админ-панель</h1>
            <p>
                Здесь администратор управляет тарифами VPN-сервиса:
                добавляет, редактирует и удаляет тарифные планы.
            </p>

            <Link to="/add" className="button">
                Добавить тариф
            </Link>

            {error && <ErrorMessage message={error} />}

            <div className="grid">
                {plans.map((plan) => (
                    <PlanCard
                        key={plan.id}
                        plan={plan}
                        isAdmin={true}
                        onDelete={handleDelete}
                    />
                ))}
            </div>
        </section>
    );
}

export default AdminPage;
