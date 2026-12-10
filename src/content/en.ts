/**
 * All English copy for the site. To add a language later, copy this file (e.g. hi.ts), translate it,
 * and add a route group for that locale that passes its dictionary to the same page components.
 *
 * Claims and product descriptions are carried over from the previous expertmedico.com on Anas's
 * instruction (10 Dec 2026): keep the existing claims and show all six products.
 */

export type Product = { id: string; code: string; name: string; short: string; body: string; image: string; imageAlt: string; points: string[] };

export const products: Product[] = [
  {
    id: "em-clinic",
    code: "EM-Clinic",
    name: "Clinic Management System",
    short: "Appointments, tokens, consultation, prescriptions and billing for clinics and polyclinics, with a Dental edition.",
    body: "Expert Medico EM-Clinic is a comprehensive web-based health management system. Clinics that use EM-Clinic run efficiently and effectively, ensuring total patient satisfaction. It offers an exceptional level of customisation, so every clinic can tailor the software to the way it works.",
    image: "/images/photos/doctor-tablet.webp",
    imageAlt: "A doctor in a bright clinic using Expert Medico on a tablet",
    points: ["Appointments and token queue", "Consultation with vitals, complaints, diagnosis and treatment plans", "Prescriptions, documents and certificates", "Dental edition with tooth and periodontal charts", "Billing with split payments, discounts and refunds"],
  },
  {
    id: "em-hims",
    code: "EM-HIMS",
    name: "Hospital Information Management System",
    short: "Server-based, multi-tenant hospital system for managing several locations with configurable workflows.",
    body: "The Expert Medico Hospital Information Management System (HIMS) runs on a server-based, multi-tenant architecture designed to manage several locations. Its configurable workflow lets each organisation build a solution that suits its own needs.",
    image: "/images/photos/reception.webp",
    imageAlt: "A hospital reception desk with a front-office executive at work",
    points: ["Multi-location, multi-tenant", "Front desk, admissions and OT bookings", "Configurable workflows", "Dashboards for every user type"],
  },
  {
    id: "em-lab",
    code: "EM-Lab",
    name: "Lab Information Management System",
    short: "A laboratory information management system (LIMS) for labs across disciplines.",
    body: "Expert Medico EM-Lab is a robust laboratory information management system (LIMS). It is built to suit a wide range of laboratory settings across many disciplines, automating repetitive tasks and keeping diagnostic data in one place.",
    image: "/images/photos/lab-tablet.webp",
    imageAlt: "A lab technician holding a tablet in a pathology laboratory",
    points: ["Test orders from the consultation", "Sample and result workflow", "Reports as PDF, Excel or CSV", "Real-time insights for lab managers"],
  },
  {
    id: "em-veterinary",
    code: "EM-Veterinary",
    name: "Veterinary Information Management System",
    short: "SOAP charting, treatment planning, imaging, inventory, billing and scheduling for veterinary practices.",
    body: "Get the features you need to run your practice: SOAP charting, treatment planning, laboratory integration, DICOM imaging, inventory management, client billing, scheduling, electronic flowsheets and more. Expert Medico EM-Veterinary is a complete electronic medical record system designed for accurate and efficient capture of detailed records.",
    image: "/images/photos/vet-tablet.webp",
    imageAlt: "A veterinarian with a golden retriever holding a tablet",
    points: ["SOAP charting", "DICOM imaging", "Inventory and client billing", "Scheduling and flowsheets"],
  },
  {
    id: "em-pharma",
    code: "EM-Pharma",
    name: "Pharmacy Management System",
    short: "Standalone pharmacy software that also works with the clinic and hospital system.",
    body: "Expert Medico EM-Pharma is a comprehensive pharmacy management system: standalone software that also integrates with the Hospital Information Management System. It manages dispensing and stock for a fully working pharmacy outlet. Prescriptions from the consulting doctor turn into dispensing items for the patient automatically, with no re-typing.",
    image: "/images/product/pharmacy-dashboard.webp",
    imageAlt: "Expert Medico pharmacy dashboard",
    points: ["Prescription to sale, automatically", "Alerts for non-moving, expired, low and excess stock", "Multiple locations from one platform", "Real-time sales dashboards"],
  },
  {
    id: "telemedicine",
    code: "Telemedicine",
    name: "Teleconsultation",
    short: "Secure video consultations so doctors can advise, diagnose and follow up without an in-person visit.",
    body: "Expert Medico Telemedicine is a robust and proprietary video consultation solution. It lets doctors deliver secure remote care, with timely advice, diagnosis and follow-ups without an in-person visit, so clinics can reach more patients and improve access to care.",
    image: "/images/photos/telemed-doctor.webp",
    imageAlt: "A doctor on a video consultation",
    points: ["Video consultations", "Follow-ups without a visit", "Designed for doctors and patients", "Privacy and security built in"],
  },
];

