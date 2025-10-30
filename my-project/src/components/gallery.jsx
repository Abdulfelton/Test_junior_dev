const Gallery = ({ gallery }) => {
  if (!gallery || gallery.length === 0) return null;
  return (
    <div id="GALLERY"  className="bg-white rounded-lg p-6 shadow">
      <h3 className="text-3xl text-center md:text-4xl font-bold text-gray-900 mb-3">Gallery</h3>
      <div className="grid grid-cols-2 md:grid-cols-2 gap-0">
        {gallery.map((item, index) => (
          <img
            key={index}
            src={`https://eterna-cms.elevateventuregroup.com/assets/${item.directus_files_id.id}`}
            alt={item.directus_files_id.title}
            className="rounded shadow max-w-[40%] mx-auto"
          />
        ))}
      </div>
    </div>
  );
};

export default Gallery;