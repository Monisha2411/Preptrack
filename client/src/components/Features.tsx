function Features() {
  const features = [
    {
      title: "DSA Tracker",
      description: "Track solved problems and monitor your coding progress."
    },
    {
      title: "Company Tracker",
      description: "Manage all your job and internship applications."
    },
    {
      title: "Resume Manager",
      description: "Upload and maintain different resume versions."
    },
    {
      title: "CS Subjects",
      description: "Study Operating Systems, DBMS, CN, and OOP in one place."
    },
    {
      title: "Notes",
      description: "Save interview notes and revision points."
    },
    {
      title: "Analytics",
      description: "Visualize your placement preparation progress."
    }
  ];

  return (
    <section className="py-20 px-10 bg-gray-100">
      <h2 className="text-4xl font-bold text-center mb-12">
        Everything You Need for Placements
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="bg-white p-6 rounded-xl shadow-md"
          >
            <h3 className="text-2xl font-semibold mb-4">
              {feature.title}
            </h3>

            <p className="text-gray-600">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;