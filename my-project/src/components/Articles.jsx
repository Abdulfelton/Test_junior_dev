const Articles = ({ articles }) => {
  if (!articles || articles.length === 0) return null;
  return (
    <div id="ARTICLES" className="bg-white rounded-lg p-6 shadow">
      <h3  className="text-3xl text-center md:text-4xl font-bold text-gray-900 mb-3">Articles</h3>
      {articles.map((article) => (
        <div key={article.id} className="mb-4">
            <div>
          <h4 className="font-semibold" dangerouslySetInnerHTML={{ __html: article.title }} />
          <p className="text-gray-700" dangerouslySetInnerHTML={{ __html: article.sub_title }} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default Articles;
