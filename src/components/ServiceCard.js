export default function ServiceCard({ service, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-white p-6 rounded-xl shadow hover:shadow-lg cursor-pointer"
    >
      <h3 className="font-bold text-lg">{service.name}</h3>
      <p className="text-sm text-gray-400">{service.provider}</p>

      <p className="mt-2 text-gray-600">{service.desc}</p>

      <div className="flex flex-wrap gap-2 mt-3">
        {service.tags.map((tag, i) => (
          <span key={i} className="text-xs bg-gray-100 px-2 py-1 rounded">
            {tag}
          </span>
        ))}
      </div>

      <button className="mt-4 w-full bg-purple-600 text-white py-2 rounded">
        Details →
      </button>
    </div>
  );
}