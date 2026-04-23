import { ArrowRight, Heart, Share2, MapPin, CheckCircle, Clock, ShieldCheck, MessageCircle, Phone } from "lucide-react";
import { Link, useParams } from "react-router-dom";

export default function AdDetails() {
  const { id } = useParams();

  // Mock Data
  const ad = {
    title: "زوج كاسكو هولندي انتاج محلي",
    image: "https://images.unsplash.com/photo-1552728089-571ed927bdd6?q=80&w=800&auto=format&fit=crop",
    location: "حولي، الكويت",
    price: 350,
    isAuction: true,
    currentBid: 320,
    endTime: "02:15:30",
    biddersCount: 12,
    age: "1 سنة",
    gender: "زوج",
    type: "ببغاوات",
    description: "زوج كاسكو هولندي بصحة ممتازة جداً. الطيور أليفة وتتكلم كلمات بسيطة. البيع مع القفص وجميع مستلزماتهم. يرجى التواصل للجادين فقط عبر الواتساب أو داخل التطبيق.",
    seller: {
      name: "أحمد الفضلي",
      rating: 4.8,
      reviews: 142,
      isVerified: true,
      lastSeen: "منذ ساعتين",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80"
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white pb-32">
      {/* Visual Header / Image */}
      <div className="relative h-80 w-full overflow-hidden rounded-b-[40px] shadow-sm">
        <img src={ad.image} alt={ad.title} className="w-full h-full object-cover" />
        
        {/* Top Nav */}
        <div className="absolute top-10 left-6 right-6 flex justify-between items-center z-10">
          <Link to="/" className="w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-gray-800 shadow-sm transition-transform active:scale-95">
            <ArrowRight size={20} />
          </Link>
          <div className="flex gap-3">
            <button className="w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-gray-800 shadow-sm transition-transform active:scale-95">
              <Share2 size={18} />
            </button>
            <button className="w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-gray-800 shadow-sm transition-transform active:scale-95 text-red-500">
              <Heart size={18} className="fill-red-500" />
            </button>
          </div>
        </div>

        {/* Gradient Overlay bottom of image */}
        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent"></div>
      </div>

      <div className="px-6 pt-6 -mt-6 bg-white relative rounded-t-[40px] z-10">
        
        {/* Title and Price */}
        <div className="flex justify-between items-start mb-4 gap-4">
          <h1 className="text-2xl font-black text-gray-900 leading-tight">{ad.title}</h1>
          <div className="bg-brand-50  px-4 py-2 rounded-2xl flex flex-col items-center justify-center shrink-0 border border-brand-100">
            <span className="text-[10px] text-brand-600 font-bold mb-0.5">السعر</span>
            <div className="flex items-center gap-1 text-xl font-black text-brand-600">
              <span>{ad.price}</span>
              <span className="text-xs">د.ك</span>
            </div>
          </div>
        </div>

        {/* Location & Tags */}
        <div className="flex items-center gap-2 text-gray-500 text-sm mb-6 font-medium">
          <MapPin size={16} />
          <span>{ad.location}</span>
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="bg-gray-50 rounded-2xl p-3 flex flex-col items-center justify-center">
            <span className="text-gray-400 text-xs mb-1">النوع</span>
            <span className="font-bold text-gray-900 text-sm">{ad.type}</span>
          </div>
          <div className="bg-gray-50 rounded-2xl p-3 flex flex-col items-center justify-center">
            <span className="text-gray-400 text-xs mb-1">العمر</span>
            <span className="font-bold text-gray-900 text-sm">{ad.age}</span>
          </div>
          <div className="bg-gray-50 rounded-2xl p-3 flex flex-col items-center justify-center">
            <span className="text-gray-400 text-xs mb-1">الجنس</span>
            <span className="font-bold text-gray-900 text-sm">{ad.gender}</span>
          </div>
        </div>

        {/* Auction Card */}
        {ad.isAuction && (
          <div className="bg-gray-900 rounded-3xl p-5 mb-8 text-white shadow-xl">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </span>
                <span className="font-bold text-sm">مزاد مباشر</span>
              </div>
              <div className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold font-mono">
                {ad.endTime}
              </div>
            </div>
            
            <div className="flex justify-between items-end">
              <div>
                <span className="text-xs text-gray-400 block mb-1">أعلى مزايدة حالياً ({ad.biddersCount} مزايدين)</span>
                <div className="flex items-end gap-1 font-black text-3xl text-brand-400">
                  <span>{ad.currentBid}</span>
                  <span className="text-sm mb-1 text-white">د.ك</span>
                </div>
              </div>
              <button className="bg-brand-500 hover:bg-brand-400 text-white font-bold py-3 px-6 rounded-2xl transition-colors shadow-lg shadow-brand-500/20 active:scale-95">
                زايد الآن
              </button>
            </div>
          </div>
        )}

        {/* Seller Info */}
        <div className="mb-8">
          <h3 className="font-bold text-gray-900 mb-3 text-sm border-b border-gray-100 pb-2">معلومات البائع</h3>
          <div className="flex items-center gap-4">
            <div className="relative">
              <img src={ad.seller.avatar} alt={ad.seller.name} className="w-14 h-14 rounded-full object-cover border-2 border-brand-200" />
              {ad.seller.isVerified && (
                <div className="absolute bottom-0 -right-1 bg-white rounded-full p-0.5">
                  <ShieldCheck size={16} className="text-brand-500 fill-brand-100" />
                </div>
              )}
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-gray-900">{ad.seller.name}</h4>
              <div className="flex items-center gap-2 text-xs font-semibold mt-1">
                <span className="bg-accent-50 text-accent-600 px-2 py-0.5 rounded-md flex items-center gap-1">
                  ★ {ad.seller.rating}
                </span>
                <span className="text-gray-500">({ad.seller.reviews} تقييم)</span>
              </div>
            </div>
            <Link to={`/profile/${ad.seller.name}`} className="text-sm font-bold text-brand-600 bg-brand-50 px-4 py-2 rounded-xl">
              زيارة
            </Link>
          </div>
        </div>

        {/* Description */}
        <div className="mb-8">
          <h3 className="font-bold text-gray-900 mb-3 text-sm border-b border-gray-100 pb-2">تفاصيل الإعلان</h3>
          <p className="text-gray-600 text-sm leading-relaxed font-medium">
            {ad.description}
          </p>
        </div>

      </div>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-gray-100 px-6 py-4 flex gap-3 max-w-md mx-auto z-50">
        <button className="flex-1 bg-brand-500 text-white font-bold h-14 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-brand-500/30 transition-transform active:scale-[0.98]">
          <MessageCircle size={20} />
          دردشة
        </button>
        <button className="flex-1 bg-white border-2 border-brand-100 text-brand-600 font-bold h-14 rounded-2xl flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-[0.98]">
          <Phone size={20} />
          واتساب
        </button>
      </div>
    </div>
  );
}
