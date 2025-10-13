import { useState, useEffect } from "react";
import React from "react";
import Title from "../components/Title";
import Newsprop from "./Newsprop";
import { Link } from "react-router-dom";

interface Article {
  title: string;
  urlToImage?: string;
  url: string;
}

const NewsHeadlines: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(4); // default for large screens

  useEffect(() => {
    // Adjust visibleCount based on screen width
    const updateVisibleCount = () => {
      if (window.innerWidth >= 1024) {
        setVisibleCount(4); // large screen
      } else if (window.innerWidth >= 768) {
        setVisibleCount(3); // medium screen
      } else {
        setVisibleCount(2); // small screen fallback
      }
    };

    updateVisibleCount(); // run once
    window.addEventListener("resize", updateVisibleCount);

    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  useEffect(() => {
    const url = `https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=${import.meta.env.VITE_API_KEY}`;
    fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error("Failed to fetch news");
        return response.json();
      })
      .then((data) => {
        setArticles((data.articles as Article[]) || []);
        setError(null);
      })
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div className="container mx-auto mb-5 text-center">
      <Title text1="Top Headlines in Business Today" />
      <div className="text-right mb-7">
        <Link to="/news" className="text-[#E1F0F5] underline hover:text-blue-700">
          Read More
        </Link>
      </div>
      {error && <div className="text-red-600">{error}</div>}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-y-6 gap-x-4 ">
        {articles.slice(0, visibleCount).map((news, index) => (
          <Newsprop
            key={index}
            title={news.title}
            src={news.urlToImage || ""}
            url={news.url}
          />
        ))}
      </div>
    </div>
  );
};

export default NewsHeadlines;
