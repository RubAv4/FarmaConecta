export default function PhoneIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="rounded-[36px] bg-teal-900/10 border border-teal-900/20 p-3 shadow">
        <div className="rounded-[28px] bg-white overflow-hidden">
          <div className="bg-teal-700 text-white text-center font-bold tracking-[.3em] py-3">PHARMACY</div>
          <div className="grid grid-cols-3 gap-3 p-4">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="h-14 rounded-md bg-teal-100/70 border border-teal-200" />
            ))}
          </div>
          <div className="p-4 flex items-center gap-3">
            <div className="h-16 w-16 rounded-full bg-amber-200/80 border border-amber-300" />
            <div>
              <div className="h-3 w-28 rounded bg-teal-200 mb-2"></div>
              <div className="h-3 w-40 rounded bg-teal-100"></div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-8 -right-6 flex items-end gap-3">
        <div className="h-28 w-20 bg-amber-300/70 border border-amber-400 rounded-md shadow" />
        <div className="h-24 w-36 bg-teal-200/80 border border-teal-300 rounded-md shadow flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="h-8 w-8 text-white"><path fill="currentColor" d="M11 7h2v4h4v2h-4v4h-2v-4H7v-2h4z"/></svg>
        </div>
      </div>
    </div>
  );
}
