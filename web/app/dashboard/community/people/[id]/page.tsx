"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { readTonDemoProfile, type TonDemoProfile } from "@/lib/ton-connect-demo";
import DashboardShell from "@/components/dashboard/DashboardShell";

type Profile = {
  name: string;
  initials: string;
  role: string;
  location: string;
  headline: string;
  about: string;
  education: string;
  skills: string[];
  interests: string[];
  projects: { title: string; description: string; contribution: string; technologies: string; link?: string }[];
  offering?: string;
};

const profiles: Record<string, Profile> = {
  "tariro-m": {
    name: "Tariro M.", initials: "TM", role: "Student", location: "Harare, Zimbabwe",
    headline: "Software Engineering student · Interested in AI and web development",
    about: "I enjoy building practical digital solutions and learning how artificial intelligence can solve everyday problems. I am interested in collaborating with other young developers.",
    education: "Software Engineering · Undergraduate",
    skills: ["React", "JavaScript", "Python", "UI development"],
    interests: ["Artificial Intelligence", "Web Development", "Community projects"],
    projects: [{ title: "Community Water Access Platform", description: "A web application designed to help communities locate water points and access relevant information.", contribution: "Worked on the frontend, map interface and API integration.", technologies: "React · Express.js · Leaflet", link: "https://github.com/" }],
  },
  "alex-m": {
    name: "Alex M.", initials: "AM", role: "Student", location: "Bulawayo, Zimbabwe",
    headline: "Computer Science student · Aspiring data scientist",
    about: "Exploring data analysis, Python and machine learning. I like learning with others and working on projects that have a practical impact.",
    education: "Computer Science · Undergraduate",
    skills: ["Python", "Data analysis", "SQL"],
    interests: ["Data Science", "Machine Learning", "Technology"],
    projects: [{ title: "Exploratory Data Analysis", description: "A learning project exploring data cleaning, visualisation and basic statistical analysis.", contribution: "Prepared the dataset and documented findings.", technologies: "Python · Pandas", link: "https://github.com/" }],
  },
  "chipo-n": {
    name: "Chipo N.", initials: "CN", role: "Verified Mentor", location: "Online · Zimbabwe",
    headline: "Data Science professional · Supporting beginners",
    about: "I support young people who are beginning their data journey through practical guidance, project feedback and career conversations.",
    education: "Professional experience in Data Science",
    skills: ["Python", "Data Science", "Career guidance"],
    interests: ["Mentorship", "Data Science", "Youth development"],
    projects: [{ title: "Introductory Data Science Mentorship", description: "Guided support for learners beginning data analysis and Python.", contribution: "Mentor and learning guide.", technologies: "Python · Data analysis", link: "https://example.com/" }],
    offering: "Introductory data science mentorship and portfolio guidance",
  },
  "tendai-k": {
    name: "Tendai K.", initials: "TK", role: "Learning facilitator", location: "Mutare, Zimbabwe",
    headline: "Volunteer facilitator · Digital skills and coding",
    about: "I enjoy helping beginners build confidence with digital tools and introductory programming through friendly, practical sessions.",
    education: "Digital skills facilitator",
    skills: ["HTML", "CSS", "Digital literacy", "Teaching"],
    interests: ["Coding education", "Volunteering", "Digital skills"],
    projects: [{ title: "Introductory Web Development Sessions", description: "Volunteer-led learning sessions for beginners.", contribution: "Facilitates practical coding activities.", technologies: "HTML · CSS", link: "https://example.com/" }],
    offering: "Volunteer-led introductory web development sessions",
  },
  "musa-d": {
    name: "Musa D.", initials: "MD", role: "Student", location: "Nairobi, Kenya",
    headline: "Business student · Interested in entrepreneurship and technology",
    about: "Interested in the intersection of business and technology, early-stage ventures and building products around real customer needs.",
    education: "Business Studies · Undergraduate",
    skills: ["Business development", "Research", "Communication"],
    interests: ["Entrepreneurship", "Product development", "Technology"],
    projects: [{ title: "Campus Business Idea", description: "An early-stage concept exploring a student-focused service.", contribution: "Research and initial concept development.", technologies: "Customer research · Business planning" }],
  },
  "nyasha-p": {
    name: "Nyasha P.", initials: "NP", role: "Student", location: "Harare, Zimbabwe",
    headline: "Information Systems student · Interested in product design",
    about: "I enjoy understanding how people use digital products and turning their feedback into simple, useful experiences. I am learning more about interface design and user research.",
    education: "Information Systems · Undergraduate",
    skills: ["UI/UX design", "Figma", "User research", "Wireframing"],
    interests: ["Product design", "Accessibility", "Technology"],
    projects: [{ title: "Student Services App Concept", description: "A concept for making common campus services easier to find and use.", contribution: "Created early wireframes and gathered informal user feedback.", technologies: "Figma · User research · Wireframing" }],
  },
  "kuda-m": {
    name: "Kuda M.", initials: "KM", role: "Student", location: "Gweru, Zimbabwe",
    headline: "Computer Science student · Building mobile applications",
    about: "I am learning mobile development and enjoy turning small ideas into working applications. I am keen to collaborate with other developers and improve my programming skills.",
    education: "Computer Science · Undergraduate",
    skills: ["Java", "Android development", "Kotlin", "Problem solving"],
    interests: ["Mobile applications", "Software development", "Technology"],
    projects: [{ title: "Mobile Task Tracker", description: "A small learning project for organising personal tasks and reminders.", contribution: "Designed the basic screens and implemented core task interactions.", technologies: "Java · Android fundamentals" }],
  },
  "rudo-t": {
    name: "Rudo T.", initials: "RT", role: "Mentor", location: "Online · Zimbabwe",
    headline: "Software developer · Supporting early-career developers",
    about: "I enjoy helping early-career developers strengthen their foundations, build confidence and approach practical software projects step by step.",
    education: "Software development · Professional experience",
    skills: ["JavaScript", "React", "Code review", "Career guidance"],
    interests: ["Mentorship", "Web development", "Developer communities"],
    projects: [{ title: "Developer Learning Sessions", description: "Peer learning sessions focused on practical web development concepts.", contribution: "Provides guidance, code feedback and learning support.", technologies: "JavaScript · React · Git" }],
    offering: "Career conversations, beginner-friendly code reviews and guidance for early-career developers",
  },
  "brian-c": {
    name: "Brian C.", initials: "BC", role: "Student", location: "Masvingo, Zimbabwe",
    headline: "Data analytics learner · Interested in community projects",
    about: "I am developing my data analysis skills and enjoy finding ways to use information to understand everyday challenges and support community initiatives.",
    education: "Data analytics learner · Undergraduate studies",
    skills: ["Excel", "SQL", "Power BI", "Data visualisation"],
    interests: ["Data analytics", "Community development", "Research"],
    projects: [{ title: "Community Data Dashboard", description: "A practice dashboard exploring how local information can be organised and presented clearly.", contribution: "Cleaned sample data and created basic visual summaries.", technologies: "Excel · Power BI · SQL" }],
  },
  "farai-d": {
    name: "Farai D.", initials: "FD", role: "Student", location: "Chitungwiza, Zimbabwe",
    headline: "Computer Engineering student · Interested in robotics",
    about: "I am interested in how hardware and software work together. I enjoy experimenting with electronics and learning how to build simple automated systems.",
    education: "Computer Engineering · Undergraduate",
    skills: ["Arduino", "C++", "Electronics", "Circuit fundamentals"],
    interests: ["Robotics", "Embedded systems", "Engineering projects"],
    projects: [{ title: "Arduino Sensor Prototype", description: "A beginner electronics project exploring sensor input and simple outputs.", contribution: "Assembled the prototype and tested basic sensor readings.", technologies: "Arduino · C++ · Electronics" }],
  },
  "simba-r": {
    name: "Simba R.", initials: "SR", role: "Learning facilitator", location: "Online · Zimbabwe",
    headline: "Volunteer coding tutor · Helping beginners learn Python",
    about: "I volunteer time to help beginners approach programming in a friendly and practical way. I enjoy breaking down concepts and learning alongside others.",
    education: "Programming and peer-learning facilitator",
    skills: ["Python", "Teaching", "Programming fundamentals", "Problem solving"],
    interests: ["Coding education", "Volunteering", "Youth development"],
    projects: [{ title: "Python Beginner Study Group", description: "A volunteer learning group covering introductory Python concepts and practice exercises.", contribution: "Prepares exercises and supports group learning.", technologies: "Python · Peer learning" }],
    offering: "Volunteer Python study sessions for beginners",
  },
  "melissa-g": {
    name: "Melissa G.", initials: "MG", role: "Student", location: "Bulawayo, Zimbabwe",
    headline: "Business student · Exploring entrepreneurship and technology",
    about: "I am interested in entrepreneurship and how technology can help solve practical problems. I enjoy researching ideas, understanding customers and working with others.",
    education: "Business Studies · Undergraduate",
    skills: ["Entrepreneurship", "Research", "Communication", "Business planning"],
    interests: ["Startups", "Technology", "Social impact"],
    projects: [{ title: "Small Business Research Project", description: "A learning project exploring customer needs and opportunities for a small student-led business.", contribution: "Conducted desk research and organised initial findings.", technologies: "Market research · Business planning" }],
  },
};

