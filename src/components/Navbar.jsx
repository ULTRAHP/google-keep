function Navbar({ search, setSearch }) {
  return (
    <header className="bg-black shadow-sm border-b sticky top-0 z-50">
      <div className="px-4 py-3">

        {/* Top Row */}
        <div className="flex items-center justify-between">

          {/* Left Section */}
          <div className="flex items-center gap-3">
            <button className="text-2xl text-white">
              ☰
            </button>

            <div>
              <h1 className="font-bold text-lg md:text-xl text-yellow-500">
                Harsh Keep
              </h1>

              <p className="text-[10px] md:text-xs text-yellow-500">
                Smart Notes
              </p>
            </div>
          </div>

          {/* Profile */}
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-yellow-600 text-white flex items-center justify-center font-semibold">
            H
          </div>
        </div>

        {/* Search Bar */}
        <div className="mt-3 md:mt-0 md:absolute md:left-1/2 md:-translate-x-1/2 md:top-3 md:w-[450px]">

          <div className="flex items-center bg-slate-100 px-4 py-2 rounded-xl w-full">
            <span className="mr-2 text-gray-500">
              🔍
            </span>

            <input
              type="text"
              placeholder="Search Notes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent outline-none w-full text-sm"
            />
          </div>

        </div>

      </div>
    </header>
  );
}

export default Navbar;