import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import axiosInstance from "@/services/axiosInstance";
import { useAuth } from "@/context/AuthContext";
import { ROLE_HOME } from "@/constants/roles";
import ChangePasswordPage from "@/pages/auth/ChangePasswordPage";

const EMPTY = { currentPassword: "", newPassword: "", confirmPassword: "" };

const validate = ({ currentPassword, newPassword, confirmPassword }) => {
  const errors = {};
  if (!currentPassword) errors.currentPassword = "Current password is required";
  if (!newPassword) errors.newPassword = "New password is required";
  else if (newPassword.length < 8) errors.newPassword = "New password must be at least 8 characters long";
  else if (newPassword === currentPassword) errors.newPassword = "New password must be different from current password";
  if (confirmPassword !== newPassword) errors.confirmPassword = "Passwords do not match";
  return errors;
};

export default function ChangePasswordContainer() {
  const { user, mustChangePassword, markPasswordChanged } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState(EMPTY);
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validate(values);
    setFieldErrors(errors);
    if (Object.keys(errors).length) return;

    setLoading(true);
    try {
      const { data: res } = await axiosInstance.patch("/auth/change-password", {
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
      });
      toast.success(res.message);
      setValues(EMPTY);
      if (mustChangePassword) {
        markPasswordChanged();
        navigate(ROLE_HOME[user.role], { replace: true });
      }
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || "Failed to change password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ChangePasswordPage
      values={values}
      fieldErrors={fieldErrors}
      error={error}
      loading={loading}
      isTemporary={mustChangePassword}
      onChange={handleChange}
      onSubmit={handleSubmit}
    />
  );
}
