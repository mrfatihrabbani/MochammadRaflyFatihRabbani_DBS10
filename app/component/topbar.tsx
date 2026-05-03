"use client";

export default function TopBar() {
  return (
    <nav className="bg-gradient-to-r from-blue-950 to-blue-500 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="text-xl font-bold">
            Mochammad Rafly Fatih Rabbani
          </div>
          
          <div className="flex space-x-6">
            <a href="#">Home</a>
            <a href="#">About Me</a>
            <a href="#">Contact</a>
          </div>
        </div>
      </div>
    </nav>
  );
}