"use client";

import { useState } from "react";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/Card";
import Button from "@/components/ui/Button";

// Challenge data
const challengeData = {
  title: "7-Day Digital Detox Challenge",
  description: "A structured program to help you break digital addiction and develop healthy habits aligned with Islamic values",
  days: [
    {
      day: 1,
      title: "Awareness & Intention",
      task: "Track your screen time for 24 hours and make a sincere intention to change",
      description: "Today, we begin our journey by becoming aware of our digital habits. Install a screen time tracking app and observe how you use your devices throughout the day. This is not about judgment, but awareness. At the end of the day, make a sincere intention (niyyah) to change your habits for the sake of Allah.",
      quranVerse: "And say, 'My Lord, increase me in knowledge.' (Quran 20:114)",
      hadith: "Actions are but by intentions, and every person will have only what they intended. (Sahih Bukhari 1)",
      reflection: "What did you learn about your digital habits today? How can you use technology more mindfully tomorrow?"
    },
    {
      day: 2,
      title: "Morning Routine Reset",
      task: "Create a sunnah-based morning routine without your phone for the first hour",
      description: "Start your day with Allah. Wake up for Fajr if you don't already, and spend the first hour of your day in activities that bring you closer to Allah: recite Quran, make dhikr, perform sunnah prayers, or read beneficial knowledge. Keep your phone in another room or turn it off completely during this time.",
      quranVerse: "O you who have believed, let not your wealth and children divert you from remembrance of Allah. (Quran 63:9)",
      hadith: "The most beloved prayer to Allah is the prayer of David (peace be upon him); he would sleep half the night, or one-third of it, or one-sixth of it, and he would pray for one-third of it. (Sahih Bukhari 1140)",
      reflection: "How did starting your day differently affect your mood and productivity? What part of the morning routine felt most beneficial?"
    },
    {
      day: 3,
      title: "Digital Sunset",
      task: "Put away all devices 1 hour before Maghrib and engage in productive activities",
      description: "Create a 'digital sunset' by putting away all devices one hour before Maghrib. Use this time for activities that prepare your heart for salah: read Quran, make dhikr, or spend time with family. This practice helps transition from the distractions of the day to the spiritual focus of salah.",
      quranVerse: "So when you have finished [your duties], then stand up [in prayer]. (Quran 94:7)",
      hadith: "The example of the one who remembers his Lord and the one who does not remember his Lord is like that of the living and the dead. (Sahih Bukhari 7073)",
      reflection: "How did disconnecting from devices before Maghrib affect your salah? What activities helped you feel more present during this time?"
    },
    {
      day: 4,
      title: "Social Media Fast",
      task: "Abstain from all social media platforms for 24 hours",
      description: "Take a complete break from social media for 24 hours. Notice how this affects your mood, productivity, and sense of self-worth. Replace scrolling with beneficial activities: read a book, call a family member, or engage in a hobby. Remember that your worth is not determined by likes or comments.",
      quranVerse: "And do not obey the command of the transgressor. (Quran 76:25)",
      hadith: "Beware of sitting on the roads. They said, 'O Allah's Messenger! We cannot help but sit on the roads to fulfill our needs.' He said, 'If you have to do that, then pay the road its right.' They asked, 'What is the right of the road, O Allah's Messenger?' He said, 'Lowering the gaze, refraining from harm, greeting those you know and those you do not know, and enjoining what is right and forbidding what is wrong.' (Sahih Bukhari 2835)",
      reflection: "How did a day without social media affect your mental state? What did you do instead that felt meaningful?"
    },
    {
      day: 5,
      title: "Quality Over Quantity",
      task: "Limit entertainment media to 1 hour and spend that time mindfully",
      description: "Rather than mindless consumption, be intentional about your entertainment. Choose one show or activity that uplifts you, and watch or engage with full attention. Before you begin, make the intention that this entertainment is a form of relaxation to better serve Allah in your other activities.",
      quranVerse: "Eat and drink, but be not excessive. Indeed, He does not like those who commit excess. (Quran 7:31)",
      hadith: "O young man! I shall teach you some words: Be moderate in your affairs, and be tranquil, and be solemn, and forsake what does not concern you. (Sunan Ibn Majah 3975)",
      reflection: "How did mindful consumption of entertainment differ from your usual habits? Did you feel more satisfied with less?"
    },
    {
      day: 6,
      title: "Digital Declutter",
      task: "Unsubscribe from 10 notifications or delete 5 apps that don't serve your goals",
      description: "Take control of your digital environment by removing distractions. Review your notifications and unsubscribe from those that aren't essential. Delete apps that waste your time or negatively affect your mood. Replace them with apps that support your goals: Quran, dhikr, or learning apps.",
      quranVerse: "Indeed, Allah orders justice and good conduct and giving to relatives. And He forbids immorality and bad conduct and oppression. He advises you, perhaps you will be reminded. (Quran 16:90)",
      hadith: "The strong person is not the one who overcomes others in wrestling; rather, the strong person is the one who controls himself when angry. (Sahih Bukhari 6112)",
      reflection: "How did decluttering your digital space affect your sense of control? What new habits can you maintain going forward?"
    },
    {
      day: 7,
      title: "Sustainable Habits",
      task: "Create 3 personal rules for healthy digital habits and commit to them",
      description: "Based on this week's experience, create three personal rules for your digital habits moving forward. These might include: no phones during meals, a digital sunset before Maghrib, or specific times for checking messages. Write them down and share them with an accountability partner.",
      quranVerse: "And establish prayer and give zakah. And whatever good you put forward for yourselves - you will find it with Allah. Indeed, Allah of what you do is Seeing. (Quran 2:110)",
      hadith: "The best among you are those who have the best manners and character. (Sahih Bukhari 6030)",
      reflection: "What three rules will you implement to maintain healthy digital habits? How will you hold yourself accountable?"
    }
  ]
};

