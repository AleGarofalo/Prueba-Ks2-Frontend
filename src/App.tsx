import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { PrivateRoute } from "./routes/PrivateRoute";
import { MainLayout } from "./layouts/MainLayout";
import { LoginPage } from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";
import { DashboardPage } from "./pages/DashboardPage";
import { UsersPage } from "./pages/UsersPage";
import { UserDetailPage } from "./pages/UserDetailPage";
import { EditUserPage } from "./pages/EditUserPage";
import { HousesPage } from "./pages/HousesPage";
import { HouseDetailPage } from "./pages/HouseDetailPage";
import { CreateHousePage } from "./pages/CreateHousePage";
import { EditHousePage } from "./pages/EditHousePage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route element={<PrivateRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />

            <Route path="/users" element={<UsersPage />} />
            <Route path="/users/:id" element={<UserDetailPage />} />
            <Route path="/users/:id/edit" element={<EditUserPage />} />

            <Route path="/houses" element={<HousesPage />} />
            <Route path="/houses/create" element={<CreateHousePage />} />
            <Route path="/houses/:id" element={<HouseDetailPage />} />
            <Route path="/houses/:id/edit" element={<EditHousePage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
