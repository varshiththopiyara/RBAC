import {
  LayoutDashboard,
  FileText,
  ClipboardList,
  MessageSquareText,
  UserPlus,
  KeyRound,
} from "lucide-react";

// Sidebar entries per role, matching what the backend allows each role to call
export const NAV_ITEMS = {
  employee: [
    { label: "My Resignations", to: "/employee", icon: LayoutDashboard, end: true },
    { label: "Submit Resignation", to: "/employee/resign", icon: FileText },
    { label: "Exit Questionnaire", to: "/employee/exit-questionnaire", icon: ClipboardList },
  ],
  hr: [
    { label: "Dashboard", to: "/hr", icon: LayoutDashboard, end: true },
    { label: "Resignations", to: "/hr/resignations", icon: FileText },
    { label: "Exit Responses", to: "/hr/exit-responses", icon: MessageSquareText },
  ],
  admin: [
    { label: "Resignations", to: "/admin/resignations", icon: FileText },
    { label: "Create HR", to: "/admin/hr/create", icon: UserPlus },
  ],
};

export const ACCOUNT_NAV = [
  { label: "Change Password", to: "/change-password", icon: KeyRound },
];
