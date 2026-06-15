import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { 
  User, 
  VolunteerApplication, 
  InternshipApplication, 
  InternshipListing, 
  FundraiserEvent, 
  EventRegistration, 
  BlogPost, 
  DonationRecord, 
  FeedbackMessage, 
  AppStatistics,
  VolunteerLog
} from '../src/types';

const DATA_DIR = path.join(process.cwd(), '.data');
const DB_FILE = path.join(DATA_DIR, 'database.json');
const SECRET_KEY = process.env.JWT_SECRET || 'nayepankh_secret_secure_key_2026';

// Helper to encrypt password using PBKDF2 (Native & highly secure)
export function hashPassword(password: string, salt: string): string {
  return crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
}

// Simple and secure token generation and validation to mimic JWT
export function createToken(payload: { id: string; email: string; role: string }): string {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const payloadStr = Buffer.from(JSON.stringify({ ...payload, exp: Date.now() + 24 * 60 * 60 * 1000 })).toString('base64url');
  const signature = crypto.createHmac('sha256', SECRET_KEY).update(`${header}.${payloadStr}`).digest('base64url');
  return `${header}.${payloadStr}.${signature}`;
}

export function verifyToken(token: string): { id: string; email: string; role: string } | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const [header, payloadStr, signature] = parts;
    const expectedSig = crypto.createHmac('sha256', SECRET_KEY).update(`${header}.${payloadStr}`).digest('base64url');
    if (signature !== expectedSig) return null;
    
    const payload = JSON.parse(Buffer.from(payloadStr, 'base64url').toString('utf8'));
    if (payload.exp && Date.now() > payload.exp) {
      return null; // Token expired
    }
    return { id: payload.id, email: payload.email, role: payload.role };
  } catch {
    return null;
  }
}

interface DatabaseJSON {
  users: Array<User & { passwordHash: string; salt: string }>;
  volunteers: VolunteerApplication[];
  internships: InternshipApplication[];
  internshipListings: InternshipListing[];
  events: FundraiserEvent[];
  eventRegistrations: EventRegistration[];
  blogs: BlogPost[];
  donations: DonationRecord[];
  feedback: FeedbackMessage[];
  subscribers: Array<{ email: string; subscribedAt: string }>;
  stats: AppStatistics;
  volunteerLogs: VolunteerLog[];
}

