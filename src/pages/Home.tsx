import { Search, Bell, MapPin, Star, Heart, MessageSquare, Phone } from "lucide-react";
import { Link } from "react-router-dom";

// Mock Data Based on SOP
const CATEGORIES = [
  { id: "parrots", label: "ببغاوات", emoji: "🦜", color: "bg-green-100" },
  { id: "birds-of-prey", label: "طيور جارحة", emoji: "🦅", color: "bg-amber-100" },
  { id: "pigeons", label: "حمام", emoji: "🕊️", color: "bg-blue-100" },
  { id: "accessories", label: "مستلزمات", emoji: "📦", color: "bg-purple-100" },
  { id: "all", label: "الكل", emoji: "✨", color: "bg-gray-100" },
];

const FEATURED_ADS = [
  {
    id: "1",
    title: "زوج كاسكو هولندي",
    image: "https://images.unsplash.com/photo-1552728089-571ed927bdd6?q=80&w=600&auto=format&fit=crop",
    location: "حولي، الكويت",
    price: 350,
    rating: 4.8,
    isAuction: false,
    age: "1 سنة",
    gender: "زوج",
  },
  {
    id: "2",
    title: "فرخ مكاو أزرق وذهبي",
    image: "https://images.unsplash.com/photo-1544686940-7e1af9facff7?q=80&w=600&auto=format&fit=crop",
    location: "العاصمة، الكويت",
    price: 600,
    rating: 4.9,
    isAuction: true,
    age: "3 شهور",
    gender: "غير معروف",
  },
  {
    id: "3",
    title: "روز اليف جداً",
    image: "https://images.unsplash.com/photo-1616423640778-28d1b53229bd?q=80&w=600&auto=format&fit=crop",
    location: "الفروانية، الكويت",
    price: 45,
    rating: 4.5,
    isAuction: false,
    age: "6 شهور",
    gender: "ذكر",
  }
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header Profile & Notifications */}
      <div className="px-6 pt-10 pb-4 flex justify-between items-center bg-brand-50">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-brand-200">
            <img 
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80" 
              alt="User" 
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <p className="text-gray-500 text-xs font-medium">مرحباً بعودتك،</p>
            <h1 className="text-gray-900 font-bold text-lg">أحمد الكندري</h1>
          </div>
        </div>
        <button className="w-10 h-10 rounded-full bg-white text-brand-600 flex items-center justify-center shadow-sm relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="px-6 mb-6">
        <div className="relative">
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="ابحث عن طيور، أقفاص، أكل..." 
            className="w-full bg-white rounded-2xl py-4 pr-12 pl-4 text-sm font-medium text-gray-900 shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-200"
          />
        </div>
      </div>

      {/* Hero Title */}
      <div className="px-6 mb-4">
        <h2 className="text-3xl font-black text-gray-900 leading-tight">
          ابحث عن <span className="text-brand-500">طائرك</span> <br />المفضل اليوم
        </h2>
      </div>

      {/* Categories */}
      <div className="mb-8">
        <div className="px-6 flex justify-between items-end mb-4">
          <h3 className="text-lg font-extrabold text-gray-900">الأقسام</h3>
          <button className="text-sm text-brand-500 font-bold">عرض الكل</button>
        </div>
        <div className="px-6 overflow-x-auto scrollbar-hide py-1">
          <div className="flex gap-4">
            {CATEGORIES.map((cat, i) => (
              <button 
                key={cat.id}
                className={`bg-white rounded-2xl p-3 min-w-[85px] shrink-0 border border-gray-100 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] flex flex-col items-center justify-center gap-3 transition-transform active:scale-95 ${i === 0 ? 'ring-2 ring-brand-500/50' : ''}`}
              >
                <div className={`w-12 h-12 rounded-full ${cat.color} flex items-center justify-center text-2xl shadow-sm`}>
                  {cat.emoji}
                </div>
                <span className="text-[11px] font-extrabold text-gray-700">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Ads List */}
      <div className="px-6 pb-6">
        <div className="flex justify-between items-end mb-4">
          <h3 className="text-lg font-extrabold text-gray-900">إعلانات مميزة</h3>
          <button className="text-sm text-brand-500 font-bold">عرض الكل</button>
        </div>

        <div className="flex flex-col gap-4">
          {FEATURED_ADS.map((ad) => (
            <Link to={`/ad/${ad.id}`} key={ad.id} className="bg-white rounded-3xl p-3 flex gap-4 shadow-sm relative group cursor-pointer transition-transform active:scale-[0.98]">
              {/* Like Button */}
              <button className="absolute top-4 left-4 z-10 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-400 group-hover:text-red-500 transition-colors">
                <Heart size={16} />
              </button>

              {/* Image */}
              <div className="w-28 h-28 rounded-2xl overflow-hidden relative shrink-0">
                <img src={ad.image} alt={ad.title} className="w-full h-full object-cover" />
                {ad.isAuction && (
                  <div className="absolute bottom-0 left-0 right-0 bg-red-500/90 text-white text-[10px] font-bold text-center py-1">
                    مزاد مباشر
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="flex-1 flex flex-col pt-1">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-gray-900 text-sm line-clamp-1">{ad.title}</h4>
                </div>
                
                <div className="flex items-center gap-1 text-gray-500 text-[11px] mb-2">
                  <MapPin size={12} />
                  <span>{ad.location}</span>
                </div>

                <div className="flex items-center gap-2 text-[10px] font-semibold text-gray-600 mb-2">
                  <div className="bg-brand-50 text-brand-700 px-2 py-1 rounded-md">
                    {ad.age}
                  </div>
                  <div className="bg-brand-50 text-brand-700 px-2 py-1 rounded-md">
                    {ad.gender}
                  </div>
                  <div className="flex items-center gap-0.5 ml-auto text-accent-500 font-bold bg-accent-50 px-2 py-1 rounded-md">
                    <Star size={10} className="fill-accent-500" />
                    <span>{ad.rating}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-base font-black text-brand-600 mb-3 mt-auto">
                  <span>{ad.price}</span>
                  <span className="text-[10px]">د.ك</span>
                </div>

                {/* Bottom Actions matching Image 1 */}
                <div className="flex gap-2 w-full mt-auto text-xs font-bold" onClick={(e) => e.preventDefault()}>
                  <button className="flex-1 border border-gray-200 text-gray-700 py-2 rounded-xl flex justify-center items-center gap-1 hover:bg-gray-50">
                    <MessageSquare size={14} />
                    دردشة
                  </button>
                  <button className="flex-1 bg-gray-900 text-white py-2 rounded-xl flex justify-center items-center gap-1 shadow-md">
                    <Phone size={14} />
                    إتصال
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
