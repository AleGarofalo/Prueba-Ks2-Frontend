import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AxiosError } from "axios";
import { Alert } from "../components/ui/Alert";
import { ConfirmModal } from "../components/ui/ConfirmModel";
import { House, HouseStatus } from "../types/House/House";
import { houseService } from "../services/house.service";

export function HousesPage() {
  const [houses, setHouses] = useState<House[]>([]);
  const [status, setStatus] = useState<HouseStatus | "all">("all");
  const [houseToDelete, setHouseToDelete] = useState<House | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const fetchHouses = async () => {
    try {
      setError("");
      setIsLoading(true);

      const response = await houseService.getAll(
        status === "all" ? undefined : status,
      );

      setHouses(response.data.houses);
    } catch (error) {
      const axiosError = error as AxiosError<{ message: string }>;

      setError(
        axiosError.response?.data?.message ||
          "Something went wrong while fetching houses",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!houseToDelete) return;

    try {
      await houseService.remove(houseToDelete.id);

      setHouses((prev) =>
        prev.filter((house) => house.id !== houseToDelete.id),
      );

      setHouseToDelete(null);
    } catch (error) {
      const axiosError = error as AxiosError<{ message: string }>;

      setError(
        axiosError.response?.data?.message ||
          "Something went wrong while deleting house",
      );
    }
  };

  useEffect(() => {
    fetchHouses();
  }, [status]);

  return (
    <section>
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">House Sales</h1>
          <p className="mt-1 text-slate-500">
            Manage registered real estate sales.
          </p>
        </div>

        <Link
          to="/houses/create"
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
        >
          Add House Sale
        </Link>
      </div>

      <div className="mb-6 flex items-center gap-3">
        <label className="text-sm font-medium text-slate-700">Filter:</label>

        <select
          value={status}
          onChange={(event) =>
            setStatus(event.target.value as HouseStatus | "all")
          }
          className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm outline-none focus:border-slate-800"
        >
          <option value="all">All</option>
          <option value="available">Available</option>
          <option value="sold">Sold</option>
        </select>
      </div>

      {error && <Alert message={error} />}

      <div className="mt-6 overflow-hidden rounded-2xl bg-white shadow">
        {isLoading ? (
          <p className="p-6 text-slate-500">Loading houses...</p>
        ) : houses.length === 0 ? (
          <p className="p-6 text-slate-500">No houses found.</p>
        ) : (
          <table className="w-full border-collapse text-left">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                  ID
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                  Address
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                  Price
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                  Status
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                  Seller
                </th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-slate-600">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {houses.map((house) => (
                <tr key={house.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {house.id}
                  </td>

                  <td className="px-6 py-4 text-sm font-medium text-slate-800">
                    {house.address}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    ${Number(house.price).toLocaleString()}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        house.status === "available"
                          ? "bg-green-50 text-green-700"
                          : "bg-blue-50 text-blue-700"
                      }`}
                    >
                      {house.status}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {house.seller?.name || `User #${house.sellerId}`}
                  </td>

                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Link
                        to={`/houses/${house.id}`}
                        className="rounded-lg bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700 hover:bg-slate-200"
                      >
                        View
                      </Link>

                      <Link
                        to={`/houses/${house.id}/edit`}
                        className="rounded-lg bg-amber-50 px-3 py-1 text-sm font-medium text-amber-700 hover:bg-amber-100"
                      >
                        Edit
                      </Link>

                      <button
                        onClick={() => setHouseToDelete(house)}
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
        isOpen={Boolean(houseToDelete)}
        title="Delete house sale"
        message={`Are you sure you want to delete "${houseToDelete?.address}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={handleDelete}
        onCancel={() => setHouseToDelete(null)}
      />
    </section>
  );
}
