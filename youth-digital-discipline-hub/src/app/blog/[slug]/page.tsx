import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "@/components/ui/Button";

// Mock data - in a real app, this would come from a database or CMS
const blogPosts = [
  {
    id: "1",
    title: "Understanding Digital Addiction: A Guide for Muslim Youth",
    content: "Digital addiction has become a significant challenge for Muslim youth today. With constant access to smartphones, social media, and endless entertainment, it's easy to lose hours without realizing it. This addiction not only affects our productivity but also impacts our spiritual growth and connection with Allah.\n\nIn this comprehensive guide, we'll explore:\n\n1. The signs of digital addiction\n2. How it affects our salah, Quran recitation, and other acts of worship\n3. The psychological impact on our mental health\n4. Practical steps to reduce screen time\n5. Islamic perspectives on moderation and self-control\n\nBy understanding the root causes and effects of digital addiction, we can take proactive steps to reclaim our time for what truly matters.",
    author: "Ustadh Ahmed Hassan",
    date: "2025-09-01",
    category: "digital-detox",
    readTime: "5 min read"
  },
  {
    id: "2",
    title: "Sunnah Habits for Digital Discipline",
    content: "The Prophet Muhammad (PBUH) was the perfect example of time management and self-discipline. By studying his habits, we can learn valuable lessons for managing our digital lives.\n\nKey Sunnah habits for digital discipline include:\n\n1. Starting the day with remembrance of Allah\n2. Setting clear intentions before using devices\n3. Taking regular breaks for dhikr and reflection\n4. Practicing gratitude for technology while maintaining boundaries\n5. Prioritizing beneficial knowledge over entertainment\n\nImplementing these habits gradually can transform your relationship with technology and help you use it as a tool for good rather than a source of distraction.",
    author: "Sister Maryam Ali",
    date: "2025-08-25",
    category: "sunnah-habits",
    readTime: "4 min read"
  },
  {
    id: "3",
    title: "Time Management Tips from the Quran and Sunnah",
    content: "Time is one of the most precious gifts from Allah, and how we spend it reflects our priorities and values. The Quran and Sunnah provide timeless wisdom on effective time management.\n\nKey principles include:\n\n1. The importance of intention (niyyah) in all our actions\n2. Balancing worldly responsibilities with spiritual duties\n3. The concept of 'istighfar' (seeking forgiveness) as a time management tool\n4. Prioritizing beneficial knowledge and dhikr\n5. Setting boundaries for permissible entertainment\n\nBy applying these principles, we can develop a healthier relationship with technology and ensure our digital activities align with our Islamic values.",
    author: "Dr. Khalid Mahmoud",
    date: "2025-08-18",
    category: "time-management",
    readTime: "6 min read"
  },
  {
    id: "4",
    title: "Building Productive Routines: A Practical Guide",
    content: "Building productive routines is essential for maintaining digital discipline. Without structure, it's easy to fall into unproductive patterns that waste time and energy.\n\nSteps to build productive routines:\n\n1. Start with small, achievable changes\n2. Create a morning routine that centers you spiritually\n3. Set specific times for checking messages and social media\n4. Use the Pomodoro technique for focused work sessions\n5. Schedule regular breaks for physical movement and dhikr\n6. End your day with reflection and planning\n\nConsistency is more important than perfection. Focus on building habits gradually and be patient with yourself as you develop new routines.",
    author: "Brother Yusuf Khan",
    date: "2025-08-10",
    category: "productivity",
    readTime: "5 min read"
  }
];

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find(post => post.id === params.slug);
  
  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-dark-bg text-light-text py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        <Link href="/blog" className="text-primary-green hover:underline mb-6 inline-block transition-mindful">
          ← Back to Blog
        </Link>
        
        <article className="bg-gray-900 rounded-xl border border-gray-800 p-6 md:p-8">
          <div className="mb-6">
            <span className="text-sm text-primary-green font-medium">{post.category.replace('-', ' ')}</span>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mt-2 mb-4 text-primary-green mindful-heading">{post.title}</h1>
            <div className="flex flex-wrap items-center text-gray-400 text-sm">
              <span>By {post.author}</span>
              <span className="mx-2">•</span>
              <span>{post.date}</span>
              <span className="mx-2">•</span>
              <span>{post.readTime}</span>
            </div>
          </div>
          
          <div className="prose prose-invert max-w-none">
            {post.content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="mb-4 text-lg mindful-text">
                {paragraph}
              </p>
            ))}
          </div>
        </article>
        
        <div className="mt-8 flex justify-between">
          <Button variant="outline" className="transition-mindful">Previous Post</Button>
          <Button variant="outline" className="transition-mindful">Next Post</Button>
        </div>
      </div>
    </div>
  );
}