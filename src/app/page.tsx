export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation Bar */}
      <nav className="w-full flex items-center justify-between bg-blue-600 text-white p-4 shadow relative">
        {/* Left Side - Image */}
        <img
          src="/sania pic.jpg"
          alt="Sania Shafqat"
          className="w-12 h-12 rounded-full object-cover"
        />

        {/* Center - Name */}
        <h1 className="text-xl font-bold absolute left-1/2 transform -translate-x-1/2">
          Sania Shafqat
        </h1>
      </nav>

      {/* Main Content */}
      <main className="flex flex-col items-center justify-center flex-grow text-center px-4">
        <h2 className="text-2xl font-semibold mt-6">About Me</h2>
        <p className="mt-4 max-w-2xl text-gray-700 leading-relaxed">
          I am an <span className="font-semibold">AI Developer</span> passionate 
          about creating smart solutions using Artificial Intelligence and 
          Machine Learning. My focus is on building applications that solve 
          real-world problems and bring innovation to everyday life.  
        </p>
        <p className="mt-4 max-w-2xl text-gray-700 leading-relaxed">
          I enjoy working with modern technologies, experimenting with neural 
          networks, and exploring how AI can transform industries like healthcare, 
          finance, and education. Along with coding, I am also interested in 
          continuous learning, research, and sharing knowledge with others.
        </p>
        <p className="mt-4 max-w-2xl text-gray-700 leading-relaxed">
          My goal is to contribute to the future of AI by developing intelligent, 
          scalable, and impactful projects that can make a difference.
        </p>
      </main>
    </div>
  );
}