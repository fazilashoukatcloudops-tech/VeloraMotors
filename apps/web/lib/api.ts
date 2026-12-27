import { CARS, type Car } from "./data";
const S = typeof window === "undefined";
const CAT = () => S ? (process.env.CATALOG_API_INTERNAL_URL || "http://localhost:3001") : "";
const BKG = () => S ? (process.env.BOOKING_API_INTERNAL_URL || "http://localhost:3002") : "";
async function j(url:string, opts?:RequestInit){
  const ctl = new AbortController(); const to = setTimeout(()=>ctl.abort(), 3000);
  try { const r = await fetch(url, { ...opts, signal: ctl.signal, cache: "no-store" }); if(!r.ok) throw new Error("bad"); return await r.json(); }
  finally { clearTimeout(to); }
}
export async function loadCars():Promise<Car[]>{
  try { const d = await j(`${CAT()}/api/cars`); if(Array.isArray(d) && d.length) return d; } catch {}
  return CARS;
}
export async function loadCar(slug:string):Promise<Car|null>{
  try { const d = await j(`${CAT()}/api/cars/${slug}`); if(d && d.slug) return d; } catch {}
  return CARS.find(c=>c.slug===slug) || null;
}
export async function saveCar(car:any, edit:boolean, role:string){
  const url = edit ? `/api/admin/cars/${car.slug}` : "/api/admin/cars";
  return j(url, { method: edit ? "PUT" : "POST", headers: { "Content-Type":"application/json", "x-user-role": role }, body: JSON.stringify(car) });
}
export async function deleteCarApi(slug:string, role:string){
  return j(`/api/admin/cars/${slug}`, { method: "DELETE", headers: { "x-user-role": role } });
}
export async function postTestDrive(user:string, body:any){
  return j("/api/bookings/test-drives", { method:"POST", headers:{ "Content-Type":"application/json", "x-user-id": user }, body: JSON.stringify(body) });
}
export async function postReservation(user:string, body:any){
  return j("/api/bookings/reservations", { method:"POST", headers:{ "Content-Type":"application/json", "x-user-id": user }, body: JSON.stringify(body) });
}
export async function myBookings(user:string){
  try { return await j("/api/bookings/me", { headers:{ "x-user-id": user } }); } catch { return { test_drives:[], reservations:[] }; }
}
export async function adminBookings(role:string){
  try { return await j("/api/admin/bookings", { headers:{ "x-user-role": role } }); } catch { return { test_drives:[], reservations:[] }; }
}
export async function adminAction(kind:string, id:any, action:string, role:string){
  const p = kind==="test-drive" ? `/api/admin/test-drives/${id}/${action}` : `/api/admin/reservations/${id}/${action}`;
  return j(p, { method:"POST", headers:{ "x-user-role": role } });
}
export async function adminStats(role:string){
  try { return await j("/api/admin/stats", { headers:{ "x-user-role": role } }); } catch { return { test_drives:{total:0,pending:0}, reservations:{total:0,active:0} }; }
}
