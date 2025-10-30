import { useState, useEffect } from 'react';
import { fetchServiceData } from './services/api';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Title from './components/title';
import KeyBenefits from './components/keyBenefits';
import HowItWorks from './components/HowitWorks';
import Reviews from './components/reviews';
import FAQs from './components/faqs';
import Gallery from './components/gallery';
import DoctorQuotes from './components/DoctorQuotes';
import Articles from './components/Articles';

function App() {
  const [serviceData, setServiceData] = useState(null);

  useEffect(() => {
    const getData = async () => {
      const data = await fetchServiceData();
      setServiceData(data);
    };
    getData();
  }, []);

  if (!serviceData) return null;

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="space-y-8">
          <Title title={serviceData.title} description={serviceData.description} image={serviceData.image} />
          <KeyBenefits key_benefits={serviceData.key_benefits} />
          <HowItWorks how_it_works={serviceData.how_it_works} />
          <Reviews reviews={serviceData.reviews} />
          <FAQs faqs={serviceData.faqs} />
          <Gallery gallery={serviceData.gallery} />
          <DoctorQuotes doctors_quote_id={serviceData.doctors_quote_id} />
          <Articles articles={serviceData.articles} />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;