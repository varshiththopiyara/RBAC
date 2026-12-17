import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "@/routes/ProtectedRoute";
import PublicRoute from "@/routes/PublicRoute";
import AppLayout from "@/components/layout/AppLayout";
import { ROLES, ROLE_HOME } from "@/constants/roles";
import { useAuth } from "@/context/AuthContext";
import { EmployeeResignationsProvider } from "@/context/EmployeeResignationsContext";

import LoginContainer from "@/containers/auth/LoginContainer";
import RegisterContainer from "@/containers/auth/RegisterContainer";
import ChangePasswordContainer from "@/containers/auth/ChangePasswordContainer";
import MyResignationsContainer from "@/containers/employee/MyResignationsContainer";
import SubmitResignationContainer from "@/containers/employee/SubmitResignationContainer";
import ExitQuestionnaireContainer from "@/containers/employee/ExitQuestionnaireContainer";
import HRDashboardContainer from "@/containers/hr/HRDashboardContainer";
import ResignationsContainer from "@/containers/hr/ResignationsContainer";
import ExitResponsesContainer from "@/containers/hr/ExitResponsesContainer";
import CreateHRContainer from "@/containers/admin/CreateHRContainer";
import NotFoundPage from "@/pages/common/NotFoundPage";
import UnauthorizedPage from "@/pages/common/UnauthorizedPage";

function HomeRedirect() {
  const { isAuthenticated, user } = useAuth();
  return <Navigate to={isAuthenticated ? ROLE_HOME[user.role] : "/login"} replace />;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomeRedirect />} />

      <Route element={<PublicRoute />}>
        <Route path="/login" element={<LoginContainer />} />
        <Route path="/register" element={<RegisterContainer />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/unauthorized" element={<UnauthorizedPage />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute roles={[ROLES.HR]} />}>
        <Route element={<AppLayout />}>
          <Route path="/change-password" element={<ChangePasswordContainer />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute roles={[ROLES.EMPLOYEE]} />}>
        <Route
          element={
            <EmployeeResignationsProvider>
              <AppLayout />
            </EmployeeResignationsProvider>
          }
        >
          <Route path="/employee" element={<MyResignationsContainer />} />
          <Route path="/employee/resign" element={<SubmitResignationContainer />} />
          <Route path="/employee/exit-questionnaire" element={<ExitQuestionnaireContainer />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute roles={[ROLES.HR]} />}>
        <Route element={<AppLayout />}>
          <Route path="/hr" element={<HRDashboardContainer />} />
          <Route path="/hr/resignations" element={<ResignationsContainer />} />
          <Route path="/hr/exit-responses" element={<ExitResponsesContainer />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute roles={[ROLES.ADMIN]} />}>
        <Route element={<AppLayout />}>
          <Route path="/admin/resignations" element={<ResignationsContainer />} />
          <Route path="/admin/hr/create" element={<CreateHRContainer />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
