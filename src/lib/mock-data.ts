// Realistic mock data for TrustDNA AI demo

export type RiskLevel = "Low" | "Medium" | "High" | "Critical";

export interface Employee {
  id: string;
  name: string;
  employeeId: string;
  department: string;
  role: string;
  trustScore: number;
  riskLevel: RiskLevel;
  status: "Active" | "Locked" | "Under Review";
  avatar: string;
  email: string;
  lastLogin: string;
  location: string;
  device: string;
}

const names = [
  ["Rahul Sharma", "IT Operations", "Database Admin"],
  ["Priya Verma", "Corporate Banking", "Relationship Manager"],
  ["Arjun Mehta", "Treasury", "Senior Analyst"],
  ["Sneha Iyer", "Compliance", "Compliance Officer"],
  ["Vikram Singh", "IT Security", "Security Engineer"],
  ["Ananya Kapoor", "Retail Banking", "Branch Manager"],
  ["Rohan Desai", "Risk Management", "Risk Analyst"],
  ["Kavya Reddy", "Operations", "Operations Head"],
  ["Aditya Nair", "IT Operations", "System Administrator"],
  ["Meera Joshi", "Wealth Management", "Portfolio Manager"],
  ["Karan Malhotra", "Trade Finance", "Trade Officer"],
  ["Divya Krishnan", "Audit", "Internal Auditor"],
];

const scores = [32, 91, 78, 94, 45, 88, 67, 96, 28, 82, 71, 89];
const risks: RiskLevel[] = ["Critical", "Low", "Medium", "Low", "High", "Low", "Medium", "Low", "Critical", "Low", "Medium", "Low"];
const statuses: Employee["status"][] = ["Under Review", "Active", "Active", "Active", "Under Review", "Active", "Active", "Active", "Locked", "Active", "Active", "Active"];

export const employees: Employee[] = names.map(([name, dept, role], i) => ({
  id: `emp-${i + 1}`,
  name,
  employeeId: `BNK${(10234 + i * 17).toString()}`,
  department: dept,
  role,
  trustScore: scores[i],
  riskLevel: risks[i],
  status: statuses[i],
  avatar: name.split(" ").map(n => n[0]).join(""),
  email: `${name.toLowerCase().replace(" ", ".")}@trustbank.com`,
  lastLogin: ["2 min ago", "14 min ago", "1 hr ago", "3 hrs ago", "23 min ago", "45 min ago"][i % 6],
  location: ["Mumbai, IN", "Bengaluru, IN", "Delhi, IN", "Chennai, IN", "Unknown VPN", "Pune, IN"][i % 6],
  device: ["MacBook Pro", "ThinkPad X1", "Dell XPS", "Unknown Device", "HP EliteBook", "Surface Pro"][i % 6],
}));

export const dashboardStats = {
  activeEmployees: 2847,
  insiderThreats: 12,
  highRiskUsers: 34,
  todaysTransactions: 184293,
  securityAlerts: 47,
  averageTrustScore: 87,
};

export const heroStats = [
  { label: "Employees Protected", value: "12,400+" },
  { label: "Threats Prevented", value: "3,281" },
  { label: "Trust Score Accuracy", value: "99.7%" },
  { label: "Transactions Monitored", value: "48M+" },
];

