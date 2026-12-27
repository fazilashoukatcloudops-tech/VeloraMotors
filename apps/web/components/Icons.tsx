export function SearchIcon({ className = "w-4 h-4" }: { className?: string }){
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}
export function ChevronDown({ className = "w-4 h-4" }: { className?: string }){
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}
export function CloseIcon({ className = "w-4 h-4" }: { className?: string }){
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M18 6 6 18" /><path d="m6 6 12 12" />
    </svg>
  );
}
export function BoltIcon({ className = "w-3.5 h-3.5" }: { className?: string }){
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M13 2 4.5 12.5 11 12.5 10 22 19.5 11.5 13 11.5 13 2z" />
    </svg>
  );
}
export function DropIcon({ className = "w-3.5 h-3.5" }: { className?: string }){
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2.5c-3.5 5-7 9-7 13a7 7 0 1 0 14 0c0-4-3.5-8-7-13z" />
    </svg>
  );
}
export function SparkIcon({ className = "w-3.5 h-3.5" }: { className?: string }){
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2 9.5 9.5 2 12l7.5 2.5L12 22l2.5-7.5L22 12l-7.5-2.5L12 2z" />
    </svg>
  );
}
