import React, { useEffect, useState } from 'react';
import { Search, Heart, MessageSquare, Calendar, User, BookOpen, Clock, AlignLeft, Send, AlertCircle } from 'lucide-react';
import { BlogPost } from '../types';

interface BlogProps {
  onAddToast: (msg: string, type: 'success' | 'error' | 'info') => void;
  user: any;
}

export default function Blog({ onAddToast, user }: BlogProps) {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  // Reader overlay modal states
  const [readingBlog, setReadingBlog] = useState<BlogPost | null>(null);
  
  // Comment typing states
  const [commentAuthor, setCommentAuthor] = useState(user ? user.name : '');
  const [commentContent, setCommentContent] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);

  // Fetch blogs with parameters
  const fetchBlogsList = () => {
    setLoading(true);
    const catQuery = activeCategory === 'All' ? '' : activeCategory;
    const url = `/api/blogs?q=${encodeURIComponent(searchQuery)}&category=${encodeURIComponent(catQuery)}`;
    
    fetch(url)
      .then(res => res.json())
      .then(data => {
        setBlogs(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchBlogsList();
  }, [searchQuery, activeCategory]);

  const handleLike = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering full reader view on button click
    try {
      const res = await fetch(`/api/blogs/${id}/like`, { method: 'POST' });
      const data = await res.json();
      if (res.ok) {
        // Update likes in active list
        setBlogs(blogs.map(b => b.id === id ? { ...b, likes: data.likes } : b));
        if (readingBlog && readingBlog.id === id) {
          setReadingBlog({ ...readingBlog, likes: data.likes });
        }
        onAddToast('Blog post liked!', 'success');
      }
    } catch {
      onAddToast('Failed to log like', 'error');
    }
  };

  const handlePostComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!readingBlog) return;
    if (!commentAuthor.trim() || !commentContent.trim()) {
      onAddToast('Enter both name and comment details.', 'error');
      return;
    }

    setSubmittingComment(true);
    try {
      const resp = await fetch(`/api/blogs/${readingBlog.id}/comment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          author: commentAuthor.trim(),
          content: commentContent.trim()
        })
      });

      const updated = await resp.json();
      if (resp.ok) {
        setReadingBlog(updated);
        // Refresh local blogs lists
        setBlogs(blogs.map(b => b.id === updated.id ? updated : b));
        setCommentContent('');
        onAddToast('Comment posted successfully!', 'success');
      } else {
        onAddToast(updated.error || 'Failed to publish comment', 'error');
      }
    } catch {
      onAddToast('Failed to save comment.', 'error');
    } finally {
      setSubmittingComment(false);
    }
  };

  const categories = ['All', 'Education', 'Women Empowerment', 'Environment', 'Health & Welfare', 'Inside NayePankh'];

  return (
    <div className="space-y-16 pb-20 dark:bg-zinc-950 dark:text-gray-150 transition-colors duration-300 animate-in fade-in duration-500">
      
      {/* 1. HERO HEADER */}
      <section className="bg-gradient-to-b from-amber-500/5 to-white py-16 text-center dark:from-zinc-900/10 dark:to-zinc-950">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-600 dark:text-amber-500">Publications & Journals</span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-gray-900 dark:text-white pb-1">Field Stories and Progress Letters</h1>
          <p className="text-sm sm:text-base text-gray-500 dark:text-zinc-300 max-w-xl mx-auto leading-relaxed">
            Read direct insights and operational updates on laptops camps, upcycling campaigns, and seamstress centers.
          </p>

          {/* Search Input bar */}
          <div className="max-w-md mx-auto pt-6 flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles, keywords, tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-zinc-805 bg-white dark:bg-zinc-900 rounded-2xl text-xs focus:ring-1 focus:ring-amber-500 focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. TAB TOGGLE & CARDS GRID */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Category sliding pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-3 border-b border-gray-100 dark:border-zinc-850 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4.5 py-1.5 text-xs font-bold rounded-full transition-all shrink-0 cursor-pointer ${activeCategory === cat ? 'bg-amber-500 text-white shadow' : 'bg-gray-50 text-gray-500 hover:bg-gray-100 dark:bg-zinc-90 w-auto dark:text-zinc-350 dark:hover:bg-zinc-900'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Listings display */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map(n => (
              <div key={n} className="h-96 bg-gray-50 dark:bg-zinc-900 animate-pulse rounded-2xl"></div>
            ))}
          </div>
        ) : blogs.length === 0 ? (
          <div className="p-12 border border-dashed rounded-3xl text-center text-gray-400">
            No active articles match your selected keyword or category parameters.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <article
                key={blog.id}
                onClick={() => setReadingBlog(blog)}
                className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-805 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between cursor-pointer"
              >
                {/* Visual Banner */}
                <div className="h-44 relative overflow-hidden shrink-0">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute bottom-3 left-3 bg-white/95 text-gray-900 dark:bg-zinc-900 dark:text-white text-[9px] font-extrabold px-2.5 py-1 rounded-md uppercase border shadow-sm">
                    {blog.category}
                  </div>
                </div>

                {/* Info details */}
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                      <Calendar className="h-3 w-3 text-amber-500" />
                      <span>{new Date(blog.publishedAt).toLocaleDateString()}</span>
                      <span>•</span>
                      <Clock className="h-3 w-3 text-amber-500" />
                      <span>{blog.readTime}</span>
                    </div>

                    <h3 className="text-base font-bold text-gray-950 dark:text-white line-clamp-2 leading-snug">
                      {blog.title}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed font-normal line-clamp-3">
                      {blog.summary}
                    </p>
                  </div>

                  {/* Actions log counts */}
                  <div className="pt-4 border-t border-gray-100 dark:border-zinc-850 flex justify-between items-center text-xs">
                    <span className="flex items-center gap-1 text-gray-450 font-medium">
                      <User className="h-3.5 w-3.5 text-gray-300 shrink-0" />
                      {blog.author}
                    </span>

                    <div className="flex gap-3">
                      <button
                        onClick={(e) => handleLike(blog.id, e)}
                        className="flex items-center gap-1 text-gray-450 hover:text-rose-500 active:scale-90 transition-transform cursor-pointer"
                        title="Like Post"
                        id={`like-post-${blog.id}`}
                      >
                        <Heart className="h-4 w-4 fill-none" />
                        <span className="font-semibold">{blog.likes}</span>
                      </button>
                      <span className="flex items-center gap-1 text-gray-450">
                        <MessageSquare className="h-4 w-4" />
                        <span className="font-semibold">{blog.comments.length}</span>
                      </span>
                    </div>
                  </div>

                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* 3. IMMERSED MARKDOWN READER DRAWER OVERLAY */}
      {readingBlog && (
        <div className="fixed inset-0 z-50 flex items-stretch justify-end bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-zinc-900 w-full max-w-2xl border-l min-h-screen overflow-y-auto p-6 sm:p-10 space-y-8 relative animate-in slide-in-from-right duration-300 dark:border-zinc-805 shadow-2xl flex flex-col justify-between">
            
            <div className="space-y-6">
              {/* Controls */}
              <div className="flex justify-between items-center">
                <button
                  onClick={() => setReadingBlog(null)}
                  className="px-4 py-1.5 rounded-xl border border-gray-200 dark:border-zinc-800 text-xs font-bold text-gray-700 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  ← Back to Articles
                </button>
                <span className="bg-amber-500/10 text-amber-600 dark:text-amber-400 font-extrabold text-[10px] px-3 py-1 rounded-full uppercase tracking-wider border border-amber-500/20">
                  {readingBlog.category}
                </span>
              </div>

              {/* Title & Banner */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                  <span>Published {new Date(readingBlog.publishedAt).toLocaleDateString()}</span>
                  <span>•</span>
                  <span>{readingBlog.readTime} reading time</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight leading-snug">
                  {readingBlog.title}
                </h1>
                
                <div className="flex items-center gap-2 py-1.5">
                  <div className="h-7 w-7 rounded-full bg-amber-500 flex items-center justify-center text-white font-black text-xs">
                    {readingBlog.author[0]}
                  </div>
                  <span className="text-xs font-semibold text-gray-700 dark:text-zinc-300">Authored by {readingBlog.author}</span>
                </div>
              </div>

              {/* Image */}
              <div className="h-60 rounded-2xl overflow-hidden shadow-md">
                <img
                  src={readingBlog.image}
                  alt={readingBlog.title}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Markdown Content Parser simulation */}
              <div className="text-sm text-gray-700 dark:text-zinc-300 leading-relaxed font-normal space-y-4">
                {readingBlog.content.split('\n\n').map((para, idx) => {
                  if (para.startsWith('### ')) {
                    return <h3 key={idx} className="text-lg font-extrabold text-gray-950 dark:text-white pt-4">{para.replace('### ', '')}</h3>;
                  }
                  if (para.startsWith('1. ') || para.startsWith('- ')) {
                    return (
                      <ul key={idx} className="list-disc list-inside space-y-1 bg-gray-50 dark:bg-zinc-950/40 p-3 rounded-xl border border-gray-150/50 dark:border-zinc-850">
                        {para.split('\n').map((li, lidx) => (
                          <li key={lidx}>{li.replace(/^[0-9]\.\s*|^\-\s*/, '')}</li>
                        ))}
                      </ul>
                    );
                  }
                  return <p key={idx}>{para.replace(/\*\*/g, '')}</p>;
                })}
              </div>

              {/* Like action */}
              <div className="pt-4 border-t border-gray-150 dark:border-zinc-850 flex items-center justify-between">
                <span className="text-xs text-gray-400 font-semibold">{readingBlog.likes} people found this story impactful</span>
                <button
                  onClick={(e) => handleLike(readingBlog.id, e)}
                  className="flex items-center gap-1.5 text-xs font-bold text-rose-600 bg-rose-50 dark:bg-rose-950/20 px-3.5 py-2 border border-rose-150/40 dark:border-rose-950 rounded-xl hover:scale-105 transition-transform"
                  id={`like-post-extended-${readingBlog.id}`}
                >
                  <Heart className="h-4.5 w-4.5 fill-current text-rose-500" />
                  Like Post
                </button>
              </div>
            </div>

            {/* Comments block (Full simulated CRUD thread) */}
            <div className="pt-10 border-t border-gray-200 dark:border-zinc-850 space-y-4">
              <h3 className="text-sm font-extrabold uppercase tracking-widest text-amber-600 dark:text-amber-500 flex items-center gap-1.5">
                <MessageSquare className="h-4.5 w-4.5 shrink-0" />
                Comments Dialogue ({readingBlog.comments.length})
              </h3>

              {readingBlog.comments.length === 0 ? (
                <p className="text-xs text-gray-450 italic">No comments published yet. Be the first to express opinion!</p>
              ) : (
                <div className="space-y-3 max-h-[220px] overflow-y-auto pr-2">
                  {readingBlog.comments.map((comment, cidx) => (
                    <div key={cidx} className="p-3 bg-gray-50 dark:bg-zinc-950 text-xs rounded-xl border border-gray-150 dark:border-zinc-850 space-y-1">
                      <div className="flex justify-between font-bold text-gray-900 dark:text-white">
                        <span>{comment.author}</span>
                        <span className="text-[10px] text-gray-400 font-medium">{new Date(comment.date).toLocaleDateString()}</span>
                      </div>
                      <p className="text-gray-650 dark:text-zinc-350">{comment.content}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Comment Writer */}
              <form onSubmit={handlePostComment} className="border-t border-gray-150 dark:border-zinc-850 pt-4 space-y-3" id="blog-comment-form">
                <div className="grid grid-cols-2 gap-2">
                  <input
                    required
                    type="text"
                    placeholder="Enter name"
                    value={commentAuthor}
                    onChange={(e) => setCommentAuthor(e.target.value)}
                    className="text-xs rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 px-3 py-2 focus:outline-none"
                  />
                  <span className="text-[10px] text-gray-400 self-center leading-tight">Represent your authentic name during comment.</span>
                </div>
                <div className="flex gap-1.5">
                  <input
                    required
                    type="text"
                    placeholder="Type comments about story..."
                    value={commentContent}
                    onChange={(e) => setCommentContent(e.target.value)}
                    className="flex-1 text-xs rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 px-3 py-2 focus:outline-none"
                  />
                  <button
                    disabled={submittingComment}
                    type="submit"
                    className="p-2 bg-gradient-to-r from-amber-500 to-rose-600 hover:from-amber-600 hover:to-rose-700 text-white rounded-xl active:scale-95 disabled:opacity-50 transition-transform cursor-pointer"
                    id="comment-submit-button"
                  >
                    <Send className="h-4.5 w-4.5" />
                  </button>
                </div>
              </form>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