export const trustTrend = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i.toString().padStart(2, "0")}:00`,
  score: 70 + Math.round(Math.sin(i / 3) * 12 + Math.random() * 8 + 10),
  threats: Math.max(0, Math.round(Math.sin(i / 4) * 3 + Math.random() * 4)),
}));

export const departmentRisk = [
  { department: "IT Ops", low: 45, medium: 12, high: 5, critical: 2 },
  { department: "Treasury", low: 22, medium: 8, high: 3, critical: 1 },
  { department: "Retail", low: 88, medium: 18, high: 4, critical: 0 },
  { department: "Corporate", low: 34, medium: 11, high: 6, critical: 1 },
  { department: "Compliance", low: 18, medium: 3, high: 1, critical: 0 },
  { department: "Wealth", low: 27, medium: 7, high: 2, critical: 1 },
];

export const threatTypes = [
  { name: "Privilege Escalation", value: 28, color: "oklch(0.62 0.24 27)" },
  { name: "Data Exfiltration", value: 19, color: "oklch(0.78 0.16 82)" },
  { name: "Anomalous Login", value: 34, color: "oklch(0.55 0.22 260)" },
  { name: "Large Transaction", value: 12, color: "oklch(0.72 0.18 250)" },
  { name: "Unknown Device", value: 22, color: "oklch(0.68 0.18 155)" },
];

export const threatCards = [
  { label: "High Risk Employees", value: 34, delta: "+4", tone: "danger" as const },
  { label: "Suspicious Sessions", value: 127, delta: "+18", tone: "warning" as const },
  { label: "Compromised Accounts", value: 3, delta: "+1", tone: "danger" as const },
  { label: "Privilege Escalation", value: 8, delta: "-2", tone: "warning" as const },
  { label: "Data Exfiltration", value: 5, delta: "+1", tone: "danger" as const },
  { label: "Unauthorized Transactions", value: 11, delta: "0", tone: "warning" as const },
];

export const alerts = [
  { id: 1, severity: "Critical" as const, employee: "Rahul Sharma", empId: "emp-1", department: "IT Operations", time: "09:14", reason: "₹50 Lakh unauthorized transfer + database export", action: "Blocked & SOC Notified" },
  { id: 2, severity: "Critical" as const, employee: "Aditya Nair", empId: "emp-9", department: "IT Operations", time: "08:47", reason: "Privilege escalation from unknown VPN", action: "Account Locked" },
  { id: 3, severity: "High" as const, employee: "Vikram Singh", empId: "emp-5", department: "IT Security", time: "10:23", reason: "Sensitive file access outside working hours", action: "MFA Required" },
  { id: 4, severity: "High" as const, employee: "Rohan Desai", empId: "emp-7", department: "Risk Management", time: "11:02", reason: "Anomalous typing pattern detected", action: "Under Review" },
  { id: 5, severity: "Medium" as const, employee: "Karan Malhotra", empId: "emp-11", department: "Trade Finance", time: "12:41", reason: "New device login without prior enrollment", action: "MFA Required" },
  { id: 6, severity: "Medium" as const, employee: "Meera Joshi", empId: "emp-10", department: "Wealth Management", time: "13:18", reason: "Unusual browser fingerprint", action: "Notification Sent" },
  { id: 7, severity: "Low" as const, employee: "Priya Verma", empId: "emp-2", department: "Corporate Banking", time: "14:05", reason: "Login from new office location", action: "Logged" },
];

export const threatTimeline = [
  { time: "09:01", event: "Login", detail: "Rahul Sharma authenticated via SSO", severity: "normal" },
  { time: "09:04", event: "VPN Change", detail: "Location shifted from Mumbai → Unknown exit node", severity: "warning" },
  { time: "09:08", event: "Privilege Escalation", detail: "Requested elevated DB admin rights", severity: "high" },
  { time: "09:12", event: "Database Export", detail: "Exported 240K customer records to local disk", severity: "critical" },
  { time: "09:14", event: "₹50 Lakh Transfer", detail: "Attempted outbound wire transfer to unlisted beneficiary", severity: "critical" },
  { time: "09:14", event: "Blocked by TrustDNA AI", detail: "Session terminated, account frozen, SOC alerted", severity: "resolved" },
];

export const behaviorHistory = Array.from({ length: 14 }, (_, i) => ({
  day: `D-${13 - i}`,
  typing: 70 + Math.round(Math.random() * 20),
  mouse: 65 + Math.round(Math.random() * 25),
  login: 75 + Math.round(Math.random() * 20),
  overall: 68 + Math.round(Math.random() * 25),
}));

export const trustReasons = [
  { label: "Late Night Login", severity: "high", detail: "Session initiated at 02:47 AM IST — outside working hours" },
  { label: "Unknown Device", severity: "critical", detail: "Device fingerprint not enrolled in registry" },
  { label: "Different Browser", severity: "medium", detail: "Chrome 118 vs typical Firefox 121" },
  { label: "Large Transaction", severity: "critical", detail: "₹50,00,000 outbound — 27× user's median" },
  { label: "Sensitive File Download", severity: "high", detail: "customer_pii_export.csv — 240K rows" },
  { label: "VPN Location Changed", severity: "high", detail: "Mumbai → TOR exit node (unlabeled)" },
];