// Initial Seeding
const INITIAL_DATABASE: DatabaseJSON = {
  users: [
    {
      id: "admin-1",
      name: "Prashant Shukla",
      email: "admin@nayepankh.org",
      role: "admin",
      createdAt: new Date().toISOString(),
      salt: "adminsalt",
      passwordHash: hashPassword("adminpassword", "adminsalt")
    },
    {
      id: "user-1",
      name: "Rahul Sharma",
      email: "user@nayepankh.org",
      role: "user",
      createdAt: new Date().toISOString(),
      salt: "usersalt",
      passwordHash: hashPassword("userpassword", "usersalt")
    }
  ],
  volunteers: [
    {
      id: "vol-1",
      name: "Meera Nair",
      email: "meera.nair@gmail.com",
      phone: "+91 9876543210",
      skills: ["Teaching", "Storytelling", "Mentoring"],
      availability: "weekends",
      motivation: "I love spending time with children and helping them build confidence in high school English and basic public speaking.",
      status: "accepted",
      createdAt: "2026-05-14T09:00:00Z"
    },
    {
      id: "vol-2",
      name: "Amit Patel",
      email: "amit.patel@hotmail.com",
      phone: "+91 8765432109",
      skills: ["Social Media", "Photography"],
      availability: "flexible",
      motivation: "Want to use my media management skills during weekends to capture the beautiful impact stories of NayePankh Foundation.",
      status: "pending",
      createdAt: "2026-06-12T14:30:00Z"
    }
  ],
  internships: [
    {
      id: "int-app-1",
      internshipId: "list-1",
      title: "Social Media & Growth",
      name: "Shreya Gupta",
      email: "shreya.g@university.edu",
      phone: "+91 7654321098",
      education: "B.A. Journalism and Mass Communication, 3rd Year",
      resumeFileName: "shreya_gupta_resume.pdf",
      resumeUrl: "data:application/pdf;base64,JVBERi0xLjQKJ..." ,
      status: "shortlisted",
      createdAt: "2026-06-01T11:00:00Z"
    }
  ],
  internshipListings: [
    {
      id: "list-1",
      title: "Content Writing & Social Media Intern",
      department: "Communication & Public Relations",
      duration: "2 Months",
      type: "remote",
      description: "NayePankh Foundation is looking for an enthusiastic storyteller. You will design engaging social media copy, write newsletters, and catalog progress journals from education projects.",
      requirements: [
        "Excellent written English and Hindi copy translation",
        "Familiarity with Canva and managing Instagram/LinkedIn",
        "Strong empathy and enthusiasm for volunteer advocacy",
        "Availability for 12-15 hours a week"
      ],
      responsibilities: [
        "Develop 3-4 creative social posts weekly",
        "Draft monthly impact newsletters for our direct donors",
        "Interview project leaders and transform fields-reports into visual blog stories",
        "Optimize blog text for basic search visibility"
      ],
      openings: 5
    },
    {
      id: "list-2",
      title: "Web Development & Digital Assets Intern",
      department: "Technology",
      duration: "3  Months",
      type: "hybrid",
      description: "Support our engineering team in building secure registration panels, donation gateways, and managing content workflows on the admin dashboard.",
      requirements: [
        "Knowledge of React, Tailwind CSS, and Node.js",
        "Experience creating functional forms with backend integrations",
        "Prior GitHub exposure and collaborative merge flows"
      ],
      responsibilities: [
        "Upgrade visual user dashboards with responsive stats",
        "Build secure forms with validation",
        "Integrate search features across blogs and galleries"
      ],
      openings: 2
    },
    {
      id: "list-3",
      title: "Human Resources Coordinator Intern",
      department: "Talent Acquisition & Volunteering",
      duration: "2 Months",
      type: "remote",
      description: "Manage applications, vet skill requirements, and schedule onboarding calls for volunteers joining our child education courses.",
      requirements: [
        "Strong conversational and organizational capacity",
        "Pursuing/completed Bachelor's in Management, Psychology or equivalent",
        "High promptness in resolving coordinator queries over calls"
      ],
      responsibilities: [
        "Filter and review volunteer profiles weekly",
        "Coordinate interview groups and onboarding links",
        "Draft official verification letters for volunteers"
      ],
      openings: 3
    }
  ],
  events: [
    {
      id: "event-1",
      title: "Run For Education 5K Marathon",
      description: "Join pathbreakers across the city in a 5K charity run to raise awareness and support primary libraries for underprivileged school districts. Registration fees go directly to procuring syllabus books.",
      date: "2026-07-20",
      time: "06:00 AM - 09:00 AM",
      location: "Nehru Park, Chanakyapuri, New Delhi",
      image: "https://images.unsplash.com/photo-1502224562085-639556652f33?auto=format&fit=crop&q=80&w=800",
      category: "education",
      capacity: 300,
      registeredCount: 142,
      tags: ["Charity Run", "Books", "Primary Education"]
    },
    {
      id: "event-2",
      title: "NayePankh Skill Summit & Exhibition",
      description: "An exhibition showcasing handlooms and clothing designs crafted exclusively by women of our skill-development empowerment centers. Buy items to support independent micro-families directly.",
      date: "2026-08-15",
      time: "11:00 AM - 07:00 PM",
      location: "Pragati Maidan, Hall 4, New Delhi",
      image: "https://images.unsplash.com/photo-1489769002244-5393920dfde4?auto=format&fit=crop&q=80&w=800",
      category: "empowerment",
      capacity: 500,
      registeredCount: 88,
      tags: ["Handicrafts", "Skill Development", "Exhibition"]
    },
    {
      id: "event-3",
      title: "GreenWings Tree Plantation Campaign",
      description: "Tackle urban deforestation by planting local neem, peepal, and fruit-bearing tree samplings around suburban government parks. We provide tools, seeds, and high-quality soil support.",
      date: "2026-09-05",
      time: "08:00 AM - 12:00 PM",
      location: "Vasant Kunj Community Woods, Delhi",
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800",
      category: "environment",
      capacity: 150,
      registeredCount: 64,
      tags: ["Eco-friendly", "Tree Plantation", "Delhi Green"]
    }
  ],
  eventRegistrations: [
    {
      id: "reg-1",
      eventId: "event-1",
      eventTitle: "Run For Education 5K Marathon",
      name: "Rohan Khanna",
      email: "rohan@gmail.com",
      phone: "+91 9112233445",
      tickets: 2,
      createdAt: "2026-06-10T10:15:00Z"
    }
  ],
  blogs: [
    {
      id: "blog-1",
      title: "Laying Foundation Blocks: Bridging the Digital Literacy Divide",
      slug: "bridging-digital-literacy-divide",
      summary: "Explore how NayePankh Foundation builds digital resource corners inside primary government schools, changing the tech paradigm for rural children.",
      content: `### Ground Realities of Remote Learning

Technology has redefined the contours of knowledge. However, when we visit village communities just 70 kilometers outside the capital, we find children in eighth grade who have never booted a computer. Textbook drawings of monitor screens do little to cultivate true computational thinking.

Recognizing this, **NayePankh Foundation** launched the *Bridge-IT Classroom* program. By recycling high-quality refurbished laptops from corporate donors, we construct modular computer rooms.

### Step-by-Step Empowering Framework
1. **Infrastructure Installation**: Equipping primary state schools with a solar power battery backup, an inventory of 5 fully loaded laptops, and a projectors setup.
2. **Community Mentor Training**: Educating local high-school graduates in basic system operations, allowing them to lead standard daily computational workshops.
3. **Immersive Syllabus**: Focusing on hands-on applications—typing drills, online learning, visual slide layout, and initial visual block programming.

Currently, over 2,500 children use these workstations weekly. Technology ceases to feel like a distant privilege; instead, it is an accessible tool that grants them wings to seek information independently.`,
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800",
      author: "Prashant Shukla",
      category: "Education",
      tags: ["Digital Literacy", "Rural Schools", "Laptops Initiative"],
      readTime: "4 Mins",
      publishedAt: "2026-04-10T08:00:00Z",
      likes: 48,
      comments: [
        { author: "Kavita Rawat", content: "This is beautiful! Tech is absolutely necessary in secondary standards.", date: "2026-04-11T12:00:00Z" }
      ]
    },
    {
      id: "blog-2",
      title: "Unstoppable Futures: Financial Independence via Creative Crafting",
      slug: "financial-independence-creative-crafting",
      summary: "Meet the inspiring women of our Dwarka Skill Center who are rewriting their families' financial stories through advanced tailoring, garment layout, and bazaar skills.",
      content: `### Redefining Independence For Family Units

Domestic labor is often unrecognized. Millions of women in high-density urban resettlement colonies aspire to support their children's secondary education but lack paths to financial inclusion.

Our **Women's Independence Sewing Cohort** targets physical capacity building. In a six-month intensive course, we offer:
- Full sewing machine mastery.
- Pattern drafting for children's uniforms and premium curtains.
- Basic accounting, e-commerce listing, and price quoting.

### Success Story Focus: Sumitra's Startup
Sumitra entered our training with no prior sewing background. Today, she coordinates a sewing group of four women from our center, supplying school uniforms to three local municipal kindergartens. She earns over ₹18,000 monthly, establishing strong security for her family.

Buying local helps fuel these self-managed systems. When you purchase an item from a NayePankh exhibition, you directly fund sustainable local entrepreneurship!`,
      image: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=800",
      author: "Shreya Gupta",
      category: "Women Empowerment",
      tags: ["Tailoring", "Empowerment", "Micro-loans"],
      readTime: "5 Mins",
      publishedAt: "2026-05-22T10:30:00Z",
      likes: 56,
      comments: []
    },
    {
      id: "blog-3",
      title: "Transforming Plastic Waste into Desks for Children",
      slug: "waste-plastic-children-desks",
      summary: "Our GreenWings team collects single-use plastics and works with processing plants to mold safe, durable desks for schools undergoing textbook transformations.",
      content: `### The Double Crisis: Waste and Infrastructure

Every day, Delhi generates tons of plastic waste. Simultaneously, hundreds of rural schools lack standard desk-and-chair setups. Children sit on cold concrete floors for six hours daily, leading to chronic back strains and severe focus exhaustion.

*Desks-from-Debris* is our custom action loop that addresses both environmental recovery and child welfare.

### How it Works
We host public collection cycles across housing societies, collecting heavy shopping bags, milk jugs, and PET bottles. Our industrial plastic partner sterilizes, shreds, and compresses this plastic waste under heavy heat to form rigid panels. Finally, carpentry units wrap these sturdy blocks around light metal frames to create compact, robust double-seater desks.

Each double desk upcycles approximately **24 kilograms of plastic waste**. 

Over 1,200 recycled desks have already been shipped to rural schools, providing a clean, posture-safe learning environment for children.`,
      image: "https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&q=80&w=800",
      author: "Amit Patel",
      category: "Environment",
      tags: ["Upcycling", "Clean Delhi", "Syllabus Infrastructure"],
      readTime: "3 Mins",
      publishedAt: "2026-06-05T14:00:00Z",
      likes: 39,
      comments: []
    }
  ],
  donations: [
    {
      id: "don-1",
      donorName: "Vikram Malhotra",
      donorEmail: "vikram@yahoo.com",
      amount: 15000,
      program: "education",
      paymentMethod: "UPI/Card",
      status: "success",
      date: "2026-06-01T15:24:00Z",
      isAnonymous: false,
      message: "Keep up the excellent transparent work with primary school computer setups!"
    },
    {
      id: "don-2",
      donorName: "Anjali Gupta",
      donorEmail: "anjali@gmail.com",
      amount: 5000,
      program: "women_empowerment",
      paymentMethod: "Card",
      status: "success",
      date: "2026-06-08T18:40:00Z",
      isAnonymous: false,
      message: "Supporting Sumitra and other self-starting sewing groups!"
    },
    {
      id: "don-3",
      donorName: "Friend of NayePankh",
      donorEmail: "anon@nayepankh.org",
      amount: 2500,
      program: "general",
      paymentMethod: "NetBanking",
      status: "success",
      date: "2026-06-12T09:15:00Z",
      isAnonymous: true
    }
  ],
  feedback: [
    {
      id: "feed-1",
      name: "Sanjay Dixit",
      email: "sanjay@outlook.com",
      subject: "CSR Collaboration Inquiry",
      message: "We would love to explore a corporate partnership in CSR to fund laptops for local schools. Please connect our HR office with your team leaders.",
      status: "unread",
      createdAt: "2026-06-10T11:45:00Z"
    }
  ],
  subscribers: [
    { email: "volunteer.nayepankh@gmail.com", subscribedAt: "2026-06-01T08:00:00Z" }
  ],
  stats: {
    livesImpacted: 15420,
    volunteersMobilized: 1850,
    mealsServed: 45000,
    treesPlanted: 8200
  },
  volunteerLogs: [
    {
      id: "log-1",
      email: "user@nayepankh.org",
      activityName: "Computer Lab Setup & Internet Routing",
      date: "2026-06-02",
      hours: 12,
      category: "Technology",
      status: "approved"
    },
    {
      id: "log-2",
      email: "user@nayepankh.org",
      activityName: "Run For Education 5K Logistics Support",
      date: "2026-06-10",
      hours: 5,
      category: "Events",
      status: "approved"
    },
    {
      id: "log-3",
      email: "user@nayepankh.org",
      activityName: "Classroom English Reading Circles",
      date: "2026-06-12",
      hours: 8,
      category: "Education",
      status: "approved"
    },
    {
      id: "log-4",
      email: "meera.nair@gmail.com",
      activityName: "High School English & Accent Mentorship",
      date: "2026-05-20",
      hours: 16,
      category: "Education",
      status: "approved"
    }
  ]
};

