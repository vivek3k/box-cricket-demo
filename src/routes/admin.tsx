import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getUsers, updateUser as updateStoredUser, deleteUser as deleteStoredUser, type StoredUser } from "@/lib/users";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell,
} from "recharts";

export const Route = createFileRoute("/admin")({
  component: AdminPage,
});

/* ── Types ─────────────────────────────────────── */
type Turf = { id: number; name: string; area: string; price: number; capacity: number; status: "Active" | "Inactive"; type: string };
type User = { id: number; name: string; email: string; phone: string; bookings: number; joined: string; status: "Active" | "Banned" };
type Offer = { id: number; title: string; desc: string; discount: string; valid: string; active: boolean };
type Coupon = { id: number; code: string; discount: string; uses: number; maxUses: number; expiry: string; active: boolean };

/* ── Seed data ─────────────────────────────────── */
const initTurfs: Turf[] = [
  { id: 1, name: "The Green Box",    area: "Andheri West",  price: 399, capacity: 12, status: "Active",   type: "Indoor" },
  { id: 2, name: "SixHitter Arena",  area: "Bandra East",   price: 599, capacity: 14, status: "Active",   type: "Indoor" },
  { id: 3, name: "Rooftop Cage",     area: "Juhu",           price: 449, capacity: 10, status: "Active",   type: "Outdoor" },
  { id: 4, name: "Yorker Yard",      area: "Powai",          price: 379, capacity: 12, status: "Active",   type: "Indoor" },
  { id: 5, name: "Boundary Box",     area: "South Mumbai",   price: 699, capacity: 16, status: "Inactive", type: "Pro Nets" },
  { id: 6, name: "Cover Drive Cage", area: "Andheri East",   price: 499, capacity: 12, status: "Active",   type: "Indoor" },
];
const initUsers: User[] = [
  { id: 1, name: "Arjun Sharma",   email: "arjun@mail.com",   phone: "98765 43210", bookings: 14, joined: "Jan 2025", status: "Active" },
  { id: 2, name: "Riya Patel",     email: "riya@mail.com",    phone: "97654 32109", bookings: 8,  joined: "Mar 2025", status: "Active" },
  { id: 3, name: "Karan Mehta",    email: "karan@mail.com",   phone: "96543 21098", bookings: 22, joined: "Nov 2024", status: "Active" },
  { id: 4, name: "Priya Singh",    email: "priya@mail.com",   phone: "95432 10987", bookings: 5,  joined: "Apr 2025", status: "Active" },
  { id: 5, name: "Dev Kumar",      email: "dev@mail.com",     phone: "94321 09876", bookings: 3,  joined: "May 2025", status: "Banned" },
  { id: 6, name: "Sneha Reddy",    email: "sneha@mail.com",   phone: "93210 98765", bookings: 19, joined: "Feb 2025", status: "Active" },
];
const initOffers: Offer[] = [
  { id: 1, title: "Weekend Warrior", desc: "20% off on Sat & Sun bookings", discount: "20%",  valid: "31 Dec 2026", active: true  },
  { id: 2, title: "Early Bird",      desc: "₹100 off slots before 6 PM",    discount: "₹100", valid: "30 Sep 2026", active: true  },
  { id: 3, title: "Team of 10",      desc: "Free extra hour for 10+ players",discount: "Free hour",valid: "31 Dec 2026", active: false },
];
const initCoupons: Coupon[] = [
  { id: 1, code: "PLAY50",    discount: "₹50",  uses: 42, maxUses: 100, expiry: "31 Dec 2026", active: true  },
  { id: 2, code: "NEWUSER",   discount: "₹100", uses: 18, maxUses: 50,  expiry: "30 Sep 2026", active: true  },
  { id: 3, code: "CRICKET20", discount: "20%",  uses: 7,  maxUses: 30,  expiry: "31 Jul 2026", active: false },
];

const revenueData = [
  { day: "Mon", revenue: 12400 }, { day: "Tue", revenue: 18200 },
  { day: "Wed", revenue: 15600 }, { day: "Thu", revenue: 22100 },
  { day: "Fri", revenue: 28400 }, { day: "Sat", revenue: 34800 },
  { day: "Sun", revenue: 31200 },
];
const bookingData = [
  { time: "5PM", bookings: 4 }, { time: "6PM", bookings: 8 },
  { time: "7PM", bookings: 12 },{ time: "8PM", bookings: 10 },
  { time: "9PM", bookings: 9 }, { time: "10PM",bookings: 6 },
  { time: "11PM",bookings: 3 },
];
const pieData = [
  { name: "Indoor",   value: 58, color: "var(--lime)" },
  { name: "Outdoor",  value: 24, color: "var(--sky)"  },
  { name: "Pro Nets", value: 18, color: "var(--orange)"},
];
const recentBookings = [
  { id: "BP-1024", user: "Arjun Sharma",  turf: "The Green Box",   time: "7PM–8PM",   amount: "₹418",  status: "Confirmed" },
  { id: "BP-1023", user: "Riya Patel",    turf: "SixHitter Arena", time: "6PM–7PM",   amount: "₹618",  status: "Confirmed" },
  { id: "BP-1022", user: "Karan Mehta",   turf: "Rooftop Cage",    time: "8PM–9PM",   amount: "₹468",  status: "Waitlist"  },
  { id: "BP-1021", user: "Priya Singh",   turf: "Yorker Yard",     time: "9PM–10PM",  amount: "₹398",  status: "Confirmed" },
  { id: "BP-1020", user: "Dev Kumar",     turf: "Boundary Box",    time: "10PM–11PM", amount: "₹718",  status: "Cancelled" },
];

