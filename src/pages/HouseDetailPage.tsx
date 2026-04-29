import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AxiosError } from "axios";
import { Alert } from "../components/ui/Alert";
import { House } from "../types/House/House";
import { houseService } from "../services/house.service";

export function HouseDetailPage() {
  const { id } = useParams();

  const [house, setHouse] = useState<House | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchHouse = async () => {
      try {
        setError("");
        setIsLoading(true);

        const response = await houseService.getById(Number(id));
        setHouse(response.data.house);
      } catch (error) {
        const axiosError = error as AxiosError<{ message: string }>;

        setError(
          axiosError.response?.data?.message ||
            "Something went wrong while fetching house",
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchHouse();
  }, [id]);

  if (isLoading) {
    return <p className="text-slate-500">Loading house...</p>;
  }

  if (error) {
    return <Alert message={error} />;
  }

  if (!house) {
    return <Alert message="House sale not found" />;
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
          <h1 className="text-3xl font-bold text-slate-800">
            House Sale #{house.id}
          </h1>
          <p className="mt-1 text-slate-500">House sale details</p>
        </div>

        <div className="flex gap-3">
          <Link
            to="/houses"
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Back
          </Link>

          <Link
            to={`/houses/${house.id}/edit`}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
          >
            Edit
          </Link>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <p className="text-sm text-slate-500">Address</p>
            <p className="font-medium text-slate-800">{house.address}</p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Price</p>
            <p className="font-medium text-slate-800">
              ${Number(house.price).toLocaleString()}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Status</p>
            <p className="font-medium capitalize text-slate-800">
              {house.status}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Seller</p>
            <p className="font-medium text-slate-800">
              {house.seller?.name || `User #${house.sellerId}`}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Seller Email</p>
            <p className="font-medium text-slate-800">
              {house.seller?.email || "-"}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Created At</p>
            <p className="font-medium text-slate-800">
              {formatDate(house.createdAt)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
