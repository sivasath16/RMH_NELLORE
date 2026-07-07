import {
  HeartPulse, Brain, Bone, Baby, Stethoscope, Eye,
  Activity, Microscope, Syringe, ShieldPlus,
} from "lucide-react";

export const HOSPITAL = {
  name: "RMH Hospital",
  year: "EST 2010",
  city: "Nellore",
  tagline: "Compassionate care, closer to home.",
  phone: "+91 97006 26279",
  emergency: "+91 97006 26279",
  email: "care@rmhhospital.in",
  address: "Gandhinagar, Pogathota, Nellore, Andhra Pradesh 524001",
  hours: "Mon 9:00 AM – 8:30 PM",
  rating: "4.7",
  mapEmbed:
    "https://maps.google.com/maps?q=14.4515064,79.9857564&z=17&output=embed",
  mapLink:
    "https://www.google.com/maps/place/RMH/@14.4515064,79.9857564,17z",
};

export const STATS = [
  { value: "4.7★", label: "Patient Rating" },
  { value: "24/7", label: "Emergency Care" },
  { value: "10+", label: "Specialities" },
  { value: "50k+", label: "Happy Patients" },
];

export const DEPARTMENTS = [
  { icon: HeartPulse, name: "Cardiology", desc: "Advanced heart care, cath lab & interventional procedures." },
  { icon: Brain, name: "Neurology", desc: "Stroke unit, epilepsy & comprehensive brain care." },
  { icon: Bone, name: "Orthopaedics", desc: "Joint replacement, sports injury & spine surgery." },
  { icon: Baby, name: "Paediatrics", desc: "Newborn to adolescent care with a gentle touch." },
  { icon: Stethoscope, name: "General Medicine", desc: "Everyday health, diagnostics & preventive care." },
  { icon: Eye, name: "Ophthalmology", desc: "Cataract, LASIK & complete eye health services." },
  { icon: Activity, name: "Emergency & Trauma", desc: "Round-the-clock critical & accident care." },
  { icon: Microscope, name: "Diagnostics & Lab", desc: "Modern imaging, pathology & fast reports." },
  { icon: Syringe, name: "Gastroenterology", desc: "Digestive health, endoscopy & liver care." },
  { icon: ShieldPlus, name: "Nephrology", desc: "Dialysis, kidney care & transplant support." },
];

export const DOCTORS = [
  {
    name: "Dr. Ramesh Varma",
    specialty: "Cardiologist",
    category: "Cardiologist",
    exp: "22 yrs experience",
    rating: "4.9",
    bio: "Dr. Ramesh Varma is a senior interventional cardiologist dedicated to diagnosing and treating complex heart conditions with precision.",
    img: "https://images.unsplash.com/photo-1612531385446-f7e6d131e1d0?crop=entropy&cs=srgb&fm=jpg&q=85&w=600",
  },
  {
    name: "Dr. Anjali Reddy",
    specialty: "Paediatrician",
    category: "Paediatrician",
    exp: "15 yrs experience",
    rating: "4.8",
    bio: "Dr. Anjali Reddy provides gentle, comprehensive newborn and child care, trusted by families across Nellore.",
    img: "https://images.pexels.com/photos/5738735/pexels-photo-5738735.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    name: "Dr. Suresh Naidu",
    specialty: "Orthopaedic Surgeon",
    category: "Orthopaedic",
    exp: "18 yrs experience",
    rating: "4.9",
    bio: "Dr. Suresh Naidu specialises in joint replacement, sports injuries and spine surgery with excellent recovery outcomes.",
    img: "https://images.unsplash.com/photo-1637059824899-a441006a6875?crop=entropy&cs=srgb&fm=jpg&q=85&w=600",
  },
  {
    name: "Dr. Kavitha Rao",
    specialty: "Neurologist",
    category: "Neurologist",
    exp: "20 yrs experience",
    rating: "4.8",
    bio: "Dr. Kavitha Rao leads our stroke and epilepsy care, combining advanced diagnostics with compassionate treatment.",
    img: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?crop=entropy&cs=srgb&fm=jpg&q=85&w=600",
  },
  {
    name: "Dr. Vinod Kumar",
    specialty: "Gastroenterologist",
    category: "Gastroenterologist",
    exp: "16 yrs experience",
    rating: "4.7",
    bio: "Dr. Vinod Kumar manages digestive and liver health with modern endoscopic techniques and a patient-first approach.",
    img: "https://images.pexels.com/photos/5888168/pexels-photo-5888168.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    name: "Dr. Priya Sharma",
    specialty: "Ophthalmologist",
    category: "Ophthalmologist",
    exp: "12 yrs experience",
    rating: "4.9",
    bio: "Dr. Priya Sharma offers complete eye care including cataract and LASIK, restoring vision with precision and warmth.",
    img: "https://images.unsplash.com/photo-1581056771107-24ca5f033842?crop=entropy&cs=srgb&fm=jpg&q=85&w=600",
  },
];

export const TESTIMONIALS = [
  {
    name: "Lakshmi Prasad",
    role: "Cardiac Patient",
    quote:
      "The cardiology team at RMH saved my father's life. The doctors explained everything patiently and the nursing care was exceptional.",
    img: "https://images.unsplash.com/photo-1484863137850-59afcfe05386?crop=entropy&cs=srgb&fm=jpg&q=85&w=300",
  },
  {
    name: "Sneha Reddy",
    role: "New Mother",
    quote:
      "From delivery to newborn care, everything was smooth and warm. I felt truly cared for. Thank you RMH Hospital, Nellore!",
    img: "https://images.unsplash.com/photo-1662850886700-4ec19bd30d11?crop=entropy&cs=srgb&fm=jpg&q=85&w=300",
  },
  {
    name: "Mohan Rao",
    role: "Knee Replacement",
    quote:
      "I was walking pain-free within weeks of my surgery. The orthopaedic department and physiotherapy support were outstanding.",
    img: "https://images.unsplash.com/photo-1562337404-3044c84ac061?crop=entropy&cs=srgb&fm=jpg&q=85&w=300",
  },
];
