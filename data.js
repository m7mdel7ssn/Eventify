const today = "2026-12-11";

const events = [
  { title: "Jazz Night", cat: "Music", day: 12, time: "8:00 PM", place: "Zamalek, Cairo", price: 15, desc: "An evening of live jazz with local artists." },
  { title: "Tech Meetup", cat: "Tech", day: 3, time: "6:00 PM", place: "Library Hall", price: 0, desc: "Talks and networking for student developers." },
  { title: "Street Art Walk", cat: "Art", day: 18, time: "4:00 PM", place: "Downtown Cairo", price: 8, desc: "A guided walk through the best murals in the city." },
  { title: "Campus Mixer", cat: "Social", day: 13, time: "7:00 PM", place: "Student Union", price: 10, desc: "Meet new people from every faculty." },
  { title: "5K Fun Run", cat: "Sports", day: 19, time: "7:00 AM", place: "Al-Azhar Park", price: 12, desc: "A relaxed 5K run open to everyone." },
  { title: "Study Skills Workshop", cat: "Education", day: 7, time: "2:00 PM", place: "Campus Hall B", price: 5, desc: "Learn techniques to study smarter before exams." }
];

const bookings = [
  { title: "Jazz Night", day: 12, time: "8:00 PM", place: "Cairo Jazz Club, Zamalek", status: "upcoming" },
  { title: "Street Art Walk", day: 18, time: "4:00 PM", place: "Downtown Cairo", status: "upcoming" },
  { title: "Tech Meetup", day: 3, time: "6:00 PM", place: "Library Hall", status: "past" }
];

const reviews = [
  { name: "Salma", stars: 5, date: "2 Dec 2026", text: "Great atmosphere and well organized." },
  { name: "Omar", stars: 4, date: "1 Dec 2026", text: "Good music, a bit crowded." },
  { name: "Laila", stars: 5, date: "28 Nov 2026", text: "Loved it. Will come again." }
];

const notes = [
  { type: "booking", title: "Booking confirmed", text: "Jazz Night · 12 Dec · 2 tickets", time: "Just now", unread: true },
  { type: "reminder", title: "Reminder: Jazz Night", text: "12 Dec · 8:00 PM · Cairo Jazz Club", time: "1h ago", unread: true },
  { type: "update", title: "Event update", text: "Jazz Night doors now open at 7:30 PM", time: "Yesterday", unread: true },
  { type: "booking", title: "Booking confirmed", text: "Street Art Walk · 18 Dec · 1 ticket", time: "2 days ago", unread: false }
];
