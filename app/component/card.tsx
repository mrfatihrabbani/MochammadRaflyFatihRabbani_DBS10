"use client";

interface CardProps {
  title: string;
  body: string;
  imageUrl: string;
}

export default function Card({ title, body, imageUrl }: CardProps) {
  return (
    <div className="bg-white hover:bg-blue-300 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-500">
      <img src={imageUrl} alt={title} className="w-full h-40 object-cover"/>
      <div className="p-4">
        <h3 className="font-bold text-lg mb-2 line-clamp-2">{title}</h3>
        <p className="text-gray-600 text-sm line-clamp-3">{body}</p>
      </div>
    </div>
  );
}