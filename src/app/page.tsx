import Image from 'next/image'


export default function Home() {
return (
<main className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
<section className="max-w-4xl w-full bg-white rounded-2xl shadow-md p-6 flex flex-col md:flex-row items-center gap-6">
{/* Left: image */}
<div className="relative w-40 h-40 md:w-56 md:h-56 rounded-full overflow-hidden flex-shrink-0 shadow-xl">
{/* Put your image in the public folder as /profile.jpg */}
<Image
src="/sania pic.jpg"
alt="Profile"
fill
sizes="(max-width: 768px) 160px, 224px"
className="object-cover"
/>
</div>


{/* Right: name and about */}
<div className="flex-1 text-center md:text-left">
<h1 className="text-2xl md:text-5xl font-bold">Sania Shafqat</h1>
<p className="mt-3 text-blue-600 text-base md:text-lg">I am an AI developer with a passion for building intelligent systems and innovative digital solutions.
I enjoy working with machine learning models, natural language processing, and modern web technologies.
My goal is to create impactful applications that make technology more useful and accessible for everyone..</p>
</div>
</section>
</main>
)
}