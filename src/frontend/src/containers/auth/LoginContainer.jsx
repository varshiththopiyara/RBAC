import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import axiosInstance from "@/services/axiosInstance";
import { useAuth } from "@/context/AuthContext";
import { ROLE_HOME } from "@/constants/roles";
import LoginPage from "@/pages/auth/LoginPage";

export default function LoginContainer() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [values, setValues] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!values.email || !values.password) {
      setError("Email and password are required");
      return;
    }
    setLoading(true);
    try {
      const { data: res } = await axiosInstance.post("/auth/login", {
        email: values.email,
        password: values.password,
      });
      signIn(res);
      toast.success(res.message);
      if (res.mustChangePassword) {
        navigate("/change-password", { replace: true });
      } else {
        navigate(location.state?.from?.pathname ?? ROLE_HOME[res.user.role], { replace: true });
      }
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <LoginPage
      values={values}
      error={error}
      loading={loading}
      onChange={handleChange}
      onSubmit={handleSubmit}
    />
  );
}
