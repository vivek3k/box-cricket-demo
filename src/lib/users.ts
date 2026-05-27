export type StoredUser = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  joined: string;
  status: "Active" | "Banned";
};

const KEY = "bp_users";

export function getUsers(): StoredUser[] {
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; }
}

export function getUserByEmail(email: string): StoredUser | null {
  return getUsers().find(u => u.email.toLowerCase() === email.toLowerCase()) ?? null;
}

export function registerUser(
  data: Pick<StoredUser, "firstName" | "lastName" | "email" | "phone" | "password">
): StoredUser | { error: string } {
  const users = getUsers();
  if (users.some(u => u.email.toLowerCase() === data.email.toLowerCase())) {
    return { error: "An account with this email already exists." };
  }
  const user: StoredUser = {
    ...data,
    id: Date.now().toString(),
    joined: new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" }),
    status: "Active",
  };
  users.push(user);
  try { localStorage.setItem(KEY, JSON.stringify(users)); } catch {}
  return user;
}

export function updateUser(id: string, updates: Partial<StoredUser>): void {
  const users = getUsers().map(u => u.id === id ? { ...u, ...updates } : u);
  try { localStorage.setItem(KEY, JSON.stringify(users)); } catch {}
}

export function deleteUser(id: string): void {
  const users = getUsers().filter(u => u.id !== id);
  try { localStorage.setItem(KEY, JSON.stringify(users)); } catch {}
}

export function validateLogin(email: string, password: string): StoredUser | null {
  const user = getUserByEmail(email);
  if (!user || user.password !== password || user.status === "Banned") return null;
  return user;
}
