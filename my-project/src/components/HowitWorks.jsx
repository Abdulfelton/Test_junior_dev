const HowitWorks = ({ how_it_works }) => {
  if (!how_it_works) return null;
  return (
    <div id="WORKS" className="bg-gradient-to-br from-gray-50 to-slate-50 -mx-6 md:-mx-[calc((100vw-1280px)/2+24px)] px-6 md:px-[calc((100vw-1280px)/2+24px)] py-12 md:py-16">
            <h3  className="text-3xl text-center md:text-4xl font-bold text-gray-900 mb-3">How It Works</h3>

      <div className="max-w-5xl mx-auto text-gray-700 prose prose-lg [&_h3]:text-3xl [&_h3]:md:text-4xl [&_h3]:font-bold [&_h3]:text-gray-900 [&_h3]:text-center [&_h3]:mb-3 [&_p:first-of-type]:text-center [&_p:first-of-type]:text-gray-600 [&_p:first-of-type]:text-base [&_p:first-of-type]:md:text-lg [&_p:first-of-type]:mb-8 [&_p:first-of-type]:md:mb-12 [&_ol]:space-y-6 [&_ol]:list-none [&_ol]:p-0 [&_li]:bg-white [&_li]:rounded-xl [&_li]:p-6 [&_li]:shadow-md [&_li]:flex [&_li]:items-start [&_li]:gap-5 [&_li]:border [&_li]:border-gray-100 [&_li]:relative [&_li]:pl-20 [&_li]:m-0 [&_li:before]:content-[counter(list-item)] [&_li:before]:absolute [&_li:before]:left-6 [&_li:before]:top-6 [&_li:before]:w-12 [&_li:before]:h-12 [&_li:before]:rounded-full [&_li:before]:bg-blue-500 [&_li:before]:text-white [&_li:before]:flex [&_li:before]:items-center [&_li:before]:justify-center [&_li:before]:text-xl [&_li:before]:font-bold" dangerouslySetInnerHTML={{ __html: how_it_works }} />
    </div>
  );
};

export default HowitWorks;