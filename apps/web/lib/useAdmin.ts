"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export function useAdmin() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  useEffect(() => {
    const user = localStorage.getItem("velora_user");
    const role = localStorage.getItem("velora_role");
    if (!user || role !== "admin") { router.replace("/login"); return; }
    setIsAdmin(true);
    setReady(true);
  }, [router]);
  return { ready, isAdmin };
}
