import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AxiosError } from "axios";
import { userService } from "../services/user.service";
import { User } from "../types/user/User";
import { Alert } from "../components/ui/Alert";

export function UserDetailPage() {
  const { id } = useParams();

  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setError("");
        setIsLoading(true);

        const response = await userService.getById(Number(id));
        setUser(response.data.user);
      } catch (error) {
        const axiosError = error as AxiosError<{ message: string }>;

        setError(
          axiosError.response?.data?.message ||
            "Something went wrong while fetching user",
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  if (isLoading) {
    return <p className="text-slate-500">Loading user...</p>;
  }

  if (error) {
    return <Alert message={error} />;
  }

  if (!user) {
    return <Alert message="User not found" />;
  }

  const formatDate = (date?: string) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("es-ES", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  };

  return (
    <section>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">{user.name}</h1>
          <p className="mt-1 text-slate-500">User details</p>
        </div>

        <div className="flex gap-3">
          <Link
            to="/users"
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Back
          </Link>

          <Link
            to={`/users/${user.id}/edit`}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
          >
            Edit
          </Link>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <p className="text-sm text-slate-500">ID</p>
            <p className="font-medium text-slate-800">{user.id}</p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Status</p>
            <p className="font-medium text-slate-800">
              {user.isActive ? "Active" : "Inactive"}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Email</p>
            <p className="font-medium text-slate-800">{user.email}</p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Created At</p>
            <p className="font-medium text-slate-800">
              {formatDate(user.createdAt)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
