export type Booking = {
  id: string;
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

export function saveBooking(b: Omit<Booking, "id" | "status">): Booking {
  const booking: Booking = { ...b, id: Date.now().toString(), status: "Confirmed" };
  const all = getBookings();
  all.unshift(booking);
  try { localStorage.setItem(KEY, JSON.stringify(all)); } catch {}
  return booking;
}

export function getBookings(): Booking[] {
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; }
}

export function isLoggedIn(): boolean {
  try {
    return localStorage.getItem("user_session") === "1" ||
           localStorage.getItem("admin_session") === "1";
  } catch { return false; }
}
