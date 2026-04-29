import { FormEvent, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AxiosError } from "axios";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { Alert } from "../components/ui/Alert";
import { houseService } from "../services/house.service";
import { userService } from "../services/user.service";
import { User } from "../types/user/User";
import { HouseStatus } from "../types/House/House";

export function EditHousePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [users, setUsers] = useState<User[]>([]);

  const [form, setForm] = useState({
    address: "",
    price: "",
    status: "available" as HouseStatus,
    sellerId: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [houseResponse, usersResponse] = await Promise.all([
          houseService.getById(Number(id)),
          userService.getAll(),
        ]);

        const house = houseResponse.data.house;

        setForm({
          address: house.address,
          price: String(house.price),
          status: house.status,
          sellerId: String(house.sellerId),
        });

        setUsers(usersResponse.data.users);
      } catch (error) {
        const axiosError = error as AxiosError<{ message: string }>;

        setError(
          axiosError.response?.data?.message ||
            "Something went wrong while fetching house sale",
        );
      } finally {
        setIsFetching(false);
      }
    };

    fetchData();
  }, [id]);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    setError("");
    setSuccess("");
    setIsLoading(true);

    try {
      await houseService.update(Number(id), {
        address: form.address,
        price: Number(form.price),
        status: form.status,
        sellerId: Number(form.sellerId),
      });

      setSuccess("House sale updated successfully");

      setTimeout(() => {
        navigate(`/houses/${id}`);
      }, 900);
    } catch (error) {
      const axiosError = error as AxiosError<{ message: string }>;

      setError(
        axiosError.response?.data?.message ||
          "Something went wrong while updating house sale",
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (isFetching) {
    return <p className="text-slate-500">Loading house sale...</p>;
  }

  return (
    <section>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Edit House Sale</h1>
          <p className="mt-1 text-slate-500">Update house sale information.</p>
        </div>

        <Link
          to={`/houses/${id}`}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Back
        </Link>
      </div>

      <div className="max-w-xl rounded-2xl bg-white p-6 shadow">
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <Alert message={error} />}
          {success && <Alert message={success} type="success" />}

          <Input
            label="Address"
            name="address"
            value={form.address}
            onChange={handleChange}
          />

          <Input
            label="Price"
            name="price"
            type="number"
            value={form.price}
            onChange={handleChange}
          />

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Status
            </label>

            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 outline-none focus:border-slate-800"
            >
              <option value="available">Available</option>
              <option value="sold">Sold</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Seller
            </label>

            <select
              name="sellerId"
              value={form.sellerId}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 outline-none focus:border-slate-800"
            >
              <option value="">Select seller</option>

              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name} - {user.email}
                </option>
              ))}
            </select>
          </div>

          <Button type="submit" isLoading={isLoading}>
            Save changes
          </Button>
        </form>
      </div>
    </section>
  );
}
