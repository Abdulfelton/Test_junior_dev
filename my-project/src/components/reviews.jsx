const Reviews = ({ reviews }) => {
  if (!reviews || reviews.length === 0) return null;

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <svg
          key={i}
          className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      );
    }
    return stars;
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-gray-50 rounded-lg p-8 md:p-12 shadow">
      <div id= "REVIEWS" className="text-center mb-8 md:mb-12">
        <h3  className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">What Our Patients Say</h3>
        <p className="text-gray-600 text-base md:text-lg">Real experiences from real people</p>
      </div>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reviews.map((rev) => (
          <li key={rev.id} className="bg-white border border-gray-100 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
            <div className="flex gap-1 mb-3">
              {renderStars(rev.rating || 5)}
            </div>
            <p className="font-bold text-lg text-gray-900 mb-2">{rev.title}</p>
            <div className="text-gray-600 mb-4 leading-relaxed prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: rev.description }} />
            <p className="text-sm text-gray-500 font-medium">— {rev.person}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Reviews;