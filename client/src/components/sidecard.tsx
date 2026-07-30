type Props = {
  title: string;
  value: string;
};

function StatCard({ title, value }: Props) {
  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h2 className="text-gray-500">{title}</h2>

      <h1 className="text-3xl font-bold mt-2">
        {value}
      </h1>
    </div>
  );
}

export default StatCard;