export const capabilityTiles = [
  "Clinical Services",
  "Administrative Services",
  "Support and Operational Efficiency",
  "Dashboard for All User Types",
  "Patient and Visitor Management",
  "SMS and WhatsApp Integration",
];

export const problems = [
  { title: "Crowded reception", body: "Token numbers per doctor, per day, and a clear queue, so patients know when it is their turn." },
  { title: "Paper files, lost history", body: "One consultation screen with vitals, complaints, diagnosis and the full visit history." },
  { title: "Missed appointments", body: "Appointment scheduling with SMS and WhatsApp reminders to patients." },
  { title: "Billing leakage", body: "Bills from the work actually done, with split payments, discounts and refunds on record." },
  { title: "No view of the business", body: "Dashboards for doctors, front desk and owners: appointments, collections and pharmacy sales." },
  { title: "Pharmacy out of step", body: "Prescriptions flow straight to the pharmacy, with stock alerts for expiry and low stock." },
];

export const visitFlow = [
  { step: "Appointment and token", body: "Book or walk in. The patient gets a token for the doctor." },
  { step: "Consultation", body: "Vitals, complaints, diagnosis and treatment plan on one screen." },
  { step: "Prescription", body: "Structured prescriptions, lab orders and documents." },
  { step: "Billing", body: "One bill for the visit, paid by cash, card or UPI, or split." },
  { step: "Pharmacy", body: "The prescription is ready to dispense, with stock updated." },
];

/** Kept from the previous expertmedico.com (Anas, 10 Dec 2026: do not drop the claims). */
export const whyChoose = [
  "We are a well-known clinic management software provider with the ability to improve productivity and outcomes 10x. Many doctors worldwide rely on our platform.",
  "Designed to support doctors and their patients.",
  "Very reasonable module-wise pricing.",
  "99.99% secure data with an automated backup system.",
  "24/7 premium support available.",
];

export const aboutPoints = [
  { title: "Seamless integration and efficiency", body: "Front desk, doctors, lab, pharmacy and billing work in one connected system." },
  { title: "Enhanced patient care", body: "Complete patient history at the point of care, and reminders that bring patients back." },
  { title: "AI-powered predictive insights", body: "AI integration adds predictive analytics, personalised treatments and improved diagnostics for better clinical decisions." },
  { title: "Automation of routine tasks", body: "Tokens, bills, stock updates and reminders happen without extra typing." },
];

export const builtFor = [
  { title: "Independent clinics", body: "One or two doctors who want to leave paper behind." },
  { title: "Polyclinics and medical centres", body: "Many doctors, departments and branches." },
  { title: "Dental clinics", body: "Tooth and periodontal charts, treatment plans and X-ray viewing." },
  { title: "Hospitals", body: "Multi-location HIMS with admissions and OT bookings." },
  { title: "Laboratories", body: "LIMS for pathology and diagnostic labs." },
  { title: "Pharmacies and veterinary practices", body: "Standalone pharmacy and veterinary records." },
];

export const featureGrid = [
  { title: "Primary Care", body: "A primary care solution that gives convenient access to patients' healthcare information." },
  { title: "Inpatient Care", body: "Basic to advanced inpatient care management for more data-driven decisions by your team." },
  { title: "Specialty Care", body: "Run your specialist practice with a modular solution to plan tasks and set up channels." },
  { title: "Revenue Cycle Management", body: "Billing that is streamlined for healthcare providers, to increase revenue and efficiency." },
  { title: "Pharmacy Management", body: "Dispensing, purchasing and inventory management for pharmacies." },
  { title: "Data Security", body: "Our patented solution encrypts patient data and medical images in transit and at rest, adding an extra layer of protection." },
  { title: "Dashboards and Analytics", body: "Trend and pattern analysis for data-driven decisions and better use of resources." },
  { title: "Patient Engagement", body: "Give patients easy access to the information they need, for better engagement." },
  { title: "Back Office Solutions", body: "Automated workforce management, purchasing and other back-office data to save money and achieve better outcomes." },
];

