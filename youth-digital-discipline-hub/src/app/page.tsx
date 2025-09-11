"use client";

import Link from "next/link";
import Button from "@/components/ui/Button";
import Form from "@/components/ui/Form";
import { useState } from "react";

export default function Home() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      alert("Thank you for subscribing to our newsletter!");
      
      // Reset form
      const form = e.target as HTMLFormElement;
      form.reset();
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-dark-bg text-light-text">
      {/* Hero Section - Islamic minimalism: Focus on meaningful content */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-dark-bg to-gray-900">
        <div className="container mx-auto px-4 text-center content-focused">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-primary-green mindful-heading">
            Reclaim Your Time for Deen & Growth
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-gray-300 mindful-text">
            Break digital addiction and master self-discipline with our proven 7-day challenge
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/challenge">
              <Button size="lg" variant="primary">
                Start 7-Day Challenge
              </Button>
            </Link>
            <Link href="/blog">
              <Button size="lg" variant="outline">
                Read Our Blog
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section - Islamic minimalism: Clear value propositions */}
      <section className="py-16 bg-dark-bg">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-primary-green mindful-heading">How We Help You Succeed</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 transition-all duration-300 hover:border-primary-green">
              <div className="text-primary-green text-3xl mb-4">1</div>
              <h3 className="text-xl font-bold mb-3 mindful-heading">Digital Detox Challenge</h3>
              <p className="text-gray-400 mindful-text">
                Our 7-day structured challenge helps you break harmful digital habits step by step
              </p>
            </div>
            <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 transition-all duration-300 hover:border-primary-green">
              <div className="text-primary-green text-3xl mb-4">2</div>
              <h3 className="text-xl font-bold mb-3 mindful-heading">Islamic Guidance</h3>
              <p className="text-gray-400 mindful-text">
                Learn sunnah habits and Islamic principles that promote self-discipline
              </p>
            </div>
            <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 transition-all duration-300 hover:border-primary-green">
              <div className="text-primary-green text-3xl mb-4">3</div>
              <h3 className="text-xl font-bold mb-3 mindful-heading">Supportive Community</h3>
              <p className="text-gray-400 mindful-text">
                Connect with like-minded youth on the same journey in our Discord community
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Signup Section - Islamic minimalism: Purposeful engagement */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="bg-dark-bg p-8 rounded-xl border border-gray-800">
            <h2 className="text-3xl font-bold text-center mb-2 text-primary-green mindful-heading">Join Our Community</h2>
            <p className="text-gray-400 text-center mb-8 mindful-text">
              Get weekly tips on digital discipline and Islamic productivity
            </p>
            <Form onSubmit={handleSubmit}>
              <Form.Field label="Email Address" id="email">
                <Form.Input
                  type="email"
                  id="email"
                  placeholder="your.email@example.com"
                  required
                />
              </Form.Field>
              <Form.Field label="Name" id="name">
                <Form.Input
                  type="text"
                  id="name"
                  placeholder="Your full name"
                  required
                />
              </Form.Field>
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Subscribe to Newsletter"}
              </Button>
            </Form>
          </div>
        </div>
      </section>

      {/* CTA Section - Islamic minimalism: Clear, purposeful call to action */}
      <section className="py-16 bg-dark-bg">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4 text-primary-green mindful-heading">Ready to Transform Your Digital Habits?</h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto mindful-text">
            Join thousands of Muslim youth who have reclaimed their time for what truly matters
          </p>
          <Link href="/challenge">
            <Button size="lg" variant="primary">
              Begin Your Journey Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}