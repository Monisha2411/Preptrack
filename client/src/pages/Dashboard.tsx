import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";

function Dashboard() {
  return (
    <>
      <Navbar />

      <div className="flex">

        <Sidebar />

        <main className="flex-1 bg-gray-100 p-8">

          <h1 className="text-4xl font-bold mb-8">
            Welcome 👋
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

            <StatCard
              title="DSA Solved"
              value="0"
            />

            <StatCard
              title="Companies Applied"
              value="0"
            />

            <StatCard
              title="Notes"
              value="0"
            />

            <StatCard
              title="Placement Score"
              value="0%"
            />

          </div>

        </main>

      </div>
    </>
  );
}

export default Dashboard;