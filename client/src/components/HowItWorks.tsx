function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Create Your Account",
      description: "Sign up and set up your PrepTrack profile."
    },
    {
      number: "02",
      title: "Plan Your Preparation",
      description: "Choose your target companies and start tracking your progress."
    },
    {
      number: "03",
      title: "Get Placement Ready",
      description: "Practice consistently and monitor your readiness with analytics."
    }
  ];

  return (
    <section className="py-20 px-8 bg-white">
      <h2 className="text-4xl font-bold text-center mb-12">
        How PrepTrack Works
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {steps.map((step) => (
          <div
            key={step.number}
            className="border rounded-xl p-6 shadow-sm hover:shadow-lg transition"
          >
            <h3 className="text-5xl font-bold text-blue-600">
              {step.number}
            </h3>

            <h4 className="text-2xl font-semibold mt-4">
              {step.title}
            </h4>

            <p className="text-gray-600 mt-3">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HowItWorks;