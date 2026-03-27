export const branches = [
  {
    id: 1,
    name: "Main Library",
    address: "325 Superior Ave E, Cleveland, OH 44114",
    distance: "0.3 mi",
    hours: "Mon–Sat 10am–6pm, Sun 1–5pm",
    phone: "(216) 623-2800",
    services: ["Computers", "Printing", "Wi-Fi", "Tech Help", "Meeting Rooms"],
    hasAvailableStaff: true,
  },
  {
    id: 2,
    name: "Rice Branch",
    address: "11535 Shaker Blvd, Cleveland, OH 44120",
    distance: "4.2 mi",
    hours: "Mon–Sat 10am–6pm",
    phone: "(216) 991-2030",
    services: ["Computers", "Printing", "Wi-Fi", "Meeting Rooms"],
    hasAvailableStaff: true,
  },
  {
    id: 3,
    name: "Walz Branch",
    address: "7910 Detroit Ave, Cleveland, OH 44102",
    distance: "5.1 mi",
    hours: "Mon–Sat 10am–6pm",
    phone: "(216) 623-6960",
    services: ["Computers", "Wi-Fi", "Printing"],
    hasAvailableStaff: false,
  },
];

export const featuredBooks = [
  { id: 1, title: "The Snowy Day", author: "Ezra Jack Keats", available: true, cover: "📕" },
  { id: 2, title: "Brown Girl Dreaming", author: "Jacqueline Woodson", available: true, cover: "📗" },
  { id: 3, title: "Last Stop on Market Street", author: "Matt de la Peña", available: true, cover: "📘" },
  { id: 4, title: "Diary of a Wimpy Kid", author: "Jeff Kinney", available: false, cover: "📙" },
  { id: 5, title: "Dog Man", author: "Dav Pilkey", available: true, cover: "📕" },
  { id: 6, title: "Percy Jackson", author: "Rick Riordan", available: true, cover: "📗" },
];

export const gradebookData = {
  studentName: "Jaylen M.",
  school: "Michael R. White – CMSD",
  grade: "5th Grade",
  subjects: [
    { name: "Math", grade: "B+", score: 88, trend: "up", teacher: "Ms. Rodriguez" },
    { name: "Reading", grade: "A-", score: 91, trend: "up", teacher: "Mr. Thompson" },
    { name: "Science", grade: "B", score: 84, trend: "same", teacher: "Ms. Chen" },
    { name: "Social Studies", grade: "A", score: 95, trend: "up", teacher: "Mr. Davis" },
    { name: "Art", grade: "A", score: 96, trend: "same", teacher: "Ms. Franklin" },
  ],
  attendance: { present: 42, absent: 2, tardy: 1 },
  nextConference: "April 15, 2026 at 3:30 PM",
};

export const hotspots = [
  { id: 1, name: "CPL Hotspot – Chromebook Bundle", available: true, speed: "50 Mbps", duration: "21 days" },
  { id: 2, name: "CPL Hotspot – Standard", available: true, speed: "25 Mbps", duration: "21 days" },
  { id: 3, name: "CPL Hotspot – Tablet Bundle", available: false, speed: "25 Mbps", duration: "14 days" },
];

export const meetingRooms = [
  { id: 1, name: "Community Room A", branch: "Main Library", capacity: 30, amenities: ["Projector", "Whiteboard", "Wi-Fi"] },
  { id: 2, name: "Study Room 201", branch: "Main Library", capacity: 6, amenities: ["TV Screen", "Wi-Fi"] },
  { id: 3, name: "Large Meeting Hall", branch: "Rice Branch", capacity: 50, amenities: ["Stage", "Projector", "Sound System", "Wi-Fi"] },
  { id: 4, name: "Small Conference Room", branch: "Rice Branch", capacity: 8, amenities: ["Whiteboard", "Wi-Fi"] },
];

export const assistantConversation = [
  {
    role: "assistant",
    text: "Hi! I'm the Cleveland Community Assistant. I can help with tech questions, city services, library resources, and more. What can I help you with today?",
  },
  {
    role: "user",
    text: "My phone won't connect to Wi-Fi anymore. It was working yesterday.",
  },
  {
    role: "assistant",
    text: "I can help with that! Let's try a few things:\n\n1. Open your phone's Settings app\n2. Tap Wi-Fi\n3. Toggle Wi-Fi off, wait 10 seconds, then turn it back on\n4. Try connecting to your network again\n\nDid that help?",
  },
  {
    role: "user",
    text: "That worked! But I also have another problem. I'm locked out of my Gmail and I need to print some documents for a job application.",
  },
  {
    role: "assistant",
    text: "I'm glad the Wi-Fi fix worked! For the Gmail lockout and printing, I'd recommend visiting a Cleveland Public Library branch where staff can help you in person. They can assist with:\n\n• Account recovery steps on a library computer\n• Printing your documents (first 10 pages free)\n• Resume and job application help\n\nThe nearest branch is Main Library, just 0.3 miles from here. Would you like directions and to let the staff know you're coming?",
  },
  {
    role: "user",
    text: "Yes please! That would be great.",
  },
  {
    role: "assistant",
    text: "I've got you covered. Here's what I've set up:\n\n✅ Directions to Main Library printed below\n✅ Staff notified that you're on your way\n✅ They'll be ready to help with Gmail recovery and printing\n\nMain Library is open until 6:00 PM today. Take Superior Ave east — it's about a 5-minute walk from Tower City.",
  },
];

export const promoCards = [
  {
    id: 1,
    title: "Free Tech Help",
    subtitle: "Get 1-on-1 help with phones, email, and more",
    icon: "💻",
    color: "#2563EB",
  },
  {
    id: 2,
    title: "Summer Reading Program",
    subtitle: "Sign up now — earn prizes for reading!",
    icon: "📚",
    color: "#059669",
  },
  {
    id: 3,
    title: "Free Wi-Fi Hotspots",
    subtitle: "Borrow a hotspot and get internet at home",
    icon: "📶",
    color: "#7C3AED",
  },
];

export const quickTasks = [
  { id: 1, label: "Print a Document", icon: "🖨️" },
  { id: 2, label: "Find a Book", icon: "📖" },
  { id: 3, label: "Get Directions", icon: "🗺️" },
  { id: 4, label: "Check Hours", icon: "🕐" },
];
