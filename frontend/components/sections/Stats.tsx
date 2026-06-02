import { StatsSection } from "@/types/stats";

type StatsProps = {
  statsData: StatsSection;
};

export default function Stats({ statsData }: StatsProps) {
  if (!statsData) return null;

  return (
    <section className="bg-gray-100 py-12">

      <div className="max-w-6xl mx-auto">

        {statsData.title && (
          <h2 className="text-3xl font-bold text-center mb-10 text-blue-900">
            {statsData.title}
          </h2>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 text-center divide-x">

          {statsData.stats?.map((item) => (
            <div key={item.id} className="px-6">

              <h2 className="text-3xl font-bold text-blue-900">
                {item.value}
              </h2>

              <p className="text-gray-500 mt-2 text-sm">
                {item.label}
              </p>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}