import { FormEvent, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AxiosError } from "axios";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { Alert } from "../components/ui/Alert";
import { userService } from "../services/user.service";

export function EditUserPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    isActive: true,
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await userService.getById(Number(id));
        const user = response.data.user;

        setForm({
          name: user.name,
          email: user.email,
          password: "",
          isActive: user.isActive,
        });
      } catch (error) {
        const axiosError = error as AxiosError<{ message: string }>;

        setError(
          axiosError.response?.data?.message ||
            "Something went wrong while fetching user",
        );
      } finally {
        setIsFetching(false);
      }
    };

    fetchUser();
  }, [id]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    setError("");
    setSuccess("");
    setIsLoading(true);

    try {
      const payload = {
        name: form.name,
        email: form.email,
        isActive: form.isActive,
        ...(form.password ? { password: form.password } : {}),
      };

      await userService.update(Number(id), payload);

      setSuccess("User updated successfully");

      setTimeout(() => {
        navigate(`/users/${id}`);
      }, 900);
    } catch (error) {
      const axiosError = error as AxiosError<{ message: string }>;

      setError(
        axiosError.response?.data?.message ||
          "Something went wrong while updating user",
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (isFetching) {
    return <p className="text-slate-500">Loading user...</p>;
  }

  return (
    <section>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Edit User</h1>
          <p className="mt-1 text-slate-500">Update user information.</p>
        </div>

        <Link
          to={`/users/${id}`}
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
            label="Name"
            name="name"
            value={form.name}
            onChange={handleChange}
          />

          <Input
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
          />

          <Input
            label="New password"
            name="password"
            type="password"
            placeholder="Leave empty to keep current password"
            value={form.password}
            onChange={handleChange}
          />

          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              name="isActive"
              checked={form.isActive}
              onChange={handleChange}
              className="h-4 w-4 rounded border-slate-300"
            />
            Active user
          </label>

          <Button type="submit" isLoading={isLoading}>
            Save changes
          </Button>
        </form>
      </div>
    </section>
  );
}
