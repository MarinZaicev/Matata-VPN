import { Link } from "react-router-dom";

function PlanCard({ plan, onDelete, isAdmin }) {
    return (
        <div className="card">
            <h3>{plan.name}</h3>

            <p>{plan.description}</p>

            <p>
                <b>Цена:</b> {plan.price} ₽
            </p>

            <p>
                <b>Срок:</b> {plan.durationDays} дней
            </p>

            <p>
                <b>Скорость:</b> {plan.speedLimit}
            </p>

            <p>
                <b>Устройств:</b> {plan.devices}
            </p>

            <div className="actions">
                <Link to={`/detail/${plan.id}`}>
                    Подробнее
                </Link>

                {isAdmin && (
                    <>
                        <Link to={`/edit/${plan.id}`}>
                            Редактировать
                        </Link>

                        <button onClick={() => onDelete(plan.id)}>
                            Удалить
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}

export default PlanCard;
