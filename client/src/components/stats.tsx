function Stats() {
  const stats = [
    { number: "500+", label: "DSA Problems Tracked" },
    { number: "100+", label: "Companies to Prepare" },
    { number: "50+", label: "CS Topics" },
    { number: "24/7", label: "Available Online" }
  ];

  return (
    <section className="bg-blue-600 text-white py-20 px-8">
      <h2 className="text-4xl font-bold text-center mb-12">
        Why Students Choose PrepTrack
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((item) => (
          <div key={item.label} className="text-center">
            <h3 className="text-5xl font-bold">{item.number}</h3>
            <p className="mt-3 text-lg">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stats;