window.CFG = {
 "name": "Portfolio",
 "accent": "#CBF23E",
 "accent2": "#5B4BE8",
 "arch": {
  "cols": [
   [
    {
     "t": "React + Vite",
     "s": "bento grid · Framer Motion"
    }
   ],
   [
    {
     "t": "Express API",
     "s": "rate limit · validation"
    },
    {
     "t": "Visit tracker",
     "s": "session per visitor"
    }
   ],
   [
    {
     "t": "JWT admin",
     "s": "projects CMS"
    },
    {
     "t": "Cloudinary",
     "s": "video demos · media"
    },
    {
     "t": "Report builder",
     "s": "email per visit"
    }
   ],
   [
    {
     "t": "Drizzle ORM",
     "s": "typed queries"
    },
    {
     "t": "PostgreSQL",
     "s": "projects · analytics"
    }
   ]
  ],
  "edges": [
   [
    "React + Vite",
    "Express API"
   ],
   [
    "React + Vite",
    "Visit tracker"
   ],
   [
    "Express API",
    "JWT admin"
   ],
   [
    "Express API",
    "Cloudinary"
   ],
   [
    "Visit tracker",
    "Report builder"
   ],
   [
    "JWT admin",
    "Drizzle ORM"
   ],
   [
    "Drizzle ORM",
    "PostgreSQL"
   ]
  ]
 },
 "decisions": [
  {
   "t": "Content as data",
   "b": "Projects live in Postgres behind an API, so adding one is a data change, not a redeploy."
  },
  {
   "t": "Analytics I own",
   "b": "The backend groups page views into sessions and emails a report when each visit ends."
  },
  {
   "t": "Performance budget",
   "b": "Thumbnails moved to capped WebP and lazy loading instead of 2.6 MB of eager PNGs."
  }
 ],
 "stack": [
  "React 18",
  "Vite",
  "Tailwind",
  "Framer Motion",
  "Express",
  "Drizzle ORM",
  "PostgreSQL",
  "Cloudinary",
  "JWT"
 ],
 "metrics": [],
 "skills": [
  "Product engineering",
  "API design",
  "Web performance",
  "Analytics pipelines"
 ],
 "person": {
  "name": "Monish Puttu",
  "role": "Software engineer · full-stack, AI & ML systems",
  "links": [
   "github.com/monishputtu",
   "monishputtu.com"
  ],
  "status": "Open to opportunities"
 }
};
