import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import axiosInstance from "@/services/axiosInstance";
import { useEmployeeResignations } from "@/context/EmployeeResignationsContext";
import { tomorrowISO } from "@/lib/format";
import SubmitResignationPage from "@/pages/employee/SubmitResignationPage";

const validate = ({ reason, proposedExitDate }) => {
  const errors = {};
  if (!reason.trim()) errors.reason = "Please tell us why you're resigning";
  if (!proposedExitDate) errors.proposedExitDate = "Pick your proposed last working day";
  else if (new Date(proposedExitDate) <= new Date()) errors.proposedExitDate = "Proposed exit date must be in the future";
  return errors;
};

export default function SubmitResignationContainer() {
  const navigate = useNavigate();
  const [values, setValues] = useState({ reason: "", proposedExitDate: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  // The backend allows only one pending request at a time; check up front
  const { resignations, loading: checking, refetch } = useEmployeeResignations();
  const pendingRequest = resignations.find((r) => r.status === "pending") ?? null;
  const approvedRequest = resignations.find((r)=>r.status === "approved")??null;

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

    setSubmitting(true);
    try {
      const { data: res } = await axiosInstance.post("/resignations", {
        reason: values.reason.trim(),
        proposedExitDate: values.proposedExitDate,
      });
      toast.success(res.message);
      refetch();
      navigate("/employee");
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to submit resignation");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SubmitResignationPage
      values={values}
      fieldErrors={fieldErrors}
      error={error}
      submitting={submitting}
      checking={checking}
      pendingRequest={pendingRequest}
      approvedRequest={approvedRequest}
      minDate={tomorrowISO()}
      onChange={handleChange}
      onSubmit={handleSubmit}
      onCancel={() => navigate("/employee")}
    />
  );
}
