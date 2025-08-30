import React from "react";

interface NewsItemProps {
  title: string;
  description: string;
  src?: string;
  url?: string;
}

const NewsItem: React.FC<NewsItemProps> = ({ title, description, src, url }) => {
  return (
    <div className="w-full bg-[#2f2b9c] shadow-lg rounded-lg overflow-hidden flex flex-col items-center">
      <img
        src={src || "https://via.placeholder.com/300x200?text=No+Image"}
        className="w-full h-48 object-cover"
        alt={title}
      />
      <div className="p-4 bg-[#2f2b9c] flex flex-col flex-1 justify-between">
        <div>
          <h5 className="font-bold text-[#E1F0F5] text-lg mb-2">{title}</h5>
          <p className="text-[#E1F0F5] text-base mb-4">{description}</p>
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
