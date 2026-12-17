import { useState } from "react";
import { toast } from "sonner";
import axiosInstance from "@/services/axiosInstance";
import CreateHRPage from "@/pages/admin/CreateHRPage";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY = { name: "", email: "" };

export default function CreateHRContainer() {
  const [values, setValues] = useState(EMPTY);
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [created, setCreated] = useState(null); // { name, email, temporaryPassword }
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = {};
    if (!values.name.trim()) errors.name = "Name is required";
    if (!values.email.trim()) errors.email = "Email is required";
    else if (!EMAIL_RE.test(values.email)) errors.email = "Enter a valid email address";
    setFieldErrors(errors);
    if (Object.keys(errors).length) return;

    setLoading(true);
    try {
      const { data: res } = await axiosInstance.post("/admin/hr/create", {
        name: values.name.trim(),
        email: values.email.trim(),
      });
      setCreated({
        name: res.data.name,
        email: res.data.email,
        temporaryPassword: res.data.temporaryPassword,
      });
      setCopied(false);
      setValues(EMPTY);
      toast.success(res?.message || "HR account created successfully");
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || "Failed to create HR account");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!created) return;
    try {
      await navigator.clipboard.writeText(`Email: ${created.email}\nTemporary password: ${created.temporaryPassword}`);
      setCopied(true);
      toast.success("Credentials copied to clipboard");
    } catch {
      toast.error("Could not copy to clipboard");
    }
  };

  return (
    <CreateHRPage
      values={values}
      fieldErrors={fieldErrors}
      error={error}
      loading={loading}
      created={created}
      copied={copied}
      onChange={handleChange}
      onSubmit={handleSubmit}
      onCopy={handleCopy}
      onDismissCreated={() => setCreated(null)}
    />
  );
}