// Seed database inside JSON collection
export function initDB(): DatabaseJSON {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  if (!fs.existsSync(DB_FILE)) {
    console.log("No database file found. Seeding initial NayePankh NGO database...");
    fs.writeFileSync(DB_FILE, JSON.stringify(INITIAL_DATABASE, null, 2), 'utf8');
    return INITIAL_DATABASE;
  }

  try {
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (!parsed.volunteerLogs) {
      parsed.volunteerLogs = [
        {
          id: "log-1",
          email: "user@nayepankh.org",
          activityName: "Computer Lab Setup & Internet Routing",
          date: "2026-06-02",
          hours: 12,
          category: "Technology",
          status: "approved"
        },
        {
          id: "log-2",
          email: "user@nayepankh.org",
          activityName: "Run For Education 5K Logistics Support",
          date: "2026-06-10",
          hours: 5,
          category: "Events",
          status: "approved"
        },
        {
          id: "log-3",
          email: "user@nayepankh.org",
          activityName: "Classroom English Reading Circles",
          date: "2026-06-12",
          hours: 8,
          category: "Education",
          status: "approved"
        },
        {
          id: "log-4",
          email: "meera.nair@gmail.com",
          activityName: "High School English & Accent Mentorship",
          date: "2026-05-20",
          hours: 16,
          category: "Education",
          status: "approved"
        }
      ];
      fs.writeFileSync(DB_FILE, JSON.stringify(parsed, null, 2), 'utf8');
    }
    return parsed;
  } catch (err) {
    console.error("Failed to parse database file, re-initializing target: ", err);
    fs.writeFileSync(DB_FILE, JSON.stringify(INITIAL_DATABASE, null, 2), 'utf8');
    return INITIAL_DATABASE;
  }
}

