"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function AdminLink() {
  const [isAdmin, setIsAdmin] = useState(false);
  useEffect(() => {
    setIsAdmin(localStorage.getItem("velora_role") === "admin");
  }, []);
  if (!isAdmin) return null;
  return <Link href="/admin" className="text-gold hover:opacity-80 transition">Admin</Link>;
}
