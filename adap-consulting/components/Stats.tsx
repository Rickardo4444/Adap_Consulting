export default function Stats() {
  const data = [
    { value: "200+", label: "Proyectos completados" },
    { value: "95%", label: "Satisfacción del cliente" },
    { value: "50+", label: "Expertos certificados" },
    { value: "15+", label: "Años de experiencia" },
  ];

  return (
    <section className="bg-gray-100 py-12">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 text-center divide-x">
        
        {data.map((item, i) => (
          <div key={i} className="px-6">
            <h2 className="text-3xl font-bold text-blue-900">
              {item.value}
            </h2>
            <p className="text-gray-500 mt-2 text-sm">
              {item.label}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
}