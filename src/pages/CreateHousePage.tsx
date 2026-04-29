import { FormEvent, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AxiosError } from "axios";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { Alert } from "../components/ui/Alert";
import { houseService } from "../services/house.service";
import { userService } from "../services/user.service";
import { User } from "../types/user/User";
import { HouseStatus } from "../types/House/House";

export function CreateHousePage() {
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
  const [isFetchingUsers, setIsFetchingUsers] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await userService.getAll();
        setUsers(response.data.users);
      } catch (error) {
        const axiosError = error as AxiosError<{ message: string }>;

        setError(
          axiosError.response?.data?.message ||
            "Something went wrong while fetching users",
        );
      } finally {
        setIsFetchingUsers(false);
      }
    };

    fetchUsers();
  }, []);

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
      await houseService.create({
        address: form.address,
        price: Number(form.price),
        status: form.status,
        sellerId: Number(form.sellerId),
      });

      setSuccess("House sale created successfully");

      setTimeout(() => {
        navigate("/houses");
      }, 900);
    } catch (error) {
      const axiosError = error as AxiosError<{ message: string }>;

      setError(
        axiosError.response?.data?.message ||
          "Something went wrong while creating house sale",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Add House Sale</h1>
          <p className="mt-1 text-slate-500">
            Register a new real estate sale.
          </p>
        </div>

        <Link
          to="/houses"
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
            placeholder="Av. Principal, Caracas"
          />

          <Input
            label="Price"
            name="price"
            type="number"
            value={form.price}
            onChange={handleChange}
            placeholder="85000"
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
              disabled={isFetchingUsers}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 outline-none focus:border-slate-800 disabled:bg-slate-100"
            >
              <option value="">
                {isFetchingUsers ? "Loading users..." : "Select seller"}
              </option>

              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name} - {user.email}
                </option>
              ))}
            </select>
          </div>

          <Button type="submit" isLoading={isLoading}>
            Create house sale
          </Button>
        </form>
      </div>
    </section>
  );
}
