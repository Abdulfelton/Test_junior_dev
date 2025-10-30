const DoctorQuotes = ({ doctors_quote_id }) => {
  if (!doctors_quote_id || doctors_quote_id.length === 0) return null;
  return (
    <div id="QUOTES" className="bg-white rounded-lg p-6 shadow">
      <h3  className="text-3xl text-center md:text-4xl font-bold text-gray-900 mb-3">Doctor Quote</h3>
      {doctors_quote_id.map((dq) => (
        <div key={dq.id} className="space-y-2">
          <p className="italic text-gray-700">"{dq.floating_quote}"</p>
          <div className="flex items-center mt-2 space-x-4">
            <p className="font-semibold">{dq.testimonial_id.doctor.name}</p>
            <p className="text-gray-500">{dq.testimonial_id.doctor.title}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DoctorQuotes;
