// In-memory mock data shaped like the backend's MongoDB documents.
// Used only during the UI phase; remove once the API is integrated.

const daysFromNow = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString();
};

export const mockUsers = [
  { _id: "u1", name: "Ravi Kumar", email: "employee@test.com", role: "employee", isActive: true, mustChangePassword: false },
  { _id: "u2", name: "Priya Sharma", email: "hr@test.com", role: "hr", isActive: true, mustChangePassword: false },
  { _id: "u3", name: "System Admin", email: "admin@test.com", role: "admin", isActive: true, mustChangePassword: false },
  { _id: "u4", name: "Neha Verma", email: "newhr@test.com", role: "hr", isActive: true, mustChangePassword: true },
  { _id: "u5", name: "Arjun Reddy", email: "arjun@test.com", role: "employee", isActive: true, mustChangePassword: false },
  { _id: "u6", name: "Sneha Patel", email: "sneha@test.com", role: "employee", isActive: true, mustChangePassword: false },
];

export const mockResignations = [
  {
    _id: "r1",
    employee: "u1",
    reason: "Relocating to another city for family reasons.",
    resignationDate: daysFromNow(-20),
    proposedExitDate: daysFromNow(10),
    finalExitDate: daysFromNow(14),
    status: "approved",
    reviewedBy: "u2",
    reviewRemarks: "Approved. Please complete the knowledge transfer.",
    createdAt: daysFromNow(-20),
  },
  {
    _id: "r2",
    employee: "u5",
    reason: "Pursuing higher studies abroad.",
    resignationDate: daysFromNow(-3),
    proposedExitDate: daysFromNow(30),
    finalExitDate: null,
    status: "pending",
    reviewedBy: null,
    reviewRemarks: "",
    createdAt: daysFromNow(-3),
  },
  {
    _id: "r3",
    employee: "u6",
    reason: "Accepted an offer from another company.",
    resignationDate: daysFromNow(-40),
    proposedExitDate: daysFromNow(-10),
    finalExitDate: null,
    status: "rejected",
    reviewedBy: "u2",
    reviewRemarks: "Please discuss with your manager before resigning.",
    createdAt: daysFromNow(-40),
  },
  {
    _id: "r4",
    employee: "u6",
    reason: "Career change into product management.",
    resignationDate: daysFromNow(-1),
    proposedExitDate: daysFromNow(45),
    finalExitDate: null,
    status: "pending",
    reviewedBy: null,
    reviewRemarks: "",
    createdAt: daysFromNow(-1),
  },
];

export const mockExitResponses = [
  {
    _id: "e1",
    employeeId: "u6",
    resignationId: "r3",
    responses: [
      { questionText: "What is the primary reason for leaving the organization?", response: "Better growth opportunity elsewhere." },
      { questionText: "How would you rate your overall experience working here?", response: "Good" },
      { questionText: "What could the organization improve?", response: "More structured career paths and regular feedback." },
    ],
    submittedAt: daysFromNow(-12),
  },
];