export default function ChallengePage() {
  const [completedDays, setCompletedDays] = useState<boolean[]>(Array(7).fill(false));
  
  const toggleDayCompletion = (index: number) => {
    const newCompletedDays = [...completedDays];
    newCompletedDays[index] = !newCompletedDays[index];
    setCompletedDays(newCompletedDays);
  };

  return (
    <div className="min-h-screen bg-dark-bg text-light-text py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 content-focused">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-primary-green mindful-heading">{challengeData.title}</h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mindful-text">
            {challengeData.description}
          </p>
        </div>

        {/* Progress Section - Islamic minimalism: Clear progress tracking */}
        <div className="mb-12 bg-gray-900 rounded-xl border border-gray-800 p-6 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold mb-4 text-primary-green mindful-heading">Your Progress</h2>
          <div className="flex justify-between items-center mb-3">
            <span className="text-gray-300">Challenge Progress</span>
            <span className="font-medium">{completedDays.filter(Boolean).length}/7 days completed</span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-3">
            <div 
              className="bg-primary-green h-3 rounded-full transition-all duration-500 ease-out" 
              style={{ width: `${(completedDays.filter(Boolean).length / 7) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Challenge Days - Islamic minimalism: Focus on one day at a time */}
        <div className="space-y-8 max-w-4xl mx-auto">
          {challengeData.days.map((day, index) => (
            <Card key={day.day} className="overflow-visible transition-all duration-300 hover:border-primary-green">
              <CardHeader className="flex items-start">
                <div className="flex items-center w-full">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={completedDays[index]}
                      onChange={() => toggleDayCompletion(index)}
                      className="w-6 h-6 accent-primary-green cursor-pointer focus-mindful"
                    />
                  </div>
                  <div className="ml-4 flex-grow">
                    <span className="text-sm text-primary-green font-medium">Day {day.day}</span>
                    <h2 className="text-xl font-bold mindful-heading">{day.title}</h2>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="mb-6">
                  <h3 className="text-lg font-bold mb-2 mindful-heading">Today's Task:</h3>
                  <p className="text-gray-300 mindful-text">{day.task}</p>
                </div>
                
                <div className="mb-6">
                  <h3 className="text-lg font-bold mb-2 mindful-heading">Guidance:</h3>
                  <p className="text-gray-400 mindful-text">{day.description}</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="bg-gray-800 p-4 rounded-lg">
                    <h4 className="text-primary-green font-bold mb-2 mindful-heading">Quran Verse</h4>
                    <p className="text-gray-300 italic mindful-text">{day.quranVerse}</p>
                  </div>
                  
                  <div className="bg-gray-800 p-4 rounded-lg">
                    <h4 className="text-primary-green font-bold mb-2 mindful-heading">Hadith</h4>
                    <p className="text-gray-300 italic mindful-text">{day.hadith}</p>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-lg font-bold mb-2 mindful-heading">Reflection Question:</h4>
                  <p className="text-gray-400 mindful-text">{day.reflection}</p>
                </div>
              </CardContent>
              
              <CardFooter className="flex justify-end">
                <Button 
                  variant={completedDays[index] ? "outline" : "primary"}
                  onClick={() => toggleDayCompletion(index)}
                  className="transition-mindful"
                >
                  {completedDays[index] ? "Mark as Incomplete" : "Mark as Complete"}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        
        {/* Community CTA - Islamic minimalism: Purposeful connection */}
        <div className="mt-12 text-center">
          <Button size="lg" variant="primary" className="transition-mindful">
            Join Our Community for Support
          </Button>
        </div>
      </div>
    </div>
  );
}