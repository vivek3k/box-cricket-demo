export type Booking = {
  id: string;
  userId: string;
  turf: string;
  area: string;
  date: string;
  time: string;
  duration: number;
  amount: number;
  code: string;
  status: "Confirmed";
};

const KEY = "bp_bookings";

function currentUserId(): string {
  try { return localStorage.getItem("user_name") || "guest"; } catch { return "guest"; }
}

export function saveBooking(b: Omit<Booking, "id" | "status" | "userId">): Booking {
  const booking: Booking = {
    ...b,
    id: Date.now().toString(),
    userId: currentUserId(),
    status: "Confirmed",
  };
  const all = getAllBookings();
  all.unshift(booking);
  try { localStorage.setItem(KEY, JSON.stringify(all)); } catch {}
  return booking;
}

function getAllBookings(): Booking[] {
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; }
}

export function getBookings(): Booking[] {
  const uid = currentUserId();
  return getAllBookings().filter(b => b.userId === uid);
}

export function isLoggedIn(): boolean {
  try {
    return localStorage.getItem("user_session") === "1" ||
           localStorage.getItem("admin_session") === "1";
  } catch { return false; }
}
