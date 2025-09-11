import Link from "next/link";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/Card";
import Button from "@/components/ui/Button";

// Import blog posts data
const blogPosts = [
  {
    id: "1",
    title: "Understanding Digital Addiction: A Guide for Muslim Youth",
    excerpt: "Learn how excessive screen time affects our spiritual and mental well-being, and practical steps to break free.",
    author: "Ustadh Ahmed Hassan",
    date: "2025-09-01",
    category: "digital-detox",
    readTime: "5 min read"
  },
  {
    id: "2",
    title: "Sunnah Habits for Digital Discipline",
    excerpt: "Discover how implementing the habits of the Prophet Muhammad (PBUH) can help you master digital self-control.",
    author: "Sister Maryam Ali",
    date: "2025-08-25",
    category: "sunnah-habits",
    readTime: "4 min read"
  },
  {
    id: "3",
    title: "Time Management Tips from the Quran and Sunnah",
    excerpt: "Learn how Islamic teachings can guide you to manage your time more effectively in the digital age.",
    author: "Dr. Khalid Mahmoud",
    date: "2025-08-18",
    category: "time-management",
    readTime: "6 min read"
  },
  {
    id: "4",
    title: "Building Productive Routines: A Practical Guide",
    excerpt: "Create sustainable routines that help you stay focused on your goals while maintaining a healthy digital balance.",
    author: "Brother Yusuf Khan",
    date: "2025-08-10",
    category: "productivity",
    readTime: "5 min read"
  }
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-dark-bg text-light-text py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 content-focused">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-primary-green mindful-heading">Blog</h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mindful-text">
            Guides and articles to help Muslim youth master digital discipline and grow spiritually
          </p>
        </div>

        {/* Blog Posts Grid - Islamic minimalism: Clean, focused content presentation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {blogPosts.map((post) => (
            <Card key={post.id} className="h-full flex flex-col transition-all duration-300 hover:border-primary-green">
              <CardHeader>
                <div>
                  <span className="text-sm text-primary-green font-medium">{post.category.replace('-', ' ')}</span>
                  <h2 className="text-xl font-bold mt-2 mindful-heading">{post.title}</h2>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex-grow">
                  <p className="text-gray-400 mb-4 mindful-text">{post.excerpt}</p>
                  <div className="flex items-center text-sm text-gray-500">
                    <span>{post.author}</span>
                    <span className="mx-2">•</span>
                    <span>{post.date}</span>
                    <span className="mx-2">•</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <div className="w-full">
                  <Link href={`/blog/${post.id}`}>
                    <Button variant="outline" className="w-full transition-mindful">
                      Read More
                    </Button>
                  </Link>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Load More - Islamic minimalism: Purposeful interaction */}
        <div className="mt-12 text-center">
          <Button variant="primary" className="transition-mindful">Load More Articles</Button>
        </div>
      </div>
    </div>
  );
}