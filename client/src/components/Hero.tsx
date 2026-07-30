function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center min-h-[80vh] px-6">

      <h1 className="text-6xl font-bold text-gray-900">
        Ace Your Placements with
        <span className="text-blue-600"> PrepTrack</span>
      </h1>

      <p className="mt-6 text-xl text-gray-600 max-w-3xl">
        Track DSA, aptitude, CS subjects, resumes, company applications,
        and interview preparation in one platform.
      </p>

      <div className="mt-8 flex gap-4">
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg">
          Get Started
        </button>

        <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg">
          Learn More
        </button>
      </div>

    </section>
  );
}

export default Hero;