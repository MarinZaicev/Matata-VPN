import { useEffect, useState } from "react";
import { getPlans } from "../services/planService";
import PlanCard from "../components/PlanCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function ShopPage() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPlans() {
      try {
        const data = await getPlans();
        setPlans(data);
      } catch {
        setError("Не удалось загрузить тарифы");
      } finally {
        setLoading(false);
      }
    }

    loadPlans();
  }, []);

  if (loading) return <Loader />;

  return (
    <section>
      <h1>Магазин VPN-тарифов</h1>

      {error && <ErrorMessage message={error} />}

      <div className="grid">
        {plans.map((plan) => (
          <PlanCard key={plan.id} plan={plan} />
        ))}
      </div>
    </section>
  );
}

export default ShopPage;