export default function PublicPersonProfilePage() {
  return (
    <Suspense
      fallback={
        <DashboardShell title="Public Profile">
          <main className="mx-auto max-w-3xl p-8">
            <p className="text-sm text-[#718594]">Loading profile...</p>
          </main>
        </DashboardShell>
      }
    >
      <PublicPersonProfileContent />
    </Suspense>
  );
}

function PublicPersonProfileContent() {
  const params = useParams<{ id: string }>();
  const [myDemoProfile, setMyDemoProfile] = useState<TonDemoProfile | null>(null);
  useEffect(() => {
    setMyDemoProfile(readTonDemoProfile());
    const handleStorage = () => setMyDemoProfile(readTonDemoProfile());
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);
  const isOwnProfile = params.id === "my-profile";
  const ownProfile: Profile | undefined = myDemoProfile ? {
    name: myDemoProfile.fullName || "TON Member",
    initials: (myDemoProfile.fullName || "TON Member").split(/\s+/).filter(Boolean).map((part) => part[0]).join("").slice(0, 2).toUpperCase(),
    role: "Student",
    location: [myDemoProfile.city, myDemoProfile.country].filter(Boolean).join(", ") || "Location not provided",
    headline: myDemoProfile.headline || myDemoProfile.fieldOfStudy || "TON member",
    about: myDemoProfile.about,
    education: [myDemoProfile.educationLevel, myDemoProfile.fieldOfStudy, myDemoProfile.institution].filter(Boolean).join(" · "),
    skills: myDemoProfile.skills,
    interests: myDemoProfile.interests,
    projects: myDemoProfile.projects.map((project) => ({ title: project.title, description: project.description, contribution: project.contribution || "Project contributor", technologies: project.technologies || "", link: project.link })),
  } : undefined;
  const profile = isOwnProfile ? ownProfile : profiles[params.id];
  const visibility = isOwnProfile ? myDemoProfile?.visibility : undefined;
  const [requestSent, setRequestSent] = useState(false);
  const [following, setFollowing] = useState(false);
  const [interested, setInterested] = useState(false);

  if (isOwnProfile && myDemoProfile && !myDemoProfile.discoverable) {
    return <DashboardShell title="Public Profile"><main className="mx-auto max-w-3xl space-y-4 p-8"><h1 className="text-xl font-bold text-[#153956]">Your profile is currently invisible</h1><p className="text-sm leading-6 text-[#718594]">Enable “Make my profile discoverable” in My Profile and save your changes to preview it here.</p><Link className="inline-block text-sm font-semibold text-[#23649A]" href="/dashboard/profile">Manage profile settings →</Link></main></DashboardShell>;
  }

  if (!profile) {
    return <DashboardShell title="TON Connect"><main className="mx-auto max-w-3xl p-8"><h1 className="text-xl font-bold text-[#153956]">Profile not found</h1><Link className="mt-4 inline-block text-sm text-[#23649A]" href="/dashboard/community">← Back to Discover People</Link></main></DashboardShell>;
  }

  const show = (section: keyof NonNullable<TonDemoProfile["visibility"]>) => visibility ? visibility[section] : true;
  const isMentor = profile.role !== "Student";

  return (
    <DashboardShell title="Public Profile">
      <main className="mx-auto max-w-[1100px] space-y-6 px-5 py-8 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3"><Link href="/dashboard/community" className="text-xs font-semibold text-[#23649A] hover:underline">← Back to Discover People</Link>{isOwnProfile && <Link href="/dashboard/profile" className="text-xs font-semibold text-[#23649A] hover:underline">Edit my profile →</Link>}</div>
        <section className="rounded-2xl border border-[#E0E8EF] bg-white p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#EAF1FD] text-xl font-bold text-[#4775C1]">{profile.initials}</div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2"><h1 className="text-2xl font-bold text-[#153956]">{profile.name}</h1><span className="rounded-full bg-[#EDF3F8] px-3 py-1 text-[10px] font-semibold text-[#526B78]">{profile.role}</span>{profile.role === "Verified Mentor" && <span className="rounded-full bg-[#E8F4EE] px-3 py-1 text-[10px] font-semibold text-[#4E8A69]">Verified by TON</span>}</div>
              <p className="mt-2 text-sm text-[#23649A]">{profile.headline}</p>
              <p className="mt-2 text-xs text-[#8293A0]">⌖ {profile.location}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <button type="button" onClick={() => setRequestSent(!requestSent)} className="rounded-lg bg-[#23649A] px-5 py-3 text-xs font-semibold text-white hover:bg-[#153956]">{requestSent ? "Connection request sent" : "Connect"}</button>
                <button type="button" onClick={() => setFollowing(!following)} className="rounded-lg border border-[#DCE5EB] px-5 py-3 text-xs font-semibold text-[#526B78] hover:bg-[#F5F8FB]">{following ? "Following" : "Follow"}</button>
                {isMentor && <button type="button" onClick={() => setInterested(!interested)} className="rounded-lg border border-[#DCC8AA] bg-[#FCF8F0] px-5 py-3 text-xs font-semibold text-[#8B682F]">{interested ? "Interest recorded" : "Express interest"}</button>}
              </div>
              <p className="mt-3 text-[10px] text-[#8293A0]">Demo interaction only. Requests and follows are not sent or stored yet.</p>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="space-y-6">
            {show("about") && <article className="rounded-xl border border-[#E0E8EF] bg-white p-6"><h2 className="text-base font-bold text-[#153956]">About</h2><p className="mt-3 text-sm leading-7 text-[#718594]">{profile.about || "No about information has been added yet."}</p></article>}
            {show("projects") && <article className="rounded-xl border border-[#E0E8EF] bg-white p-6"><h2 className="text-base font-bold text-[#153956]">Projects and work</h2><div className="mt-4 space-y-4">{profile.projects.map((project) => <div key={project.title} className="rounded-xl bg-[#F5F8FB] p-4"><h3 className="text-sm font-bold text-[#153956]">{project.title}</h3><p className="mt-2 text-xs leading-6 text-[#718594]">{project.description}</p><p className="mt-3 text-xs leading-6 text-[#526B78]"><strong>Contribution:</strong> {project.contribution}</p><p className="mt-2 text-[10px] text-[#8293A0]">Skills and tools: {project.technologies}</p>{project.link && <a href={project.link} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex text-xs font-semibold text-[#23649A] hover:underline">View external project link ↗</a>}</div>)}</div></article>}
            {profile.offering && <article className="rounded-xl border border-[#E5D8BF] bg-[#FCF8F0] p-6"><h2 className="text-base font-bold text-[#704F28]">Mentorship and learning offering</h2><p className="mt-3 text-sm leading-6 text-[#8B795F]">{profile.offering}</p><button type="button" onClick={() => setInterested(!interested)} className="mt-4 rounded-lg bg-[#A87831] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#805D32]">{interested ? "Interest recorded" : "Express interest"}</button></article>}
          </div>
          <aside className="space-y-6">
            {show("education") && <article className="rounded-xl border border-[#E0E8EF] bg-white p-5"><h2 className="text-sm font-bold text-[#153956]">Education and background</h2><p className="mt-3 text-xs leading-6 text-[#718594]">{profile.education || "Education details not provided."}</p></article>}
            {show("skills") && <article className="rounded-xl border border-[#E0E8EF] bg-white p-5"><h2 className="text-sm font-bold text-[#153956]">Skills</h2><div className="mt-3 flex flex-wrap gap-2">{profile.skills.map((skill) => <span key={skill} className="rounded-full bg-[#EDF3F8] px-3 py-1.5 text-[10px] text-[#526B78]">{skill}</span>)}</div></article>}
            {show("interests") && <article className="rounded-xl border border-[#E0E8EF] bg-white p-5"><h2 className="text-sm font-bold text-[#153956]">Interests</h2><div className="mt-3 flex flex-wrap gap-2">{profile.interests.map((interest) => <span key={interest} className="rounded-full bg-[#F1EDFC] px-3 py-1.5 text-[10px] text-[#8065B3]">{interest}</span>)}</div></article>}
            {show("socialLinks") && <article className="rounded-xl border border-[#E0E8EF] bg-white p-5"><h2 className="text-sm font-bold text-[#153956]">Social links</h2>{isOwnProfile && myDemoProfile ? <div className="mt-2 flex flex-col gap-2 text-xs text-[#23649A]">{myDemoProfile.linkedin && <a href={myDemoProfile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>}{myDemoProfile.github && <a href={myDemoProfile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>}{myDemoProfile.portfolio && <a href={myDemoProfile.portfolio} target="_blank" rel="noopener noreferrer">Portfolio ↗</a>}{!myDemoProfile.linkedin && !myDemoProfile.github && !myDemoProfile.portfolio && <p className="text-xs text-[#8293A0]">No professional links added.</p>}</div> : <p className="mt-2 text-xs leading-6 text-[#8293A0]">Optional external links can be added by the profile owner. Demo profiles do not publish personal social accounts.</p>}</article>}
          </aside>
        </section>
        {!isOwnProfile && <div className="rounded-xl border border-[#E5D8BF] bg-[#FCF8F0] p-4 text-xs leading-6 text-[#8B795F]">
          This is an illustrative TON Connect profile. The sample details are for demonstrating the profile layout and are not verified member information.
        </div>}
        <footer className="border-t border-[#E0E8EF] py-5 text-[10px] text-[#8293A0]">© 2026 Tose Opportunities Network. Together, we move forward.</footer>
      </main>
    </DashboardShell>
  );
}
