
export default function Logo(){
  return (
    <div className="flex items-center gap-2 font-semibold">
      <img src="/brand-logo.svg" alt="DailyGrocer" className="h-12 w-auto object-contain" />
      <span className="text-lg md:text-xl">DailyGrocer</span>
    </div>
  )
}
