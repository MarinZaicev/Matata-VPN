import { Link } from "react-router-dom";

function HomePage() {
    return (
        <section className="hero">
            <h1>Matata VPN</h1>

            <p>
                Веб-приложение для управления VPN-сервисом "Matata VPN".
            </p>

            <div className="actions center">
                <Link to="/shop" className="button">
                    Перейти в магазин тарифов
                </Link>

                <Link to="/login" className="button">
                    Войти в аккаунт
                </Link>
            </div>
        </section>
    );
}

export default HomePage;
