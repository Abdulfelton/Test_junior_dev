import React, { useState } from 'react';

const Faqs = ({ faqs }) => {
  const [openIndex, setOpenIndex] = useState(null);

  if (!faqs || faqs.length === 0) return null;

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-gradient-to-br from-gray-50 to-slate-50 rounded-lg p-8 md:p-12 shadow">
      <div id='FAQs' className="text-center mb-8 md:mb-12">
        <h3  className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Frequently Asked Questions</h3>
        <p className="text-gray-600 text-base md:text-lg">Got questions? We've got answers</p>
      </div>
      <ul className="space-y-3 max-w-3xl mx-auto">
        {faqs.map((faq, index) => (
          <li key={faq.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden transition-all duration-200">
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <span className="font-semibold text-gray-900 pr-4">{faq.title}</span>
              <svg
                className={`w-5 h-5 text-gray-600 flex-shrink-0 transform transition-transform duration-200 ${openIndex === index ? 'rotate-180' : ''}`}
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-96' : 'max-h-0'}`}>
              <div className="p-5 pt-0 text-gray-700 prose prose-sm max-w-none leading-relaxed" dangerouslySetInnerHTML={{ __html: faq.description }} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Faqs;