import { useEffect, useState } from "react";
import { AxiosError } from "axios";
import { userService } from "../services/user.service";
import { houseService } from "../services/house.service";
import { Alert } from "../components/ui/Alert";

export function DashboardPage() {
  const [stats, setStats] = useState({
    users: 0,
    houseSales: 0,
    availableHouses: 0,
  });

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setError("");
        setIsLoading(true);

        const [usersResponse, housesResponse, availableHousesResponse] =
          await Promise.all([
            userService.getAll(),
            houseService.getAll(),
            houseService.getAll("available"),
          ]);

        setStats({
          users: usersResponse.results,
          houseSales: housesResponse.results,
          availableHouses: availableHousesResponse.results,
        });
      } catch (error) {
        const axiosError = error as AxiosError<{ message: string }>;

        setError(
          axiosError.response?.data?.message ||
            "Something went wrong while fetching dashboard data",
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <section>
      <h1 className="text-3xl font-bold text-slate-800">Dashboard</h1>
      <p className="mt-2 text-slate-500">
        Welcome to the real estate management system.
      </p>

      {error && (
        <div className="mt-6">
          <Alert message={error} />
        </div>
      )}

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl bg-white p-6 shadow">
          <p className="text-sm text-slate-500">Users</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-800">
            {isLoading ? "..." : stats.users}
          </h2>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow">
          <p className="text-sm text-slate-500">House Sales</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-800">
            {isLoading ? "..." : stats.houseSales}
          </h2>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow">
          <p className="text-sm text-slate-500">Available Houses</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-800">
            {isLoading ? "..." : stats.availableHouses}
          </h2>
        </div>
      </div>
    </section>
  );
}
