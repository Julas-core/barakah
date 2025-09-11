import Link from "next/link";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export default function CommunityPage() {
  return (
    <div className="min-h-screen bg-dark-bg text-light-text py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 content-focused">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-primary-green mindful-heading">Join Our Community</h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mindful-text">
            Connect with like-minded Muslim youth on the same journey to master digital discipline and grow spiritually
          </p>
        </div>

        {/* Community Benefits - Islamic minimalism: Clear value presentation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 max-w-5xl mx-auto">
          <Card className="transition-all duration-300 hover:border-primary-green">
            <CardHeader>
              <div>
                <h2 className="text-2xl font-bold text-primary-green mindful-heading">Why Join Our Community?</h2>
              </div>
            </CardHeader>
            <CardContent>
              <div>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <div className="text-primary-green mr-3 mt-1">✓</div>
                    <span className="text-gray-300 mindful-text">Accountability partners to support your digital detox journey</span>
                  </li>
                  <li className="flex items-start">
                    <div className="text-primary-green mr-3 mt-1">✓</div>
                    <span className="text-gray-300 mindful-text">Daily Islamic motivation and reminders</span>
                  </li>
                  <li className="flex items-start">
                    <div className="text-primary-green mr-3 mt-1">✓</div>
                    <span className="text-gray-300 mindful-text">Q&A sessions with Islamic scholars on technology and spirituality</span>
                  </li>
                  <li className="flex items-start">
                    <div className="text-primary-green mr-3 mt-1">✓</div>
                    <span className="text-gray-300 mindful-text">Resource sharing for halal entertainment and productivity</span>
                  </li>
                  <li className="flex items-start">
                    <div className="text-primary-green mr-3 mt-1">✓</div>
                    <span className="text-gray-300 mindful-text">Discussion forums on digital wellness topics</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card className="transition-all duration-300 hover:border-primary-green">
            <CardHeader>
              <div>
                <h2 className="text-2xl font-bold text-primary-green mindful-heading">Community Guidelines</h2>
              </div>
            </CardHeader>
            <CardContent>
              <div>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <div className="text-primary-green mr-3 mt-1">✓</div>
                    <span className="text-gray-300 mindful-text">Maintain Islamic ethics in all interactions</span>
                  </li>
                  <li className="flex items-start">
                    <div className="text-primary-green mr-3 mt-1">✓</div>
                    <span className="text-gray-300 mindful-text">Respect diverse opinions while staying true to Islamic principles</span>
                  </li>
                  <li className="flex items-start">
                    <div className="text-primary-green mr-3 mt-1">✓</div>
                    <span className="text-gray-300 mindful-text">No inappropriate content, music, or images</span>
                  </li>
                  <li className="flex items-start">
                    <div className="text-primary-green mr-3 mt-1">✓</div>
                    <span className="text-gray-300 mindful-text">Focus on solutions and encouragement, not complaints</span>
                  </li>
                  <li className="flex items-start">
                    <div className="text-primary-green mr-3 mt-1">✓</div>
                    <span className="text-gray-300 mindful-text">Share beneficial knowledge and resources</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Connection Section - Islamic minimalism: Purposeful engagement */}
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-primary-green mindful-heading">Connect With Us</h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto mindful-text">
            Join our growing community of Muslim youth committed to digital discipline and spiritual growth
          </p>
        </div>

        {/* Platform Cards - Islamic minimalism: Clean platform presentation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="text-center transition-all duration-300 hover:border-primary-green">
            <CardHeader>
              <div>
                <div className="bg-blue-900 text-blue-300 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9552-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419-.019 1.3332-.9552 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9552-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9552 2.4189-2.1568 2.4189Z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mindful-heading">Discord Community</h3>
              </div>
            </CardHeader>
            <CardContent>
              <div>
                <p className="text-gray-400 mb-4 mindful-text">
                  Join our main Discord server for daily discussions, accountability groups, and live events
                </p>
                <Button variant="primary" className="w-full transition-mindful">
                  Join Discord Server
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="text-center transition-all duration-300 hover:border-primary-green">
            <CardHeader>
              <div>
                <div className="bg-blue-800 text-blue-300 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm6.066 9.645c.183 4.04-2.83 8.544-8.164 8.544-1.622 0-3.131-.476-4.402-1.291 1.524.18 3.045-.244 4.252-1.189-1.256-.023-2.317-.854-2.684-1.995.451.086.895.061 1.298-.049-1.381-.277-2.335-1.522-2.304-2.853.388.215.83.344 1.301.359-1.279-.855-1.641-2.544-.889-3.835 1.416 1.738 3.533 2.881 5.92 3.001-.419-1.796.944-3.527 2.799-3.527.825 0 1.572.349 2.096.907.654-.128 1.27-.368 1.824-.697-.215.671-.67 1.233-1.263 1.589.581-.07 1.135-.224 1.649-.453-.384.578-.87 1.084-1.433 1.489z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mindful-heading">Twitter/X</h3>
              </div>
            </CardHeader>
            <CardContent>
              <div>
                <p className="text-gray-400 mb-4 mindful-text">
                  Follow us for daily Islamic motivation and digital wellness tips
                </p>
                <Button variant="outline" className="w-full transition-mindful">
                  Follow @YouthDigitalDiscipline
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Final CTA - Islamic minimalism: Clear, purposeful call to action */}
        <div className="mt-12 text-center">
          <Card className="max-w-3xl mx-auto transition-all duration-300 hover:border-primary-green">
            <CardHeader>
              <div>
                <h2 className="text-2xl font-bold text-primary-green mindful-heading">Ready to Transform Your Digital Habits?</h2>
              </div>
            </CardHeader>
            <CardContent>
              <div>
                <p className="text-gray-400 mb-6 mindful-text">
                  Join thousands of Muslim youth who have reclaimed their time for what truly matters
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <Link href="/challenge">
                    <Button size="lg" variant="primary" className="transition-mindful">
                      Start 7-Day Challenge
                    </Button>
                  </Link>
                  <Link href="/blog">
                    <Button size="lg" variant="outline" className="transition-mindful">
                      Read Our Blog
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}