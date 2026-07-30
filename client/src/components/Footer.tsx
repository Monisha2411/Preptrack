function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">

        <div>
          <h2 className="text-2xl font-bold text-blue-400">
            PrepTrack
          </h2>

          <p className="mt-4 text-gray-400">
            Your complete placement preparation platform for DSA, aptitude,
            resumes, interview preparation, and company tracking.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">
            Quick Links
          </h3>

          <ul className="space-y-2 text-gray-400">
            <li>Home</li>
            <li>Features</li>
            <li>Login</li>
            <li>Register</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">
            Contact
          </h3>

          <p className="text-gray-400">
            support@preptrack.com
          </p>

          <p className="text-gray-400 mt-2">
            Built for students preparing for placements.
          </p>
        </div>

      </div>

      <div className="text-center text-gray-500 mt-10 border-t border-gray-700 pt-6">
        © 2026 PrepTrack. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;