const sideNavItems = [
  { key: "Overview",  icon: "📊" },
  { key: "Bookings",  icon: "📅" },
  { key: "Turfs",     icon: "🏟️" },
  { key: "Users",     icon: "👥" },
  { key: "Offers",    icon: "🎁" },
  { key: "Coupons",   icon: "🎟️" },
  { key: "Content",   icon: "✏️" },
  { key: "Insights",  icon: "📈" },
];

/* ── Reusable modal ────────────────────────────── */
function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ background: "rgba(0,0,0,0.4)", backdropFilter: "blur(4px)" }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0 }} transition={{ duration: 0.25, ease: [0.2, 0.7, 0, 1] }}
          className="bg-card card-soft rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between px-7 py-5 border-b border-border">
            <h3 className="font-display font-extrabold uppercase text-lg">{title}</h3>
            <button onClick={onClose} className="size-8 rounded-xl bg-secondary flex items-center justify-center text-muted-foreground hover:text-ink hover:bg-lime/20 transition-all text-lg font-bold">×</button>
          </div>
          <div className="p-7">{children}</div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function Field({ label, defaultValue = "", type = "text", ...props }: { label: string; defaultValue?: string; type?: string; [k: string]: unknown }) {
  return (
    <div>
      <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5 block">{label}</label>
      <input type={type} defaultValue={defaultValue}
        className="w-full rounded-xl bg-secondary border border-border px-4 py-2.5 text-sm outline-none focus:border-lime transition-colors"
        {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
      />
    </div>
  );
}

/* ══════════════════════════════════════════════
   SECTION PANELS
══════════════════════════════════════════════ */

/* ── Overview ── */
function OverviewPanel() {
  const metrics = [
    { v: "₹1.63L", k: "Today's Revenue",  bg: "bg-lime",   icon: "💰" },
    { v: "52",     k: "Bookings Today",    bg: "bg-sky",    icon: "📅" },
    { v: "48",     k: "Active Turfs",      bg: "bg-yellow", icon: "⚡" },
    { v: "94%",    k: "Occupancy Rate",    bg: "bg-pink",   icon: "📊" },
  ];
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {metrics.map((m, i) => (
          <motion.div key={m.k} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }} whileHover={{ y: -4 }}
            className={`${m.bg} text-ink rounded-2xl p-5`}>
            <div className="text-2xl mb-2">{m.icon}</div>
            <div className="font-display font-extrabold text-2xl md:text-3xl">{m.v}</div>
            <div className="text-ink/70 text-[10px] uppercase tracking-widest font-bold mt-1">{m.k}</div>
          </motion.div>
        ))}
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card-soft rounded-2xl p-6">
          <h3 className="font-bold uppercase text-sm tracking-widest text-muted-foreground mb-5">Weekly Revenue</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={revenueData} barSize={28}>
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#888" }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "12px", fontSize: "12px" }}
                formatter={(v: number) => [`₹${v.toLocaleString()}`, "Revenue"]} />
              <Bar dataKey="revenue" fill="var(--lime)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card-soft rounded-2xl p-6">
          <h3 className="font-bold uppercase text-sm tracking-widest text-muted-foreground mb-5">Bookings by Slot</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={bookingData}>
              <XAxis dataKey="time" tick={{ fontSize: 11, fill: "#888" }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "12px", fontSize: "12px" }}
                formatter={(v: number) => [v, "Bookings"]} />
              <Line type="monotone" dataKey="bookings" stroke="var(--sky)" strokeWidth={3} dot={{ fill: "var(--sky)", r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      <RecentBookingsTable />
    </div>
  );
}

