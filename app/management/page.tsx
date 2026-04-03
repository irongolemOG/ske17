import ManagementClient from './ManagementClient';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function ManagementPage() {
  const leaders = [
    {
      name: "MAHESH BALDWA",
      role: "Managing Director",
      image: "/images/mahesh baldwa.jpeg",
      bio: [
        "A self-made entrepreneur and visionary founder, Mr. Baldwa has transformed Sri Kartikeya Group into a trusted industry name through dedication and leadership.",
        "Beyond Chemicals, he's established a strong presence in Pharmaceuticals, Jewellery and Real Estate Sector, driving growth and innovation.",
        "As Chairman of the Mahesh Bhagwati Baldwa Foundation, he champions quality education for underprivileged communities and social welfare initiatives."
      ],
    },
    {
      name: "RAGHAV BALDWA",
      role: "Director",
      image: "/images/raghav baldwa.jpeg",
      bio: "After graduating in Commerce and working in Finance industry, Raghav Joined Sri Kartikeya Group in 2021, driving company growth and diversification. Under his leadership, the company has modernized facilities and broadened its product portfolio.",
    }
  ];

  return (
    <main className="min-h-screen bg-slate-50 relative">
      <Navbar />
      
      <div className="pt-32 pb-20 px-6 font-sans">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-extrabold text-skeRed mb-6 tracking-tight">
              Our Management
            </h1>
            <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Meet the visionary leaders driving Sri Kartikeya Enterprises towards new horizons of innovation, quality, and community impact.
            </p>
          </div>

          <ManagementClient />
        </div>
      </div>

      <Footer />
    </main>
  );
}
