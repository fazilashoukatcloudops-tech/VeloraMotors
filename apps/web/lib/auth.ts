"use client";
import { useEffect, useState } from "react";
export type User = { name: string; email: string; password: string; role: "customer" | "admin" };
const U_KEY = "v_users";
const S_KEY = "v_session";
function rd<T>(k: string, d: T): T { if (typeof window === "undefined") return d; try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : d; } catch { return d; } }
function wr(k: string, v: any) { if (typeof window === "undefined") return; try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
function emit() { if (typeof window !== "undefined") window.dispatchEvent(new Event("v-change")); }

function readUsers(): User[] {
  const users = rd<User[]>(U_KEY, []);
  if (!users.find(u => u.email === "admin@velora.com")) {
    users.push({ name: "Admin", email: "admin@velora.com", password: "admin123", role: "admin" });
    wr(U_KEY, users);
  }
  return users;
}

export function signup(name: string, email: string, password: string) {
  name = name.trim(); email = email.trim().toLowerCase();
  if (!name || !email || !password) return { ok: false as const, error: "All fields are required" };
  if (name.length < 2) return { ok: false as const, error: "Please enter your full name" };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false as const, error: "Please enter a valid email address" };
  if (password.length < 6) return { ok: false as const, error: "Password must be at least 6 characters" };
  const users = readUsers();
  if (users.find(u => u.email === email)) return { ok: false as const, error: "This email is already registered" };
  const user: User = { name, email, password, role: "customer" };
  users.push(user); wr(U_KEY, users); wr(S_KEY, user); emit();
  return { ok: true as const, user };
}

export function login(email: string, password: string) {
  email = email.trim().toLowerCase();
  const users = readUsers();
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return { ok: false as const, error: "Invalid email or password" };
  wr(S_KEY, user); emit();
  return { ok: true as const, user };
}

export function logout() {
  if (typeof window !== "undefined") { localStorage.removeItem(S_KEY); emit(); }
}

export function getSession(): User | null {
  if (typeof window === "undefined") return null;
  try { const r = localStorage.getItem(S_KEY); return r ? JSON.parse(r) : null; } catch { return null; }
}

export function useSession() {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const h = () => { setUser(getSession()); setReady(true); };
    h();
    window.addEventListener("v-change", h);
    window.addEventListener("storage", h);
    return () => { window.removeEventListener("v-change", h); window.removeEventListener("storage", h); };
  }, []);
  return { user, ready };
}