/* ── Bookings ── */
function BookingsPanel() {
  return (
    <div className="space-y-4">
      <div className="flex gap-3 flex-wrap">
        {["All", "Confirmed", "Waitlist", "Cancelled"].map((f) => (
          <button key={f} className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${f === "All" ? "bg-ink text-cream" : "bg-secondary hover:bg-lime hover:text-ink"}`}>{f}</button>
        ))}
        <input placeholder="Search by user or ID…" className="ml-auto px-4 py-2 rounded-xl bg-secondary border border-border text-sm outline-none focus:border-lime transition-colors w-48" />
      </div>
      <RecentBookingsTable showAll />
    </div>
  );
}

function RecentBookingsTable({ showAll = false }: { showAll?: boolean }) {
  const rows = showAll ? [...recentBookings, ...recentBookings] : recentBookings;
  return (
    <div className="card-soft rounded-2xl overflow-hidden">
      <div className="px-6 py-4 border-b border-border flex items-center justify-between">
        <h3 className="font-bold uppercase text-sm tracking-widest">Recent Bookings</h3>
        <span className="text-xs text-muted-foreground font-semibold">Last 24 hours</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-muted-foreground text-[10px] uppercase tracking-widest bg-secondary">
            <tr>{["ID", "User", "Turf", "Time", "Amount", "Status", ""].map((h) => <th key={h} className="px-5 py-3 font-bold">{h}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((b, i) => (
              <tr key={i} className="border-t border-border hover:bg-secondary/50 transition-colors">
                <td className="px-5 py-4 font-mono font-bold text-orange text-xs">{b.id}</td>
                <td className="px-5 py-4 font-semibold">{b.user}</td>
                <td className="px-5 py-4 text-muted-foreground">{b.turf}</td>
                <td className="px-5 py-4 font-mono text-xs">{b.time}</td>
                <td className="px-5 py-4 font-bold">{b.amount}</td>
                <td className="px-5 py-4">
                  <span className={`text-[10px] font-extrabold px-3 py-1 rounded-full ${
                    b.status === "Confirmed" ? "bg-lime/20 text-ink" :
                    b.status === "Waitlist"  ? "bg-sky/15 text-sky" : "bg-destructive/15 text-destructive"
                  }`}>{b.status}</span>
                </td>
                <td className="px-5 py-4 text-right text-xs text-muted-foreground font-bold hover:text-ink cursor-pointer">View →</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ── Turfs CRUD ── */
function TurfsPanel() {
  const [turfs, setTurfs]       = useState<Turf[]>(initTurfs);
  const [modal, setModal]       = useState<"add" | "edit" | null>(null);
  const [editing, setEditing]   = useState<Turf | null>(null);
  const [form, setForm]         = useState({ name: "", area: "", price: "", capacity: "", type: "Indoor" });
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const openAdd  = () => { setForm({ name:"",area:"",price:"",capacity:"",type:"Indoor" }); setModal("add"); };
  const openEdit = (t: Turf) => { setEditing(t); setForm({ name:t.name,area:t.area,price:String(t.price),capacity:String(t.capacity),type:t.type }); setModal("edit"); };
  const save = () => {
    if (modal === "add") {
      setTurfs(prev => [...prev, { id: Date.now(), name:form.name, area:form.area, price:Number(form.price), capacity:Number(form.capacity), type:form.type, status:"Active" }]);
    } else if (editing) {
      setTurfs(prev => prev.map(t => t.id === editing.id ? { ...t, ...form, price:Number(form.price), capacity:Number(form.capacity) } : t));
    }
    setModal(null);
  };
  const toggleStatus = (id: number) => setTurfs(prev => prev.map(t => t.id === id ? { ...t, status: t.status === "Active" ? "Inactive" : "Active" } : t));
  const confirmDelete = () => { setTurfs(prev => prev.filter(t => t.id !== deleteId)); setDeleteId(null); };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <p className="text-sm text-muted-foreground">{turfs.length} turfs total · {turfs.filter(t=>t.status==="Active").length} active</p>
        <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
          onClick={openAdd}
          className="px-5 py-2.5 bg-lime text-ink rounded-xl font-bold text-sm shadow-lime hover:shadow-none transition-all flex items-center gap-2">
          + Add New Turf
        </motion.button>
      </div>

      <div className="card-soft rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-muted-foreground text-[10px] uppercase tracking-widest bg-secondary">
              <tr>{["Turf Name","Location","Price/hr","Capacity","Type","Status","Actions"].map(h=><th key={h} className="px-5 py-3 font-bold">{h}</th>)}</tr>
            </thead>
            <tbody>
              {turfs.map((t, i) => (
                <motion.tr key={t.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                  className="border-t border-border hover:bg-secondary/40 transition-colors">
                  <td className="px-5 py-4 font-bold">{t.name}</td>
                  <td className="px-5 py-4 text-muted-foreground">{t.area}</td>
                  <td className="px-5 py-4 font-mono font-bold">₹{t.price}</td>
                  <td className="px-5 py-4">{t.capacity} players</td>
                  <td className="px-5 py-4"><span className="px-2.5 py-1 bg-secondary rounded-lg text-xs font-semibold">{t.type}</span></td>
                  <td className="px-5 py-4">
                    <button onClick={() => toggleStatus(t.id)}
                      className={`text-[10px] font-extrabold px-3 py-1 rounded-full cursor-pointer transition-all hover:opacity-80 ${t.status==="Active"?"bg-lime/20 text-ink":"bg-secondary text-muted-foreground"}`}>
                      {t.status}
                    </button>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(t)} className="px-3 py-1.5 rounded-lg bg-sky/10 text-sky text-xs font-bold hover:bg-sky hover:text-white transition-all">Edit</button>
                      <button onClick={() => setDeleteId(t.id)} className="px-3 py-1.5 rounded-lg bg-destructive/10 text-destructive text-xs font-bold hover:bg-destructive hover:text-white transition-all">Delete</button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {modal && (
        <Modal title={modal === "add" ? "Add New Turf" : "Edit Turf"} onClose={() => setModal(null)}>
          <div className="space-y-4">
            <Field label="Turf Name" defaultValue={form.name} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm(f=>({...f,name:e.target.value}))} />
            <Field label="Location / Area" defaultValue={form.area} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm(f=>({...f,area:e.target.value}))} />
            <div className="grid grid-cols-2 gap-4">
              <Field label="Price per hour (₹)" type="number" defaultValue={form.price} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm(f=>({...f,price:e.target.value}))} />
              <Field label="Capacity (players)" type="number" defaultValue={form.capacity} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm(f=>({...f,capacity:e.target.value}))} />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5 block">Type</label>
              <select value={form.type} onChange={(e) => setForm(f=>({...f,type:e.target.value}))}
                className="w-full rounded-xl bg-secondary border border-border px-4 py-2.5 text-sm outline-none focus:border-lime transition-colors">
                {["Indoor","Outdoor","Pro Nets","Box Net"].map(t=><option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="flex gap-3 pt-2">
              <motion.button whileTap={{ scale: 0.97 }} onClick={save}
                className="flex-1 py-3 bg-lime text-ink font-bold rounded-xl shadow-lime hover:shadow-none transition-all">
                {modal === "add" ? "Add Turf" : "Save Changes"}
              </motion.button>
              <button onClick={() => setModal(null)} className="px-6 py-3 bg-secondary rounded-xl font-bold hover:bg-border transition-colors">Cancel</button>
            </div>
          </div>
        </Modal>
      )}

      {/* Delete confirm */}
      {deleteId && (
        <Modal title="Delete Turf" onClose={() => setDeleteId(null)}>
          <p className="text-muted-foreground mb-6">Are you sure you want to delete this turf? All future bookings will be cancelled.</p>
          <div className="flex gap-3">
            <button onClick={confirmDelete} className="flex-1 py-3 bg-destructive text-white font-bold rounded-xl hover:opacity-90 transition-opacity">Yes, Delete</button>
            <button onClick={() => setDeleteId(null)} className="px-6 py-3 bg-secondary rounded-xl font-bold">Cancel</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ── Users ── */
function UsersPanel() {
  const [users, setUsers]       = useState<StoredUser[]>(() => getUsers());
  const [search, setSearch]     = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = users.filter(u =>
    `${u.firstName} ${u.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const toggleBan = (id: string) => {
    const user = users.find(u => u.id === id);
    if (!user) return;
    const next = user.status === "Active" ? "Banned" : "Active";
    updateStoredUser(id, { status: next });
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status: next } : u));
  };

  const confirmDelete = () => {
    if (!deleteId) return;
    deleteStoredUser(deleteId);
    setUsers(prev => prev.filter(u => u.id !== deleteId));
    setDeleteId(null);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3 flex-wrap">
        <p className="text-sm text-muted-foreground">{users.length} users · {users.filter(u=>u.status==="Active").length} active</p>
        <input value={search} onChange={e=>setSearch(e.target.value)}
          placeholder="Search users…"
          className="ml-auto px-4 py-2 rounded-xl bg-secondary border border-border text-sm outline-none focus:border-lime transition-colors w-56" />
      </div>

      {users.length === 0 ? (
        <div className="card-soft rounded-2xl p-16 text-center">
          <p className="text-4xl mb-3">👥</p>
          <p className="font-display font-extrabold uppercase text-lg mb-1">No registered users yet</p>
          <p className="text-sm text-muted-foreground">Users will appear here once they sign up.</p>
        </div>
      ) : (
        <div className="card-soft rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-muted-foreground text-[10px] uppercase tracking-widest bg-secondary">
                <tr>{["Name","Email","Phone","Joined","Status","Actions"].map(h=><th key={h} className="px-5 py-3 font-bold">{h}</th>)}</tr>
              </thead>
              <tbody>
                {filtered.map((u, i) => (
                  <motion.tr key={u.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                    className="border-t border-border hover:bg-secondary/40 transition-colors">
                    <td className="px-5 py-4 font-bold">{u.firstName} {u.lastName}</td>
                    <td className="px-5 py-4 text-muted-foreground text-xs">{u.email}</td>
                    <td className="px-5 py-4 font-mono text-xs">{u.phone}</td>
                    <td className="px-5 py-4 text-muted-foreground text-xs">{u.joined}</td>
                    <td className="px-5 py-4">
                      <span className={`text-[10px] font-extrabold px-3 py-1 rounded-full ${u.status==="Active"?"bg-lime/20 text-ink":"bg-destructive/15 text-destructive"}`}>{u.status}</span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex gap-2">
                        <button onClick={() => toggleBan(u.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${u.status==="Active"?"bg-orange/10 text-orange hover:bg-orange hover:text-white":"bg-lime/10 text-lime hover:bg-lime hover:text-ink"}`}>
                          {u.status==="Active"?"Ban":"Unban"}
                        </button>
                        <button onClick={() => setDeleteId(u.id)} className="px-3 py-1.5 rounded-lg bg-destructive/10 text-destructive text-xs font-bold hover:bg-destructive hover:text-white transition-all">Delete</button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {deleteId && (
        <Modal title="Delete User" onClose={() => setDeleteId(null)}>
          <p className="text-muted-foreground mb-6">This will permanently delete the user and all their data.</p>
          <div className="flex gap-3">
            <button onClick={confirmDelete} className="flex-1 py-3 bg-destructive text-white font-bold rounded-xl hover:opacity-90 transition-opacity">Yes, Delete</button>
            <button onClick={() => setDeleteId(null)} className="px-6 py-3 bg-secondary rounded-xl font-bold">Cancel</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ── Offers ── */
function OffersPanel() {
  const [offers, setOffers] = useState<Offer[]>(initOffers);
  const [modal, setModal]   = useState(false);
  const [editing, setEditing] = useState<Offer | null>(null);
  const [form, setForm]     = useState({ title:"",desc:"",discount:"",valid:"" });

  const openAdd  = () => { setEditing(null); setForm({title:"",desc:"",discount:"",valid:""}); setModal(true); };
  const openEdit = (o: Offer) => { setEditing(o); setForm({title:o.title,desc:o.desc,discount:o.discount,valid:o.valid}); setModal(true); };
  const save = () => {
    if (editing) {
      setOffers(p=>p.map(o=>o.id===editing.id?{...o,...form}:o));
    } else {
      setOffers(p=>[...p,{id:Date.now(),...form,active:true}]);
    }
    setModal(false);
  };
  const toggle  = (id: number) => setOffers(p=>p.map(o=>o.id===id?{...o,active:!o.active}:o));
  const remove  = (id: number) => setOffers(p=>p.filter(o=>o.id!==id));

  return (
    <div className="space-y-5">
      <div className="flex justify-between items-center flex-wrap gap-3">
        <p className="text-sm text-muted-foreground">{offers.length} offers · {offers.filter(o=>o.active).length} active</p>
        <motion.button whileHover={{ scale: 1.03 }} onClick={openAdd}
          className="px-5 py-2.5 bg-lime text-ink rounded-xl font-bold text-sm shadow-lime flex items-center gap-2">
          + Add Offer
        </motion.button>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {offers.map((o) => (
          <motion.div key={o.id} whileHover={{ y: -3 }}
            className={`card-soft rounded-2xl p-5 border-l-4 transition-all ${o.active?"border-lime":"border-border"}`}>
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="font-bold">{o.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{o.desc}</p>
              </div>
              <span className="text-lg font-display font-extrabold text-lime ml-2 whitespace-nowrap">{o.discount}</span>
            </div>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold mb-4">Valid till {o.valid}</p>
            <div className="flex gap-2">
              <button onClick={() => toggle(o.id)}
                className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${o.active?"bg-lime/15 text-lime hover:bg-lime hover:text-ink":"bg-secondary text-muted-foreground hover:bg-lime hover:text-ink"}`}>
                {o.active?"Active":"Inactive"}
              </button>
              <button onClick={() => openEdit(o)} className="px-3 py-2 rounded-lg bg-sky/10 text-sky text-xs font-bold hover:bg-sky hover:text-white transition-all">Edit</button>
              <button onClick={() => remove(o.id)} className="px-3 py-2 rounded-lg bg-destructive/10 text-destructive text-xs font-bold hover:bg-destructive hover:text-white transition-all">Del</button>
            </div>
          </motion.div>
        ))}
      </div>
      {modal && (
        <Modal title={editing ? "Edit Offer" : "Add New Offer"} onClose={() => setModal(false)}>
          <div className="space-y-4">
            <Field label="Offer Title" defaultValue={form.title} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm(f=>({...f,title:e.target.value}))} />
            <Field label="Description" defaultValue={form.desc} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm(f=>({...f,desc:e.target.value}))} />
            <div className="grid grid-cols-2 gap-4">
              <Field label="Discount (₹ or %)" defaultValue={form.discount} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm(f=>({...f,discount:e.target.value}))} />
              <Field label="Valid Till" type="date" defaultValue={form.valid} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm(f=>({...f,valid:e.target.value}))} />
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={save} className="flex-1 py-3 bg-lime text-ink font-bold rounded-xl shadow-lime">{editing?"Save":"Add Offer"}</button>
              <button onClick={() => setModal(false)} className="px-6 py-3 bg-secondary rounded-xl font-bold">Cancel</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ── Coupons ── */
function CouponsPanel() {
  const [coupons, setCoupons] = useState<Coupon[]>(initCoupons);
  const [modal, setModal]     = useState(false);
  const [form, setForm]       = useState({ code:"",discount:"",maxUses:"",expiry:"" });

  const save = () => {
    setCoupons(p=>[...p,{id:Date.now(),code:form.code.toUpperCase(),discount:form.discount,uses:0,maxUses:Number(form.maxUses),expiry:form.expiry,active:true}]);
    setModal(false);
  };
  const toggle = (id: number) => setCoupons(p=>p.map(c=>c.id===id?{...c,active:!c.active}:c));
  const remove = (id: number) => setCoupons(p=>p.filter(c=>c.id!==id));

  return (
    <div className="space-y-5">
      <div className="flex justify-between items-center flex-wrap gap-3">
        <p className="text-sm text-muted-foreground">{coupons.length} coupons · {coupons.filter(c=>c.active).length} active</p>
        <motion.button whileHover={{ scale: 1.03 }} onClick={() => { setForm({code:"",discount:"",maxUses:"",expiry:""}); setModal(true); }}
          className="px-5 py-2.5 bg-lime text-ink rounded-xl font-bold text-sm shadow-lime flex items-center gap-2">
          + Generate Coupon
        </motion.button>
      </div>
      <div className="card-soft rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="text-left text-muted-foreground text-[10px] uppercase tracking-widest bg-secondary">
            <tr>{["Code","Discount","Uses","Max Uses","Expiry","Status","Actions"].map(h=><th key={h} className="px-5 py-3 font-bold">{h}</th>)}</tr>
          </thead>
          <tbody>
            {coupons.map((c, i) => (
              <motion.tr key={c.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                className="border-t border-border hover:bg-secondary/40 transition-colors">
                <td className="px-5 py-4 font-mono font-extrabold text-sky text-sm">{c.code}</td>
                <td className="px-5 py-4 font-bold text-lime">{c.discount}</td>
                <td className="px-5 py-4">{c.uses}</td>
                <td className="px-5 py-4 text-muted-foreground">{c.maxUses}</td>
                <td className="px-5 py-4 text-xs text-muted-foreground">{c.expiry}</td>
                <td className="px-5 py-4">
                  <span className={`text-[10px] font-extrabold px-3 py-1 rounded-full ${c.active?"bg-lime/20 text-ink":"bg-secondary text-muted-foreground"}`}>{c.active?"Active":"Inactive"}</span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex gap-2">
                    <button onClick={() => toggle(c.id)} className="px-3 py-1.5 rounded-lg bg-orange/10 text-orange text-xs font-bold hover:bg-orange hover:text-white transition-all">{c.active?"Disable":"Enable"}</button>
                    <button onClick={() => remove(c.id)} className="px-3 py-1.5 rounded-lg bg-destructive/10 text-destructive text-xs font-bold hover:bg-destructive hover:text-white transition-all">Del</button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      {modal && (
        <Modal title="Generate Coupon Code" onClose={() => setModal(false)}>
          <div className="space-y-4">
            <Field label="Coupon Code" defaultValue={form.code} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm(f=>({...f,code:e.target.value}))} />
            <Field label="Discount (e.g. ₹50 or 20%)" defaultValue={form.discount} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm(f=>({...f,discount:e.target.value}))} />
            <div className="grid grid-cols-2 gap-4">
              <Field label="Max Uses" type="number" defaultValue={form.maxUses} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm(f=>({...f,maxUses:e.target.value}))} />
              <Field label="Expiry Date" type="date" defaultValue={form.expiry} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm(f=>({...f,expiry:e.target.value}))} />
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={save} className="flex-1 py-3 bg-lime text-ink font-bold rounded-xl shadow-lime">Create Coupon</button>
              <button onClick={() => setModal(false)} className="px-6 py-3 bg-secondary rounded-xl font-bold">Cancel</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ── Content editor ── */
function ContentPanel() {
  const [content, setContent] = useState({
    heroTitle:    "Box cricket, on tap.",
    heroSubtitle: "Find your local box cricket turf, pick a time, and play. Caged turfs, real wickets, instant booking — no calls, no chasing.",
    heroCtaText:  "BOOK YOUR TURF",
    footerHeading:"Grab the bat. Book your turf.",
    footerSubtext:"Open 7 days a week. Pay only for what you play.",
    whatsappNum:  "919999999999",
    upiId:        "boxplay@ybl",
    bankName:     "HDFC Bank",
    accountNo:    "1234 5678 9012 3456",
    ifsc:         "HDFC0001234",
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2500); };

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card-soft rounded-2xl p-6 space-y-4">
          <h3 className="font-bold uppercase text-sm tracking-widest text-muted-foreground">🏠 Homepage Text</h3>
          {[
            { label:"Hero Headline", key:"heroTitle" as keyof typeof content },
            { label:"Hero Sub-text", key:"heroSubtitle" as keyof typeof content },
            { label:"CTA Button Text", key:"heroCtaText" as keyof typeof content },
          ].map(({ label, key }) => (
            <div key={key}>
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5 block">{label}</label>
              <input value={content[key]} onChange={e=>setContent(c=>({...c,[key]:e.target.value}))}
                className="w-full rounded-xl bg-secondary border border-border px-4 py-2.5 text-sm outline-none focus:border-lime transition-colors" />
            </div>
          ))}
        </div>

        <div className="card-soft rounded-2xl p-6 space-y-4">
          <h3 className="font-bold uppercase text-sm tracking-widest text-muted-foreground">🦶 Footer Text</h3>
          {[
            { label:"Footer Heading", key:"footerHeading" as keyof typeof content },
            { label:"Footer Sub-text", key:"footerSubtext" as keyof typeof content },
          ].map(({ label, key }) => (
            <div key={key}>
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5 block">{label}</label>
              <input value={content[key]} onChange={e=>setContent(c=>({...c,[key]:e.target.value}))}
                className="w-full rounded-xl bg-secondary border border-border px-4 py-2.5 text-sm outline-none focus:border-lime transition-colors" />
            </div>
          ))}
        </div>

        <div className="card-soft rounded-2xl p-6 space-y-4">
          <h3 className="font-bold uppercase text-sm tracking-widest text-muted-foreground">💬 WhatsApp & UPI</h3>
          {[
            { label:"WhatsApp Number (with country code)", key:"whatsappNum" as keyof typeof content },
            { label:"UPI ID", key:"upiId" as keyof typeof content },
          ].map(({ label, key }) => (
            <div key={key}>
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5 block">{label}</label>
              <input value={content[key]} onChange={e=>setContent(c=>({...c,[key]:e.target.value}))}
                className="w-full rounded-xl bg-secondary border border-border px-4 py-2.5 text-sm outline-none focus:border-lime transition-colors" />
            </div>
          ))}
        </div>

        <div className="card-soft rounded-2xl p-6 space-y-4">
          <h3 className="font-bold uppercase text-sm tracking-widest text-muted-foreground">🏦 Bank Details</h3>
          {[
            { label:"Bank Name",      key:"bankName" as keyof typeof content },
            { label:"Account Number", key:"accountNo" as keyof typeof content },
            { label:"IFSC Code",      key:"ifsc" as keyof typeof content },
          ].map(({ label, key }) => (
            <div key={key}>
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5 block">{label}</label>
              <input value={content[key]} onChange={e=>setContent(c=>({...c,[key]:e.target.value}))}
                className="w-full rounded-xl bg-secondary border border-border px-4 py-2.5 text-sm outline-none focus:border-lime transition-colors" />
            </div>
          ))}
        </div>
      </div>

      <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handleSave}
        className={`px-8 py-3.5 rounded-xl font-bold text-sm transition-all ${saved ? "bg-lime/30 text-lime border border-lime/30" : "bg-lime text-ink shadow-lime hover:shadow-none"}`}>
        {saved ? "✓ Changes Saved!" : "SAVE ALL CHANGES"}
      </motion.button>
    </div>
  );
}

/* ── Insights ── */
function InsightsPanel() {
  const monthlyData = [
    { month:"Jan",revenue:82000,bookings:180},{ month:"Feb",revenue:96000,bookings:210},
    { month:"Mar",revenue:115000,bookings:250},{ month:"Apr",revenue:98000,bookings:220},
    { month:"May",revenue:134000,bookings:295},{ month:"Jun",revenue:142000,bookings:312},
  ];
  const kpis = [
    { v:"₹7.42L", k:"Revenue (6mo)",     color:"text-lime" },
    { v:"1,467",  k:"Total Bookings",     color:"text-sky" },
    { v:"₹506",   k:"Avg Booking Value",  color:"text-orange" },
    { v:"67%",    k:"Repeat Customers",   color:"text-pink" },
    { v:"4.87",   k:"Avg Review Score",   color:"text-yellow" },
    { v:"3.2 min",k:"Avg Booking Time",   color:"text-lime" },
  ];
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {kpis.map((k, i) => (
          <motion.div key={k.k} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
            whileHover={{ y: -3 }} className="card-soft rounded-2xl p-4 text-center">
            <div className={`font-display font-extrabold text-2xl ${k.color}`}>{k.v}</div>
            <div className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold mt-1 leading-tight">{k.k}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card-soft rounded-2xl p-6">
          <h3 className="font-bold uppercase text-sm tracking-widest text-muted-foreground mb-5">6-Month Revenue vs Bookings</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyData} barSize={20}>
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#888" }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "12px", fontSize: "12px" }}
                formatter={(v: number, n: string) => [n === "revenue" ? `₹${v.toLocaleString()}` : v, n === "revenue" ? "Revenue" : "Bookings"]} />
              <Bar dataKey="revenue" fill="var(--lime)" radius={[4,4,0,0]} />
              <Bar dataKey="bookings" fill="var(--sky)" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card-soft rounded-2xl p-6">
          <h3 className="font-bold uppercase text-sm tracking-widest text-muted-foreground mb-5">Bookings by Type</h3>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={4} dataKey="value">
                {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "12px", fontSize: "12px" }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-3">
            {pieData.map(p => (
              <div key={p.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2"><span className="size-2.5 rounded-full" style={{ background: p.color }} />{p.name}</div>
                <span className="font-bold">{p.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top turfs */}
      <div className="card-soft rounded-2xl p-6">
        <h3 className="font-bold uppercase text-sm tracking-widest text-muted-foreground mb-5">Top Performing Turfs</h3>
        <div className="space-y-3">
          {[
            { name:"The Green Box",    rev:"₹48,200", fill:87, color:"bg-lime" },
            { name:"SixHitter Arena",  rev:"₹62,400", fill:94, color:"bg-sky" },
            { name:"Rooftop Cage",     rev:"₹31,600", fill:72, color:"bg-orange" },
            { name:"Cover Drive Cage", rev:"₹27,800", fill:65, color:"bg-pink" },
          ].map((t) => (
            <div key={t.name} className="flex items-center gap-4">
              <span className="text-sm font-bold w-40 truncate">{t.name}</span>
              <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} whileInView={{ width: `${t.fill}%` }} viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className={`h-full ${t.color} rounded-full`} />
              </div>
              <span className="text-sm font-bold font-mono w-20 text-right">{t.rev}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════
   ADMIN LOGIN
══════════════════════════════════════════════ */
function AdminLogin({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setTimeout(() => {
      if (email === "admin@boxplay.com" && password === "Admin@123") {
        localStorage.setItem("admin_session", "1");
        onLogin();
      } else {
        setError("Invalid credentials. Please try again.");
      }
      setLoading(false);
    }, 700);
  };

  return (
    <div className="min-h-screen bg-secondary flex items-center justify-center px-4">
      <div className="absolute -top-32 -left-32 size-[400px] bg-lime/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 size-[400px] bg-sky/15 blur-[120px] rounded-full pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.2, 0.7, 0, 1] as any }}
        className="relative w-full max-w-md"
      >
        <div className="card-soft rounded-[32px] p-8 bg-card">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-8">
            <div className="size-10 bg-lime rounded-xl flex items-center justify-center shadow-lime">
              <div className="size-4 bg-ink rounded-sm rotate-45" />
            </div>
            <div>
              <span className="font-display font-extrabold text-xl uppercase">Box<span className="text-lime">Play</span></span>
              <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">Admin Portal</p>
            </div>
          </div>

          <h1 className="font-display font-extrabold text-3xl uppercase mb-1">Welcome back</h1>
          <p className="text-sm text-muted-foreground mb-8">Sign in to access the admin dashboard.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5 block">Email</label>
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="admin@boxplay.com" required autoComplete="email"
                className="w-full rounded-xl bg-secondary border border-border px-4 py-3 text-sm outline-none focus:border-lime transition-colors"
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5 block">Password</label>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••" required autoComplete="current-password"
                  className="w-full rounded-xl bg-secondary border border-border px-4 py-3 pr-12 text-sm outline-none focus:border-lime transition-colors"
                />
                <button type="button" onClick={() => setShowPw(p => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-ink transition-colors p-1">
                  {showPw ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  )}
                </button>
              </div>
            </div>

            {error && (
              <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                className="text-xs font-bold text-destructive bg-destructive/10 px-4 py-2.5 rounded-xl">
                {error}
              </motion.p>
            )}

            <motion.button
              type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              disabled={loading}
              className="w-full py-3.5 bg-lime text-ink font-bold rounded-2xl shadow-lime hover:shadow-none transition-all disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {loading ? (
                <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
              ) : null}
              {loading ? "Signing in…" : "SIGN IN"}
            </motion.button>
          </form>

          <p className="text-center text-xs text-muted-foreground mt-6">
            Only authorised admins can access this panel.
          </p>
        </div>
      </motion.div>
    </div>
  );
}

/* ══════════════════════════════════════════════
   MAIN ADMIN PAGE
══════════════════════════════════════════════ */
function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const [activeNav, setActiveNav] = useState("Overview");

  const panels: Record<string, React.ReactNode> = {
    Overview: <OverviewPanel />,
    Bookings: <BookingsPanel />,
    Turfs:    <TurfsPanel />,
    Users:    <UsersPanel />,
    Offers:   <OffersPanel />,
    Coupons:  <CouponsPanel />,
    Content:  <ContentPanel />,
    Insights: <InsightsPanel />,
  };

  return (
    <div className="min-h-screen bg-secondary flex">
      {/* Sidebar */}
      <motion.aside initial={{ x: -60, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.2, 0.7, 0, 1] }}
        className="w-60 bg-card border-r border-border flex flex-col fixed h-full z-40 hidden lg:flex">
        <div className="p-6 border-b border-border">
          <Link to="/" className="flex items-center gap-2">
            <div className="size-8 bg-lime rounded-lg flex items-center justify-center shadow-lime">
              <div className="size-3 bg-ink rounded-sm rotate-45" />
            </div>
            <span className="font-display font-extrabold uppercase text-base">Box<span className="text-lime">Play</span></span>
          </Link>
          <p className="text-[10px] text-muted-foreground mt-1 font-semibold uppercase tracking-widest">Admin Panel</p>
        </div>

        <nav className="flex-1 p-4 space-y-0.5 overflow-y-auto">
          {sideNavItems.map((item) => (
            <motion.button key={item.key} onClick={() => setActiveNav(item.key)}
              whileHover={{ x: 3 }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center gap-2.5 ${
                activeNav === item.key ? "bg-lime text-ink shadow-lime" : "text-muted-foreground hover:text-ink hover:bg-secondary"
              }`}>
              <span>{item.icon}</span>{item.key}
            </motion.button>
          ))}
        </nav>

        <div className="p-4 border-t border-border space-y-2">
          <div className="flex items-center gap-3 px-2">
            <div className="size-8 bg-orange rounded-full flex items-center justify-center text-xs font-bold text-white">A</div>
            <div>
              <p className="text-xs font-bold">Admin User</p>
              <p className="text-[10px] text-muted-foreground">admin@boxplay.com</p>
            </div>
          </div>
          <button onClick={onLogout}
            className="w-full text-left px-4 py-2 rounded-xl text-xs font-bold text-destructive hover:bg-destructive/10 transition-colors flex items-center gap-2">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            Logout
          </button>
        </div>
      </motion.aside>

      {/* Content */}
      <div className="flex-1 lg:ml-60 min-h-screen flex flex-col">
        <motion.header initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5 }}
          className="bg-card border-b border-border px-6 py-4 flex items-center justify-between sticky top-0 z-30">
          <div>
            <h1 className="font-display font-extrabold uppercase text-xl flex items-center gap-2">
              {sideNavItems.find(n=>n.key===activeNav)?.icon} {activeNav}
            </h1>
            <p className="text-xs text-muted-foreground">Tuesday, 27 May 2026</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="size-9 rounded-xl bg-secondary border border-border flex items-center justify-center hover:bg-lime hover:border-lime transition-all relative">
              <span className="text-sm">🔔</span>
              <span className="absolute -top-1 -right-1 size-4 bg-orange rounded-full text-[9px] font-bold text-white flex items-center justify-center">3</span>
            </button>
            <Link to="/" className="px-4 py-2 bg-lime text-ink rounded-xl text-xs font-bold hover:shadow-lime transition-all">
              ← Back to site
            </Link>
          </div>
        </motion.header>

        {/* Mobile nav tabs */}
        <div className="lg:hidden flex gap-1 overflow-x-auto p-3 bg-card border-b border-border">
          {sideNavItems.map(item => (
            <button key={item.key} onClick={() => setActiveNav(item.key)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${activeNav===item.key?"bg-lime text-ink":"bg-secondary text-muted-foreground"}`}>
              {item.icon} {item.key}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={activeNav}
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.25 }}
            className="p-6">
            {panels[activeNav]}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function AdminPage() {
  const [authed, setAuthed] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("admin_session") === "1";
  });

  if (!authed) return <AdminLogin onLogin={() => setAuthed(true)} />;
  return <AdminDashboard onLogout={() => { localStorage.removeItem("admin_session"); setAuthed(false); }} />;
}
