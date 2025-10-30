export default function Title({ title, description, image }) {
  return (
    <div className="relative bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50 rounded-3xl overflow-hidden shadow-xl">
      <div className="flex flex-col md:flex-row items-stretch">
        {image && (
          <img
            src={`https://eterna-cms.elevateventuregroup.com/assets/${image}`}
            alt={title}
            className="w-full md:w-1/2 h-64 md:h-auto object-cover order-2 md:order-1"
          />
        )}
        <div id="HOME" className="flex-1 p-8 md:p-12 lg:p-16 flex flex-col justify-center order-1 md:order-2">
          <h2  className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 text-gray-900 leading-tight">{title}</h2>
          <div className="text-gray-600 text-base md:text-lg leading-relaxed prose prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: description }} />
        </div>
      </div>
    </div>
  );
}