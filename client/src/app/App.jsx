import { Routes, Route } from "react-router-dom";

import Header from "../components/Header";
import ProtectedRoute from "../components/ProtectedRoute";

import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import ShopPage from "../pages/ShopPage";
import PlanDetailPage from "../pages/PlanDetailPage";
import PlanFormPage from "../pages/PlanFormPage";
import CabinetPage from "../pages/CabinetPage";
import AdminPage from "../pages/AdminPage";

function App() {
    return (
        <>
            <Header />

            <main className="container">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/shop" element={<ShopPage />} />
                    <Route path="/detail/:id" element={<PlanDetailPage />} />

                    <Route
                        path="/cabinet"
                        element={
                            <ProtectedRoute>
                                <CabinetPage />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/admin"
                        element={
                            <ProtectedRoute requiredRole="admin">
                                <AdminPage />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/add"
                        element={
                            <ProtectedRoute requiredRole="admin">
                                <PlanFormPage />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/edit/:id"
                        element={
                            <ProtectedRoute requiredRole="admin">
                                <PlanFormPage />
                            </ProtectedRoute>
                        }
                    />
                </Routes>
            </main>
        </>
    );
}

export default App;