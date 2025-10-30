const KeyBenefits = ({ key_benefits }) => {
  if (!key_benefits) return null;
  return (
    <div id="BENEFITS" className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-lg p-8 md:p-12 shadow">
      <h3 className="text-3xl text-center md:text-4xl font-bold text-gray-900 mb-3">Key Benefits</h3>

      
      <div className="text-gray-700 prose prose-lg max-w-none [&_h3]:text-3xl [&_h3]:md:text-4xl [&_h3]:font-bold [&_h3]:text-gray-900 [&_h3]:text-center [&_h3]:mb-3 [&_p:first-of-type]:text-center [&_p:first-of-type]:text-gray-600 [&_p:first-of-type]:text-base [&_p:first-of-type]:md:text-lg [&_p:first-of-type]:mb-8 [&_p:first-of-type]:md:mb-12 [&_ul]:grid [&_ul]:grid-cols-1 [&_ul]:md:grid-cols-2 [&_ul]:gap-4 [&_ul]:list-none [&_ul]:p-0 [&_li]:bg-white [&_li]:rounded-xl [&_li]:p-5 [&_li]:shadow-md [&_li]:flex [&_li]:items-start [&_li]:gap-3 [&_li]:border [&_li]:border-gray-100 [&_li]:m-0 [&_li:before]:content-['✓'] [&_li:before]:flex [&_li:before]:items-center [&_li:before]:justify-center [&_li:before]:w-6 [&_li:before]:h-6 [&_li:before]:rounded-full [&_li:before]:bg-teal-500 [&_li:before]:text-white [&_li:before]:text-sm [&_li:before]:font-bold [&_li:before]:flex-shrink-0" dangerouslySetInnerHTML={{ __html: key_benefits }} />
    </div>
  );
};

export default KeyBenefits;