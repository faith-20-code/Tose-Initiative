
import Link from "next/link";
import { notFound } from "next/navigation";

export const instant = false;

const guides = {
  "make-your-cv-work-for-you": {
    category: "Career essentials",
    readTime: "5 min read",
    title: "Make your CV work for you",
    introduction:
      "Good preparation starts with understanding the opportunity and what you bring to it. You don't need to have everything figured out to take your next step.",
    sections: [
      {
        heading: "Start with the requirements",
        content:
          "Read the original listing carefully. Make a checklist of the essential qualifications, required documents and deadline. This helps you understand what the organisation is looking for before preparing your application.",
      },
      {
        heading: "Tell your story clearly",
        content:
          "Use simple language to explain your interests, education and experience. Include school, community and personal projects. If you have not had formal employment, you can still demonstrate valuable experience through academic work, volunteering and extracurricular activities.",
      },
      {
        heading: "Show, don't just say",
        content:
          "Choose two or three examples of your skills in action. Explain what you did, what you learned and the result. Specific examples help someone understand what you can contribute.",
      },
      {
        heading: "Review before you submit",
        content:
          "Check names, dates and contact details. Ask a trusted person to review your application, and keep a copy for yourself. Make sure the final document is easy to read and follows the application instructions.",
      },
    ],
    checklist: [
      "My contact information is correct.",
      "My education and experience are clearly presented.",
      "My skills are supported by examples.",
      "My CV is tailored to the opportunity.",
      "I have checked spelling, formatting and dates.",
    ],
    closing:
      "Your CV is an introduction to what you can offer. You don't need years of experience to make a strong start. Focus on presenting your abilities honestly and clearly.",
  },

  "interview-preparation": {
    category: "Interview preparation",
    readTime: "6 min read",
    title: "Walk into your next interview prepared",
    introduction:
      "An interview is an opportunity to explain who you are, what you can do and why you are interested. Preparation can help you communicate with greater confidence.",
    sections: [
      {
        heading: "Understand the organisation",
        content:
          "Learn about the organisation, its work and the role you are applying for. Read the opportunity description again and identify the responsibilities and skills that matter most.",
      },
      {
        heading: "Prepare examples",
        content:
          "Think about situations where you demonstrated teamwork, problem-solving, leadership or initiative. Academic projects, volunteering and personal projects can all provide useful examples.",
      },
      {
        heading: "Practise common questions",
        content:
          "Practise explaining your background, strengths, interests and reasons for applying. Avoid memorising every word. Focus on communicating your ideas naturally and clearly.",
      },
      {
        heading: "Prepare your own questions",
        content:
          "An interview is also a chance to learn more about the opportunity. Prepare thoughtful questions about responsibilities, expectations, the team or the next steps in the process.",
      },
    ],
    checklist: [
      "I have researched the organisation.",
      "I understand the opportunity and its requirements.",
      "I have prepared examples of my skills.",
      "I have practised introducing myself.",
      "I know the interview time, location or online link.",
    ],
    closing:
      "You cannot predict every interview question, but you can prepare to communicate your experiences and interests with confidence.",
  },

  "build-your-portfolio": {
    category: "Portfolio development",
    readTime: "8 min read",
    title: "Showcase your work with a portfolio",
    introduction:
      "A portfolio gives people a practical way to understand what you can do. It can be especially useful when you are building experience and want to demonstrate your abilities.",
    sections: [
      {
        heading: "Choose work that represents you",
        content:
          "Start with projects that demonstrate your skills and interests. These could include university assignments, personal projects, designs, research or volunteer work.",
      },
      {
        heading: "Explain your contribution",
        content:
          "For each project, describe the problem, your role, the tools you used and what you achieved. If it was a group project, clearly explain your own contribution.",
      },
      {
        heading: "Make your work easy to explore",
        content:
          "Organise your projects into clear sections. Include screenshots, links, demonstrations or short explanations where appropriate. Make sure any shared links work.",
      },
      {
        heading: "Keep improving your portfolio",
        content:
          "Update your portfolio as you complete new projects and develop your skills. Remove outdated work when it no longer represents the quality or direction of your current abilities.",
      },
    ],
    checklist: [
      "I have selected relevant projects.",
      "Each project explains my contribution.",
      "My project links and demonstrations work.",
      "My portfolio is organised and easy to navigate.",
      "My contact information is available.",
    ],
    closing:
      "You don't need a large collection of projects to begin. A few well-explained examples can provide a meaningful picture of your abilities.",
  },
};

type GuideSlug = keyof typeof guides;

export default async function CareerGuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!(slug in guides)) {
    notFound();
  }

  const guide = guides[slug as GuideSlug];

  return (
    <div className="min-h-screen bg-[#F5F8FB] text-[#153956]">
      <header className="border-b border-[#E1E9EF] bg-white px-5 py-5 sm:px-8">
        <div className="mx-auto max-w-[1100px]">
          <Link href="/dashboard/career" className="flex w-fit items-center gap-3">
            <span className="text-3xl font-black tracking-tighter">
              ton<span className="text-[#E9B747]">.</span>
            </span>
            <span className="border-l border-[#DCE5EB] pl-3 text-[9px] uppercase leading-4 tracking-wide text-[#607786]">
              Tose Opportunities
              <br />
              Network
            </span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[1100px] px-5 py-10 sm:px-8 sm:py-14">
        <div className="mb-8">
          <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-[#B68B45]">
            Build confidence. Build your future.
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Practical guidance for wherever you are in your journey.
          </h1>
        </div>

        <article className="rounded-xl border border-[#E0E8EF] bg-white p-6 sm:p-10">
          <Link
            href="/dashboard/career"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#23649A] hover:underline"
          >
            ← All career guides
          </Link>

          <div className="mt-8">
            <p className="text-[10px] font-medium uppercase tracking-wide text-[#B68B45]">
              {guide.category} · {guide.readTime}
            </p>

            <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#153956] sm:text-3xl">
              {guide.title}
            </h2>

            <p className="mt-6 max-w-3xl text-sm leading-8 text-[#607786]">
              {guide.introduction}
            </p>
          </div>

          <div className="mt-7 max-w-3xl space-y-7">
            {guide.sections.map((section, index) => (
              <section key={section.heading}>
                <h3 className="text-sm font-bold text-[#153956]">
                  {index + 1}. {section.heading}
                </h3>
                <p className="mt-2 text-sm leading-8 text-[#607786]">
                  {section.content}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-9 max-w-3xl rounded-xl border border-[#E3EAF0] bg-[#F7F9FB] p-5 sm:p-6">
            <h3 className="text-sm font-bold">Put it into practice</h3>
            <p className="mt-2 text-xs leading-6 text-[#718594]">
              Use this checklist to put the ideas in this guide into action.
            </p>

            <ul className="mt-5 space-y-4">
              {guide.checklist.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#607786]">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-[#B9CBD8] bg-white text-xs text-[#23649A]">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-8 max-w-3xl text-sm leading-8 text-[#607786]">
            {guide.closing}
          </p>

          <div className="mt-8">
            <Link
              href="/dashboard/career"
              className="inline-flex items-center gap-3 rounded-lg bg-[#23649A] px-5 py-3.5 text-xs font-semibold text-white transition hover:bg-[#153956]"
            >
              Back to career guides →
            </Link>
          </div>
        </article>

        <footer className="mt-8 border-t border-[#E0E8EF] py-6 text-[10px] text-[#8293A0]">
          © 2026 Tose Opportunities Network. Together, we move forward.
        </footer>
      </main>
    </div>
  );
}
