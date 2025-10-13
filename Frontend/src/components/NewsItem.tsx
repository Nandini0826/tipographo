import React from "react";

interface NewsItemProps {
  title: string;
  description: string;
  src?: string;
  url?: string;
}

const NewsItem: React.FC<NewsItemProps> = ({ title, description, src, url }) => {
  return (
    <div className="w-full border border-white/40 shadow-lg rounded-lg overflow-hidden flex flex-col items-center bg-white/10 backdrop-blur-md">
      <img
        src={src || "https://via.placeholder.com/300x200?text=No+Image"}
        className="w-full h-48 object-cover"
        alt={title}
      />
      <div className="p-4  flex flex-col flex-1 justify-between">
        <div>
          <h5 className="font-bold text-[#E1F0F5] text-lg mb-2">{title}</h5>
          <p className="text-white text-base mb-4">{description}</p>
        </div>
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E1F0F5] text-base underline hover:text-blue-300 transition"
          >
            Read More
          </a>
        )}
      </div>
    </div>
  );
};

export default NewsItem;
