import React, { useState } from 'react';
import { 
  Megaphone, Heart, Share2, MessageCircle, Newspaper, Globe, Sparkles, User 
} from 'lucide-react';

interface Post {
  id: string;
  author: string;
  handle: string;
  time: string;
  content: string;
  image?: string;
  likes: number;
  liked: boolean;
  shares: number;
}

export default function MediaCenter() {
  const [posts, setPosts] = useState<Post[]>([
    {
      id: "post-1",
      author: "NayePankh Foundation",
      handle: "@nayepankh_org",
      time: "2 hours ago",
      content: "Thrilled to announce that our 25th Smart Computer Lab is officially LIVE in Uttarakhand! Thank you to Tata Steel Foundation and our amazing volunteers for bringing hands-on tech exposure to 150+ students. 💻🌱🚀 #RuralComputing #DigitalInclusion",
      image: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=600",
      likes: 142,
      liked: false,
      shares: 34
    },
    {
      id: "post-2",
      author: "Prashant Shukla",
      handle: "@prashant_np_staff",
      time: "1 day ago",
      content: "Spent this morning verifying English teaching curricula at our Delhi district. Pure humility seeing children sound out letters flawlessly. Immense respect for our weekends volunteer coordinators! 🙏📚 #PrimaryEducation #VolunteerDaily",
      likes: 85,
      liked: false,
      shares: 12
    }
  ]);

  const handleLike = (id: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === id) {
        return {
          ...p,
          likes: p.liked ? p.likes - 1 : p.likes + 1,
          liked: !p.liked
        };
      }
      return p;
    }));
  };

  const pressReleases = [
    { date: "June 10, 2026", outlet: "The Daily Express", title: "NayePankh Deploys 10 Safe Sanitry Dispenser Units across Regional High Schools to Lower Absence Metrics", link: "#" },
    { date: "May 24, 2026", outlet: "Indian Chronicle", title: "Corporate Match Funding: Tata Steel Announces Joint Sponsorship Action with NayePankh", link: "#" },
    { date: "April 18, 2026", outlet: "Pioneer Tribune", title: "How Weekends Volunteerism Is Bridging Computer Literacy Deficits inside Slum Boundaries", link: "#" }
  ];

  return (
    <div className="space-y-12 pb-24 dark:bg-zinc-950 dark:text-gray-100 transition-colors animate-in fade-in duration-500">
      
      {/* HERO SECTION */}
      <section className="bg-slate-55/40 py-12 text-center dark:bg-zinc-900/10 border-b border-gray-100 dark:border-zinc-900/40">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#008080] dark:text-emerald-400 font-mono">
            Direct Press & Outreach Feed
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-905 dark:text-white pb-1 font-display">
            Media & News Center
          </h1>
          <p className="text-sm text-slate-505 dark:text-zinc-455 max-w-xl mx-auto leading-relaxed">
            Read certified National announcements, journalistic press articles, and browse our instant live Microblog social feed channels.
          </p>
        </div>
      </section>

      {/* CORE COLUMNS: L PRESS RELEASES, R SOCIAL MICROBLOG */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* L: Press coverage & Newspapers (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="border-b border-slate-100 dark:border-zinc-850 pb-2 flex items-center gap-1.5 text-slate-[#008080] dark:text-teal-400 mb-4">
              <Newspaper className="h-5 w-5" />
              <h2 className="text-lg font-black text-slate-905 dark:text-white font-display">Verified Press Releases & Media Coverages</h2>
            </div>

            <div className="space-y-4">
              {pressReleases.map((pr, idx) => (
                <div 
                  key={idx}
                  className="bg-white dark:bg-zinc-900 border border-slate-105 dark:border-zinc-805 p-5 rounded-3xl hover:shadow-sm transition-all space-y-3"
                >
                  <div className="flex items-center gap-2 text-[10px] font-mono text-slate-450 uppercase">
                    <span>{pr.date}</span>
                    <span>•</span>
                    <strong className="text-[#008080]">{pr.outlet}</strong>
                  </div>
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white leading-tight font-display">
                    {pr.title}
                  </h3>
                  <a href={pr.link} className="text-xs text-[#008080] hover:underline font-bold inline-block pt-1">
                    Read Full News Dispatch →
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* R: Social Microblog Feed (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border-b border-slate-100 dark:border-zinc-850 pb-2 flex items-center gap-1.5 text-slate-[#008080] dark:text-teal-400 mb-4">
              <Megaphone className="h-4.5 w-4.5" />
              <h2 className="text-lg font-black text-slate-905 dark:text-white font-display">Live Microblog Feed Updates</h2>
            </div>

            <div className="space-y-4">
              {posts.map((post) => (
                <div 
                  key={post.id}
                  className="bg-white dark:bg-zinc-900 border border-slate-105 dark:border-zinc-805 p-5 rounded-3xl space-y-4 shadow-sm"
                >
                  {/* Twitter layout header */}
                  <div className="flex items-center gap-2">
                    <div className="h-9 w-9 rounded-full bg-teal-500/10 text-[#008080] dark:text-teal-400 font-extrabold flex items-center justify-center text-xs font-mono">
                      NP
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white leading-tight font-display">{post.author}</h4>
                      <p className="text-[10px] text-zinc-400 font-mono mt-0.5">{post.handle} • {post.time}</p>
                    </div>
                  </div>

                  {/* Body text */}
                  <p className="text-xs text-slate-700 dark:text-zinc-300 leading-relaxed font-normal">
                    {post.content}
                  </p>

                  {/* Attached photo */}
                  {post.image && (
                    <img 
                      src={post.image} 
                      alt="Microblog upload" 
                      referrerPolicy="no-referrer"
                      className="w-full h-44 object-cover rounded-2xl border" 
                    />
                  )}

                  {/* Interactive Buttons */}
                  <div className="border-t border-slate-100 dark:border-zinc-850 pt-2.5 flex items-center justify-around text-slate-450 text-[11px] font-mono">
                    <button 
                      onClick={() => handleLike(post.id)}
                      className={`flex items-center gap-1 cursor-pointer transition-colors ${
                        post.liked ? 'text-rose-500 font-bold animate-pulse' : 'hover:text-rose-500'
                      }`}
                    >
                      <Heart className={`h-4 w-4 ${post.liked ? 'fill-rose-500' : ''}`} />
                      <span>{post.likes}</span>
                    </button>
                    <button className="flex items-center gap-1 hover:text-blue-500 cursor-pointer">
                      <Share2 className="h-4 w-4" />
                      <span>{post.shares}</span>
                    </button>
                    <button className="flex items-center gap-1 hover:text-[#008080] cursor-pointer">
                      <MessageCircle className="h-4 w-4" />
                      <span>Comment</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
