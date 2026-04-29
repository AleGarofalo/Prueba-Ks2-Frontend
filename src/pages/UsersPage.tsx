import { useEffect, useState } from "react";
import { AxiosError } from "axios";
import { userService } from "../services/user.service";
import { User } from "../types/user/User";
import { Alert } from "../components/ui/Alert";
import { Link } from "react-router-dom";
import { ConfirmModal } from "../components/ui/ConfirmModel";

export function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);

  const fetchUsers = async () => {
    try {
      setError("");
      setIsLoading(true);

      const response = await userService.getAll();
      setUsers(response.data.users);
    } catch (error) {
      const axiosError = error as AxiosError<{ message: string }>;

      setError(
        axiosError.response?.data?.message ||
          "Something went wrong while fetching users",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!userToDelete) return;

    try {
      await userService.remove(userToDelete.id);
      setUsers((prev) => prev.filter((user) => user.id !== userToDelete.id));
      setUserToDelete(null);
    } catch (error) {
      const axiosError = error as AxiosError<{ message: string }>;

      setError(
        axiosError.response?.data?.message ||
          "Something went wrong while deleting user",
      );
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <section>
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Users</h1>
          <p className="mt-1 text-slate-500">
            Manage registered users in the system.
          </p>
        </div>

        <Link
          to="/register"
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
        >
          Add User
        </Link>
      </div>

      {error && <Alert message={error} />}

      <div className="mt-6 overflow-hidden rounded-2xl bg-white shadow">
        {isLoading ? (
          <p className="p-6 text-slate-500">Loading users...</p>
        ) : users.length === 0 ? (
          <p className="p-6 text-slate-500">No users found.</p>
        ) : (
          <table className="w-full border-collapse text-left">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                  ID
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                  Name
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                  Email
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                  Status
                </th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-slate-600">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {user.id}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-800">
                    {user.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {user.email}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        user.isActive
                          ? "bg-green-50 text-green-700"
                          : "bg-red-50 text-red-700"
                      }`}
                    >
                      {user.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Link
                        to={`/users/${user.id}`}
                        className="rounded-lg bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700 hover:bg-slate-200"
                      >
                        View
                      </Link>

                      <Link
                        to={`/users/${user.id}/edit`}
                        className="rounded-lg bg-amber-50 px-3 py-1 text-sm font-medium text-amber-700 hover:bg-amber-100"
                      >
                        Edit
                      </Link>

                      <button
                        onClick={() => setUserToDelete(user)}
                        className="rounded-lg bg-red-50 px-3 py-1 text-sm font-medium text-red-700 hover:bg-red-100"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <ConfirmModal
        isOpen={Boolean(userToDelete)}
        title="Delete user"
        message={`Are you sure you want to delete ${userToDelete?.name}? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={handleDelete}
        onCancel={() => setUserToDelete(null)}
      />
    </section>
  );
}
