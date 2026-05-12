export type Patient = {
  id: string;
  name: string;
  age: number;
  gender: "Male" | "Female";
  phone: string;
  bloodType: string;
  status: "Admitted" | "Outpatient" | "Discharged";
  doctor: string;
  lastVisit: string;
};

export const patients: Patient[] = [
  { id: "P-1042", name: "Amelia Carter", age: 34, gender: "Female", phone: "+1 555 010 2244", bloodType: "O+", status: "Admitted", doctor: "Dr. Lee", lastVisit: "2026-05-10" },
  { id: "P-1043", name: "Marcus Hill", age: 52, gender: "Male", phone: "+1 555 011 9981", bloodType: "A-", status: "Outpatient", doctor: "Dr. Kapoor", lastVisit: "2026-05-09" },
  { id: "P-1044", name: "Sofia Romero", age: 28, gender: "Female", phone: "+1 555 022 7733", bloodType: "B+", status: "Discharged", doctor: "Dr. Okafor", lastVisit: "2026-05-08" },
  { id: "P-1045", name: "Noah Bennett", age: 41, gender: "Male", phone: "+1 555 033 1100", bloodType: "AB+", status: "Admitted", doctor: "Dr. Chen", lastVisit: "2026-05-11" },
  { id: "P-1046", name: "Priya Anand", age: 65, gender: "Female", phone: "+1 555 044 6655", bloodType: "O-", status: "Outpatient", doctor: "Dr. Lee", lastVisit: "2026-05-07" },
  { id: "P-1047", name: "Liam Walsh", age: 19, gender: "Male", phone: "+1 555 055 8821", bloodType: "A+", status: "Discharged", doctor: "Dr. Kapoor", lastVisit: "2026-05-05" },
  { id: "P-1048", name: "Emma Schmidt", age: 47, gender: "Female", phone: "+1 555 066 2210", bloodType: "B-", status: "Admitted", doctor: "Dr. Chen", lastVisit: "2026-05-12" },
];

export type Appointment = {
  id: string;
  patient: string;
  doctor: string;
  department: string;
  time: string;
  date: string;
  status: "Scheduled" | "Checked In" | "Completed" | "Cancelled";
};

export const appointments: Appointment[] = [
  { id: "A-2201", patient: "Amelia Carter", doctor: "Dr. Lee", department: "Cardiology", time: "09:00", date: "2026-05-12", status: "Checked In" },
  { id: "A-2202", patient: "Marcus Hill", doctor: "Dr. Kapoor", department: "Neurology", time: "09:30", date: "2026-05-12", status: "Scheduled" },
  { id: "A-2203", patient: "Sofia Romero", doctor: "Dr. Okafor", department: "Pediatrics", time: "10:00", date: "2026-05-12", status: "Completed" },
  { id: "A-2204", patient: "Noah Bennett", doctor: "Dr. Chen", department: "Orthopedics", time: "10:45", date: "2026-05-12", status: "Scheduled" },
  { id: "A-2205", patient: "Priya Anand", doctor: "Dr. Lee", department: "Cardiology", time: "11:30", date: "2026-05-12", status: "Cancelled" },
  { id: "A-2206", patient: "Emma Schmidt", doctor: "Dr. Chen", department: "Orthopedics", time: "13:00", date: "2026-05-12", status: "Scheduled" },
];

export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  department: string;
  patients: number;
  rating: number;
  available: boolean;
};

export const doctors: Doctor[] = [
  { id: "D-01", name: "Dr. Hannah Lee", specialty: "Interventional Cardiology", department: "Cardiology", patients: 124, rating: 4.9, available: true },
  { id: "D-02", name: "Dr. Arjun Kapoor", specialty: "Neurology", department: "Neurology", patients: 98, rating: 4.8, available: true },
  { id: "D-03", name: "Dr. Chidi Okafor", specialty: "Pediatrics", department: "Pediatrics", patients: 152, rating: 4.7, available: false },
  { id: "D-04", name: "Dr. Wei Chen", specialty: "Orthopedic Surgery", department: "Orthopedics", patients: 87, rating: 4.9, available: true },
  { id: "D-05", name: "Dr. Nora Bianchi", specialty: "Dermatology", department: "Dermatology", patients: 64, rating: 4.6, available: true },
  { id: "D-06", name: "Dr. Samuel Park", specialty: "Emergency Medicine", department: "Emergency", patients: 210, rating: 4.8, available: false },
];

export type Department = {
  name: string;
  head: string;
  staff: number;
  beds: number;
  occupancy: number;
};

export const departments: Department[] = [
  { name: "Cardiology", head: "Dr. Hannah Lee", staff: 24, beds: 30, occupancy: 82 },
  { name: "Neurology", head: "Dr. Arjun Kapoor", staff: 18, beds: 22, occupancy: 65 },
  { name: "Pediatrics", head: "Dr. Chidi Okafor", staff: 32, beds: 40, occupancy: 71 },
  { name: "Orthopedics", head: "Dr. Wei Chen", staff: 20, beds: 28, occupancy: 58 },
  { name: "Dermatology", head: "Dr. Nora Bianchi", staff: 12, beds: 10, occupancy: 30 },
  { name: "Emergency", head: "Dr. Samuel Park", staff: 45, beds: 25, occupancy: 92 },
];

export type Invoice = {
  id: string;
  patient: string;
  amount: number;
  status: "Paid" | "Pending" | "Overdue";
  date: string;
};

export const invoices: Invoice[] = [
  { id: "INV-9001", patient: "Amelia Carter", amount: 1240, status: "Paid", date: "2026-05-09" },
  { id: "INV-9002", patient: "Marcus Hill", amount: 480, status: "Pending", date: "2026-05-10" },
  { id: "INV-9003", patient: "Sofia Romero", amount: 2150, status: "Paid", date: "2026-05-08" },
  { id: "INV-9004", patient: "Noah Bennett", amount: 3760, status: "Overdue", date: "2026-04-28" },
  { id: "INV-9005", patient: "Priya Anand", amount: 990, status: "Pending", date: "2026-05-11" },
];

export type Medicine = {
  id: string;
  name: string;
  category: string;
  stock: number;
  price: number;
};

export const medicines: Medicine[] = [
  { id: "M-101", name: "Amoxicillin 500mg", category: "Antibiotic", stock: 320, price: 0.45 },
  { id: "M-102", name: "Paracetamol 650mg", category: "Analgesic", stock: 1240, price: 0.12 },
  { id: "M-103", name: "Atorvastatin 20mg", category: "Cardio", stock: 88, price: 0.6 },
  { id: "M-104", name: "Metformin 500mg", category: "Diabetes", stock: 540, price: 0.18 },
  { id: "M-105", name: "Salbutamol Inhaler", category: "Respiratory", stock: 22, price: 5.2 },
];

export const weeklyAdmissions = [
  { day: "Mon", admissions: 28, discharges: 22 },
  { day: "Tue", admissions: 34, discharges: 26 },
  { day: "Wed", admissions: 30, discharges: 31 },
  { day: "Thu", admissions: 41, discharges: 28 },
  { day: "Fri", admissions: 38, discharges: 35 },
  { day: "Sat", admissions: 22, discharges: 19 },
  { day: "Sun", admissions: 18, discharges: 24 },
];
