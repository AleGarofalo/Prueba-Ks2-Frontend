import { Link, Outlet, useNavigate } from "react-router-dom";

export function MainLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b bg-white shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link to="/dashboard" className="text-xl font-bold text-slate-800">
            Real Estate Management
          </Link>

          <nav className="flex items-center gap-4">
            <Link
              className="text-sm font-medium text-slate-600 hover:text-slate-900"
              to="/dashboard"
            >
              Dashboard
            </Link>

            <Link
              className="text-sm font-medium text-slate-600 hover:text-slate-900"
              to="/users"
            >
              Users
            </Link>

            <Link
              className="text-sm font-medium text-slate-600 hover:text-slate-900"
              to="/houses"
            >
              Houses
            </Link>

            <button
              onClick={handleLogout}
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
            >
              Logout
            </button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
}
