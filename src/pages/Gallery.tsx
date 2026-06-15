import React, { useState } from 'react';
import { Eye, Image, Play, Filter, X } from 'lucide-react';

interface GalleryProps {
  onAddToast: (msg: string, type: 'success' | 'error' | 'info') => void;
}

export default function Gallery({ onAddToast }: GalleryProps) {
  const [filter, setFilter] = useState<'all' | 'edu' | 'women' | 'ecology' | 'video'>('all');
  const [activeLightbox, setActiveLightbox] = useState<string | null>(null);

  const galleryItems = [
    {
      id: 'img-1',
      title: 'Kids booting first computational workspace',
      category: 'edu',
      url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800',
      type: 'photo'
    },
    {
      id: 'img-2',
      title: 'Sumitra explaining tailoring stitching layouts',
      category: 'women',
      url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800',
      type: 'photo'
    },
    {
      id: 'img-3',
      title: 'GreenWings neighborhood seed plantation drive',
      category: 'ecology',
      url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800',
      type: 'photo'
    },
    {
      id: 'img-4',
      title: 'Providing text book packs inside rural government boards',
      category: 'edu',
      url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800',
      type: 'photo'
    },
    {
      id: 'img-5',
      title: 'Dwarka sewing cohort final completion certificates',
      category: 'women',
      url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800',
      type: 'photo'
    },
    {
      id: 'img-6',
      title: 'Distributing upcycled plastic classroom benches',
      category: 'edu',
      url: 'https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&q=80&w=800',
      type: 'photo'
    },
    // Simulated video slots
    {
      id: 'vid-1',
      title: 'NayePankh Corporate Synergy Highlights 2026',
      category: 'video',
      url: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800',
      type: 'video',
      duration: '4:20 Mins'
    },
    {
      id: 'vid-2',
      title: 'Sumitras Craft Entrepreneurship Origin Journey',
      category: 'video',
      url: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=800',
      type: 'video',
      duration: '5:15 Mins'
    }
  ];

  const filteredItems = filter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  return (
    <div className="space-y-16 pb-20 dark:bg-zinc-950 dark:text-gray-150 transition-colors duration-300 animate-in fade-in duration-500">
      
      {/* 1. HERO HEADER */}
      <section className="bg-gradient-to-b from-amber-500/5 to-white py-16 text-center dark:from-zinc-900/10 dark:to-zinc-950">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-600 dark:text-amber-500">Media Vault</span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-gray-900 dark:text-white pb-1">Media and Progress Journals</h1>
          <p className="text-sm sm:text-base text-gray-500 dark:text-zinc-300 max-w-xl mx-auto leading-relaxed">
            See snapshots representing desks upcycling workshops, computing modules, and vocational tailoring schools.
          </p>

          {/* Tab Filter controls */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 text-xs font-semibold rounded-full transition-all cursor-pointer ${filter === 'all' ? 'bg-amber-500 text-white shadow' : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-zinc-900 dark:text-zinc-300'}`}
              id="gallery-filter-all"
            >
              All Assets
            </button>
            <button
              onClick={() => setFilter('edu')}
              className={`px-4 py-2 text-xs font-semibold rounded-full transition-all cursor-pointer ${filter === 'edu' ? 'bg-amber-500 text-white shadow' : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-zinc-900 dark:text-zinc-300'}`}
              id="gallery-filter-edu"
            >
              Classroom Education
            </button>
            <button
              onClick={() => setFilter('women')}
              className={`px-4 py-2 text-xs font-semibold rounded-full transition-all cursor-pointer ${filter === 'women' ? 'bg-amber-500 text-white shadow' : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-zinc-900 dark:text-zinc-300'}`}
              id="gallery-filter-women"
            >
              Women Sewing
            </button>
            <button
              onClick={() => setFilter('ecology')}
              className={`px-4 py-2 text-xs font-semibold rounded-full transition-all cursor-pointer ${filter === 'ecology' ? 'bg-amber-500 text-white shadow' : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-zinc-900 dark:text-zinc-300'}`}
              id="gallery-filter-ecology"
            >
              GreenWings Ecology
            </button>
            <button
              onClick={() => setFilter('video')}
              className={`px-4 py-2 text-xs font-semibold rounded-full transition-all cursor-pointer ${filter === 'video' ? 'bg-amber-500 text-white shadow' : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-zinc-900 dark:text-zinc-300'}`}
              id="gallery-filter-video"
            >
              Video Stories
            </button>
          </div>
        </div>
      </section>

      {/* 2. MEDIA GRID */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-805 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              {/* Visual Frame */}
              <div className="aspect-square relative overflow-hidden">
                <img
                  src={item.url}
                  alt={item.title}
                  className="h-full w-full object-cover transform scale-101 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                  {item.type === 'video' ? (
                    <button
                      onClick={() => onAddToast(`Playing simulation for: ${item.title}`, 'info')}
                      className="h-12 w-12 rounded-full bg-amber-500 text-white flex items-center justify-center hover:scale-110 active:scale-90 transition-transform cursor-pointer"
                    >
                      <Play className="h-5 w-5 fill-current ml-0.5" />
                    </button>
                  ) : (
                    <button
                      onClick={() => setActiveLightbox(item.url)}
                      className="h-10 w-10 rounded-full bg-white text-gray-900 flex items-center justify-center hover:scale-110 transition-transform"
                      id={`zoom-gallery-${item.id}`}
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {item.type === 'video' && (
                  <div className="absolute top-2 right-2 bg-black/60 text-white text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1">
                    <Play className="h-3 w-3 fill-current" />
                    <span>Video • {item.duration}</span>
                  </div>
                )}
              </div>

              {/* Descriptor text */}
              <div className="p-4 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-500">
                  {item.category === 'edu' ? 'Education' : item.category === 'women' ? 'Women sewing' : item.category === 'ecology' ? 'Ecology' : 'Documentary'}
                </span>
                <p className="text-xs font-semibold text-gray-800 dark:text-zinc-200 line-clamp-2 leading-tight">
                  {item.title}
                </p>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* 3. LIGHTBOX POPUP MODAL */}
      {activeLightbox && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur" onClick={() => setActiveLightbox(null)}>
          <button
            onClick={() => setActiveLightbox(null)}
            className="absolute top-6 right-6 text-white bg-white/10 p-2 rounded-full hover:bg-white/20 transition-all cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={activeLightbox}
            alt="Expanded view"
            className="max-h-[85vh] max-w-[90vw] object-contain rounded-xl border border-white/10 animate-in zoom-in-95 duration-200"
          />
        </div>
      )}

    </div>
  );
}
