import React from 'react';

interface NewsPropProps {
  title: string;
  src: string;
  url?: string;
}

const Newsprop: React.FC<NewsPropProps> = ({ title, src, url }) => {
  return (
    <div className="w-full w-full border border-white/40 shadow-lg rounded-lg overflow-hidden flex flex-col items-center bg-white/10 backdrop-blur-md">
      <img src={src} className="w-full h-40 object-cover" alt="News" />
      <div className="p-3 flex flex-col gap-2">
        <h5 className="font-bold text-[#E1F0F5] text-lg">{title}</h5>
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E1F0F5] font-semibold hover:underline"
          >
            Read More →
          </a>
        )}
      </div>
    </div>
  );
};

export default Newsprop;
