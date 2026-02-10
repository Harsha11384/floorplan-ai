function Header({ onViewSaved }) {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white shadow">
      <div>
        <h1 className="text-xl font-bold text-gray-800">
          FloorPlan AI
        </h1>
        <p className="text-sm text-gray-500">
          Design Your Dream Space
        </p>
      </div>

      <div className="flex gap-3">
        <button className="px-4 py-2 text-sm bg-gray-200 rounded hover:bg-gray-300">
          Save Plan
        </button>

        <button className="px-4 py-2 text-sm bg-gray-200 rounded hover:bg-gray-300">
          New Plan
        </button>
        
        <button
  onClick={onViewSaved}
  className="px-4 py-2 bg-black text-white rounded"
>
  View Saved
</button>

      </div>
    </header>
  );
}

export default Header;
