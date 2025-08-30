import React from 'react';

interface NewsPropProps {
  title: string;
  src: string;
  url?: string;
}

const Newsprop: React.FC<NewsPropProps> = ({ title, src, url }) => {
  return (
    <div className="w-full bg-[#2f2b9c] shadow-lg rounded-lg overflow-hidden flex flex-col items-center">
      <img src={src} className="w-full h-40 object-cover" alt="News" />
      <div className="bg-[#2f2b9e] p-3 flex flex-col gap-2">
        <h5 className="font-bold text-[#061039] text-lg">{title}</h5>
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 font-semibold hover:underline"
          >
            Read More →
          </a>
        )}
      </div>
    </div>
  );
};

export default Newsprop;