// Global reference database
let cache = initDB();

function persist() {
  fs.writeFileSync(DB_FILE, JSON.stringify(cache, null, 2), 'utf8');
}

export const dbCollections = {
  users: {
    find: () => cache.users,
    findByEmail: (email: string) => cache.users.find(u => u.email.toLowerCase() === email.toLowerCase()),
    findById: (id: string) => cache.users.find(u => u.id === id),
    create: (user: User & { passwordHash: string; salt: string }) => {
      cache.users.push(user);
      persist();
      return user;
    }
  },
  volunteers: {
    find: () => cache.volunteers,
    create: (app: VolunteerApplication) => {
      cache.volunteers.push(app);
      persist();
      return app;
    },
    findByIdAndUpdate: (id: string, updates: Partial<VolunteerApplication>) => {
      const idx = cache.volunteers.findIndex(v => v.id === id);
      if (idx !== -1) {
        cache.volunteers[idx] = { ...cache.volunteers[idx], ...updates };
        persist();
        return cache.volunteers[idx];
      }
      return null;
    }
  },
  internships: {
    find: () => cache.internships,
    create: (app: InternshipApplication) => {
      cache.internships.push(app);
      persist();
      return app;
    },
    findByIdAndUpdate: (id: string, updates: Partial<InternshipApplication>) => {
      const idx = cache.internships.findIndex(i => i.id === id);
      if (idx !== -1) {
        cache.internships[idx] = { ...cache.internships[idx], ...updates };
        persist();
        return cache.internships[idx];
      }
      return null;
    }
  },
  internshipListings: {
    find: () => cache.internshipListings
  },
  events: {
    find: () => cache.events,
    findById: (id: string) => cache.events.find(e => e.id === id),
    updateRegisteredCount: (id: string, tickets: number) => {
      const event = cache.events.find(e => e.id === id);
      if (event) {
        event.registeredCount = Math.min(event.capacity, event.registeredCount + tickets);
        persist();
        return event;
      }
      return null;
    }
  },
  eventRegistrations: {
    find: () => cache.eventRegistrations,
    create: (reg: EventRegistration) => {
      cache.eventRegistrations.push(reg);
      persist();
      return reg;
    }
  },
  blogs: {
    find: () => cache.blogs,
    findById: (id: string) => cache.blogs.find(b => b.id === id),
    create: (blog: BlogPost) => {
      cache.blogs.push(blog);
      persist();
      return blog;
    },
    delete: (id: string) => {
      cache.blogs = cache.blogs.filter(b => b.id !== id);
      persist();
      return true;
    },
    like: (id: string) => {
      const b = cache.blogs.find(blog => blog.id === id);
      if (b) {
        b.likes += 1;
        persist();
        return b.likes;
      }
      return 0;
    },
    addComment: (id: string, comment: { author: string; content: string; date: string }) => {
      const b = cache.blogs.find(blog => blog.id === id);
      if (b) {
        b.comments.push(comment);
        persist();
        return b;
      }
      return null;
    }
  },
  donations: {
    find: () => cache.donations,
    create: (donation: DonationRecord) => {
      cache.donations.push(donation);
      
      // Update running metrics beautifully!
      if (donation.status === 'success') {
        const amt = donation.amount;
        cache.stats.livesImpacted += Math.floor(amt / 100);
        if (donation.program === 'education') {
          // Serve meals/books metrics
          cache.stats.mealsServed += Math.floor(amt / 50);
        } else if (donation.program === 'environment') {
          cache.stats.treesPlanted += Math.floor(amt / 150);
        }
      }
      
      persist();
      return donation;
    }
  },
  feedback: {
    find: () => cache.feedback,
    create: (msg: FeedbackMessage) => {
      cache.feedback.push(msg);
      persist();
      return msg;
    },
    findByIdAndUpdate: (id: string, status: 'read' | 'replied') => {
      const f = cache.feedback.find(msg => msg.id === id);
      if (f) {
        f.status = status;
        persist();
        return f;
      }
      return null;
    }
  },
  subscribers: {
    find: () => cache.subscribers,
    create: (email: string) => {
      if (!cache.subscribers.some(s => s.email.toLowerCase() === email.toLowerCase())) {
        cache.subscribers.push({ email, subscribedAt: new Date().toISOString() });
        persist();
      }
      return true;
    }
  },
  stats: {
    get: () => cache.stats
  },
  volunteerLogs: {
    find: () => cache.volunteerLogs || [],
    findByEmail: (email: string) => (cache.volunteerLogs || []).filter(l => l.email.toLowerCase() === email.toLowerCase()),
    create: (log: VolunteerLog) => {
      if (!cache.volunteerLogs) cache.volunteerLogs = [];
      cache.volunteerLogs.push(log);
      persist();
      return log;
    }
  }
};