export const coverage = [
  {
    id: "front-desk",
    title: "Front desk dashboard",
    intro: "Oversee patient and doctor interactions: appointment scheduling, admissions, OT bookings, inventory, inquiries and billing.",
    points: ["Instant updates on patient movement", "Integrated billing and token management", "Quick registration", "Real-time inventory monitoring", "Prompt responses to service requests"],
    image: "/images/product/add-appointment.webp",
    imageAlt: "Adding an appointment in Expert Medico",
  },
  {
    id: "pharmacy",
    title: "Pharmacy management",
    intro: "Simplify pharmacy operations and boost efficiency with powerful, easy tools.",
    points: ["Alerts for non-moving, expired, low and excess stock", "Manage multiple locations from one platform", "Secure, hassle-free billing", "SMS notifications and updates", "Detailed reports and analytics", "Deep integration with the clinic and hospital modules", "Real-time sales dashboards"],
    image: "/images/product/pharmacy-dashboard.webp",
    imageAlt: "Expert Medico pharmacy dashboard",
  },
  {
    id: "lab",
    title: "Pathology lab management",
    intro: "Smooth lab workflows, better efficiency and dependable data. Automating repetitive tasks and keeping diagnostic data in one place lets labs focus on accurate, timely results while meeting healthcare regulations.",
    points: ["Real-time insights and analytics", "Collaboration between clinicians and technicians", "Results linked to the patient record"],
    image: "/images/photos/lab-tablet.webp",
    imageAlt: "A lab technician with a tablet",
  },
  {
    id: "teleconsultation",
    title: "Teleconsultation",
    intro: "A robust and proprietary video consultation solution for secure remote patient care, designed with both doctors and patients in mind.",
    points: ["Timely advice, diagnosis and follow-ups without a visit", "Reach more patients", "High standards of data privacy and security"],
    image: "/images/photos/telemed-patient.webp",
    imageAlt: "A patient at home on a video consultation with her doctor",
  },
];

export const clinicModules = [
  { title: "Clinic dashboard", body: "Today's appointments, patients and collections at a glance.", image: "/images/product/clinic-dashboard.webp" },
  { title: "Consultation", body: "Complaints, vitals, diagnosis, investigations and treatment plans in tabs.", image: "/images/product/consultation-complaints-tab.webp" },
  { title: "Dental chart", body: "Tooth chart and periodontal charting with site-level findings.", image: "/images/product/dental-chart-periodontal.webp" },
  { title: "X-ray viewer", body: "View X-ray images inside the patient record.", image: "/images/product/xray-image-viewer.webp" },
  { title: "Roles and permissions", body: "Role-based access for admin, doctors, front desk, billing, lab and pharmacy.", image: "/images/product/roles-permissions.webp" },
  { title: "Master data setup", body: "A setup wizard with ready lists of complaints, diagnoses, allergies and more.", image: "/images/product/master-data-setup-wizard.webp" },
  { title: "Vitals master", body: "Configure which vitals you record and their units.", image: "/images/product/vital-masters.webp" },
];

export const otherFeatures = [
  { title: "Token management", body: "A queue management system that improves patient flow and reduces waiting times, and is easy to set up." },
  { title: "Inventory management", body: "Track inventory, purchases, OT needs, suppliers and payments in real time." },
  { title: "Patient engagement", body: "SMS and WhatsApp messages to patients for reminders and follow-ups, to improve retention." },
  { title: "Tele-consulting", body: "Reach more patients and improve services remotely." },
];

export const faqs = [
  { q: "How does a smart clinic management system improve patient care?", a: "An efficient clinic system supports evidence-based care. Departments share one record, so treatment is better coordinated and the patient's experience is smoother." },
  { q: "Can we analyse reports on daily activity and patient history?", a: "Yes. Patient history analysis helps you spot health patterns and trends in real time, and reports can be exported as PDF, Excel or CSV files for analysis or sharing." },
  { q: "Who will use the system in my clinic or hospital?", a: "Doctors, receptionists, billing staff, laboratory staff, pharmacy staff and more. Each person signs in with their own credentials and sees the dashboard for their role, such as admin, super admin or doctor." },
  { q: "Do we need to install anything?", a: "No. Expert Medico is web-based and runs in the browser on a computer or tablet." },
  { q: "Can we start with one module and add more later?", a: "Yes. Pricing is module-wise, so you can start with what you need, such as Clinic or Pharmacy, and add more modules later. Ask us for a quote." },
  { q: "How do we see it working?", a: "Book a free demo. You get a login to the demo system right away, and our team will walk you through it." },
];

export const footerBlurb = "Expert Medico is a comprehensive digital health ecosystem designed to elevate patient care and streamline healthcare services, for better patient outcomes and a better experience for patients and medical professionals.";
