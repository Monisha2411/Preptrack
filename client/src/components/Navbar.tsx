function Navbar() {
  return (
    <nav className="bg-white shadow px-8 py-4 flex justify-between">
      <h1 className="text-2xl font-bold text-blue-600">
        PrepTrack
      </h1>

      <button className="bg-red-500 text-white px-4 py-2 rounded-lg">
        Logout
      </button>
    </nav>
  );
}

export default Navbar;