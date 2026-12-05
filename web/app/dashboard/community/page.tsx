"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { readTonDemoProfile, type TonDemoProfile } from "@/lib/ton-connect-demo";
import DashboardShell from "@/components/dashboard/DashboardShell";

type Person = {
  id: string;
  name: string;
  initials: string;
  role: "Student" | "Mentor" | "Learning facilitator";
  headline: string;
  location: string;
  bio: string;
  skills: string[];
  interests: string[];
  offering?: string;
  verified?: boolean;
  discoverable: boolean;
};

const people: Person[] = [
  {
    id: "tariro-m",
    name: "Tariro M.",
    initials: "TM",
    role: "Student",
    headline: "Software Engineering student · Interested in AI and web development",
    location: "Harare, Zimbabwe",
    bio: "I enjoy building practical digital solutions and learning how artificial intelligence can solve everyday problems. I am interested in collaborating with other young developers.",
    skills: ["React", "JavaScript", "Python", "UI development"],
    interests: ["Artificial Intelligence", "Web Development", "Community projects"],
    discoverable: true,
  },
  {
    id: "alex-m",
    name: "Alex M.",
    initials: "AM",
    role: "Student",
    headline: "Computer Science student · Aspiring data scientist",
    location: "Bulawayo, Zimbabwe",
    bio: "Exploring data analysis, Python and machine learning. I like learning with others and working on projects that have a practical impact.",
    skills: ["Python", "Data analysis", "SQL"],
    interests: ["Data Science", "Machine Learning", "Technology"],
    discoverable: true,
  },
  {
    id: "chipo-n",
    name: "Chipo N.",
    initials: "CN",
    role: "Mentor",
    headline: "Data Science professional · Supporting beginners",
    location: "Online · Zimbabwe",
    bio: "I support young people who are beginning their data journey through practical guidance, project feedback and career conversations.",
    skills: ["Python", "Data Science", "Career guidance"],
    interests: ["Mentorship", "Data Science", "Youth development"],
    offering: "Introductory data science mentorship and portfolio guidance",
    verified: true,
    discoverable: true,
  },
  {
    id: "tendai-k",
    name: "Tendai K.",
    initials: "TK",
    role: "Learning facilitator",
    headline: "Volunteer facilitator · Digital skills and coding",
    location: "Mutare, Zimbabwe",
    bio: "I enjoy helping beginners build confidence with digital tools and introductory programming through friendly, practical sessions.",
    skills: ["HTML", "CSS", "Digital literacy", "Teaching"],
    interests: ["Coding education", "Volunteering", "Digital skills"],
    offering: "Volunteer-led introductory web development sessions",
    discoverable: true,
  },
  {
    id: "musa-d",
    name: "Musa D.",
    initials: "MD",
    role: "Student",
    headline: "Business student · Interested in entrepreneurship and technology",
    location: "Nairobi, Kenya",
    bio: "Interested in the intersection of business and technology, early-stage ventures and building products around real customer needs.",
    skills: ["Business development", "Research", "Communication"],
    interests: ["Entrepreneurship", "Product development", "Technology"],
    discoverable: true,
  },
];

const communities = [
  {
    name: "Technology & Innovation",
    category: "Technology",
    description: "Connect with young people exploring software development, AI, data science and emerging technologies.",
    tags: ["Software development", "AI", "Data science"],
    icon: "⌘",
    color: "blue",
  },
  {
    name: "Entrepreneurship & Business",
    category: "Entrepreneurship",
    description: "Share business ideas, learn from other founders and explore ways to turn ideas into sustainable ventures.",
    tags: ["Startups", "Business", "Innovation"],
    icon: "▣",
    color: "orange",
  },
  {
    name: "Career & Professional Growth",
    category: "Career",
    description: "Discuss career development, job applications, workplace experiences and professional growth.",
    tags: ["Career advice", "CVs", "Networking"],
    icon: "♧",
    color: "green",
  },
  {
    name: "Leadership & Social Impact",
    category: "Leadership",
    description: "Connect with people interested in leadership, volunteering and creating positive change in their communities.",
    tags: ["Leadership", "Volunteering", "Social impact"],
    icon: "✧",
    color: "purple",
  },
];

const colorStyles: Record<string, string> = {
  blue: "bg-[#EAF1FD] text-[#4775C1]",
  green: "bg-[#E8F4EE] text-[#4E8A69]",
  purple: "bg-[#F1EDFC] text-[#9071C5]",
  orange: "bg-[#FBF0E2] text-[#C58A42]",
  teal: "bg-[#E8F4F5] text-[#57949A]",
};

export default function CommunityPage() {
  const [activeType, setActiveType] = useState("Everyone");
  const [search, setSearch] = useState("");
  const [selectedInterest, setSelectedInterest] = useState("All interests");
  const [connected, setConnected] = useState<string[]>([]);
  const [following, setFollowing] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState("All communities");
  const [myDemoProfile, setMyDemoProfile] = useState<TonDemoProfile | null>(null);

  useEffect(() => {
    setMyDemoProfile(readTonDemoProfile());
    const handleStorage = () => setMyDemoProfile(readTonDemoProfile());
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const visiblePeople = useMemo(() => {
    if (!myDemoProfile) return people;
    const name = myDemoProfile.fullName.trim() || "TON Member";
    const initials = name.split(/\s+/).filter(Boolean).map((part) => part[0]).join("").slice(0, 2).toUpperCase() || "TM";
    const ownPerson: Person = {
      id: "my-profile", name, initials, role: "Student",
      headline: myDemoProfile.headline || myDemoProfile.fieldOfStudy || "TON member",
      location: [myDemoProfile.city, myDemoProfile.country].filter(Boolean).join(", ") || "Location not provided",
      bio: myDemoProfile.about || "This member is building their profile.",
      skills: myDemoProfile.skills, interests: myDemoProfile.interests, discoverable: myDemoProfile.discoverable,
    };
    return [...people, ownPerson];
  }, [myDemoProfile]);

  const interestOptions = [
    "All interests",
    "Technology",
    "Artificial Intelligence",
    "Data Science",
    "Entrepreneurship",
    "Career development",
  ];

  const filteredPeople = useMemo(() => {
    return visiblePeople.filter((person) => {
      if (!person.discoverable) return false;
      const typeMatch =
        activeType === "Everyone" ||
        (activeType === "Students" && person.role === "Student") ||
        (activeType === "Mentors" && person.role === "Mentor") ||
        (activeType === "Learning facilitators" && person.role === "Learning facilitator");
      const searchable = [
        person.name,
        person.role,
        person.headline,
        person.location,
        person.bio,
        ...person.skills,
        ...person.interests,
      ].join(" ").toLowerCase();
      const searchMatch = searchable.includes(search.trim().toLowerCase());
      const interestMatch =
        selectedInterest === "All interests" ||
        searchable.toLowerCase().includes(selectedInterest.toLowerCase()) ||
        person.interests.some((interest) => interest.toLowerCase().includes(selectedInterest.toLowerCase()));
      return typeMatch && searchMatch && interestMatch;
    });
  }, [activeType, search, selectedInterest, visiblePeople]);

  const filteredCommunities = communities.filter(
    (community) => activeCategory === "All communities" || community.category === activeCategory
  );

  function toggle(id: string, values: string[], setter: (next: string[]) => void) {
    setter(values.includes(id) ? values.filter((value) => value !== id) : [...values, id]);
  }

  return (
    <DashboardShell title="Mentorship & Community">
      <main className="mx-auto max-w-[1600px] space-y-10 px-5 py-8 sm:px-8">
        <section>
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#B68B45]">Grow through connection</p>
          <h1 className="text-3xl font-bold tracking-tight text-[#153956] sm:text-4xl">Find your people. Grow together.</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#718594]">
            Discover students, mentors and learning facilitators who share your interests, can help you learn or want to build something meaningful.
          </p>
        </section>

        <section className="flex flex-col justify-between gap-6 overflow-hidden rounded-2xl bg-[#E6F0FA] p-7 sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="rounded-full border border-[#C8DAEA] bg-white/70 px-3 py-1 text-[9px] font-semibold uppercase tracking-wider text-[#23649A]">TON Connect</span>
            <h2 className="mt-5 text-2xl font-bold leading-tight text-[#153956] sm:text-3xl">Your next opportunity could begin with a conversation.</h2>
            <p className="mt-3 text-sm leading-6 text-[#657F94]">
              Explore people by their skills, interests and goals. View their public profiles before deciding whether to connect or follow.
            </p>
            <a href="#discover-people" className="mt-6 inline-flex rounded-lg bg-[#23649A] px-5 py-3.5 text-xs font-semibold text-white transition hover:bg-[#153956]">Discover people ↓</a>
          </div>
          <div className="flex h-40 w-40 shrink-0 items-center justify-center self-center rounded-full border border-[#C6DAEB] bg-white/50 text-7xl text-[#4778A8] lg:mr-12">♧</div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#E0E8EF] bg-white p-5">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#B68B45]">Your network</p>
            <h2 className="mt-2 text-base font-bold text-[#153956]">Manage your connections</h2>
            <p className="mt-2 text-xs leading-6 text-[#718594]">
              Review invitations from other members and keep track of the connection requests you have sent.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href="/dashboard/community/connections"
                className="inline-flex rounded-lg bg-[#23649A] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#153956]"
              >
                My connections →
              </Link>
              <Link
                href="/dashboard/community/requests"
                className="inline-flex rounded-lg border border-[#DCE5EB] px-4 py-2.5 text-xs font-semibold text-[#526B78] transition hover:bg-[#F5F8FB]"
              >
                Connection requests
              </Link>
              <Link
                href="/dashboard/community/messages"
                className="inline-flex rounded-lg border border-[#DCE5EB] px-4 py-2.5 text-xs font-semibold text-[#526B78] transition hover:bg-[#F5F8FB]"
              >
                Messages
              </Link>
            </div>
          </div>
          <div className="rounded-xl border border-[#E0E8EF] bg-[#F8FBFD] p-5">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#6BA7A0]">How connections work</p>
            <h2 className="mt-2 text-base font-bold text-[#153956]">Connect first, message later</h2>
            <p className="mt-2 text-xs leading-6 text-[#718594]">
              A connection is established only after the recipient accepts the request. Messaging will be available to accepted connections.
            </p>
          </div>
        </section>

        <section id="discover-people" className="scroll-mt-24">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-[#153956]">Discover people</h2>
              <p className="mt-1 text-sm text-[#718594]">Explore sample members and your own profile when you make it discoverable.</p>
            </div>
            <span className="rounded-full bg-[#FFF7E9] px-3 py-1.5 text-[10px] font-medium text-[#A87831]">Frontend demo profiles</span>
          </div>

          <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_240px]">
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8293A0]">⌕</span>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search people, skills or interests..."
                className="h-12 w-full rounded-xl border border-[#DCE5EB] bg-white pl-11 pr-4 text-sm text-[#153956] outline-none focus:border-[#6BA7A0]"
              />
            </div>
            <select
              value={selectedInterest}
              onChange={(event) => setSelectedInterest(event.target.value)}
              className="h-12 rounded-xl border border-[#DCE5EB] bg-white px-3 text-sm text-[#526B78] outline-none focus:border-[#6BA7A0]"
            >
              {interestOptions.map((interest) => <option key={interest}>{interest}</option>)}
            </select>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {["Everyone", "Students", "Mentors", "Learning facilitators"].map((type) => (
              <button key={type} type="button" onClick={() => setActiveType(type)}
                className={`rounded-full border px-4 py-2.5 text-[11px] transition ${activeType === type ? "border-[#153956] bg-[#153956] font-semibold text-white" : "border-[#DCE5EB] bg-white text-[#718594] hover:border-[#A9C3D5]"}`}>
                {type}
              </button>
            ))}
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredPeople.map((person, index) => (
              <article key={person.id} className="flex flex-col rounded-xl border border-[#E0E8EF] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#B8CCDE] hover:shadow-md">
                <div className="flex items-start justify-between gap-3">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-full text-sm font-bold ${index % 2 === 0 ? colorStyles.blue : colorStyles.orange}`}>{person.initials}</div>
                  <div className="flex flex-wrap justify-end gap-1.5">
                    <span className="rounded-full bg-[#EDF3F8] px-2.5 py-1 text-[9px] font-semibold text-[#526B78]">{person.role}</span>
                    {person.verified && <span className="rounded-full bg-[#E8F4EE] px-2.5 py-1 text-[9px] font-semibold text-[#4E8A69]">Verified</span>}
                  </div>
                </div>
                <h3 className="mt-4 text-base font-bold text-[#153956]">{person.name}</h3>
                <p className="mt-1 text-xs leading-5 text-[#23649A]">{person.headline}</p>
                <p className="mt-2 text-[10px] text-[#8293A0]">⌖ {person.location}</p>
                <p className="mt-3 line-clamp-3 text-xs leading-6 text-[#718594]">{person.bio}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {person.skills.slice(0, 3).map((skill) => <span key={skill} className="rounded-full bg-[#F0F4F7] px-2.5 py-1 text-[9px] text-[#607786]">{skill}</span>)}
                </div>
                {person.offering && <div className="mt-4 rounded-lg bg-[#FCF8F0] p-3 text-[10px] leading-5 text-[#8B795F]"><strong className="text-[#805D32]">Offers:</strong> {person.offering}</div>}
                <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-[#E8EEF2] pt-4 mt-5">
                  <Link href={`/dashboard/community/people/${person.id}`} className="flex-1 rounded-lg bg-[#23649A] px-3 py-2.5 text-center text-[11px] font-semibold text-white transition hover:bg-[#153956]">View profile</Link>
                  <button type="button" onClick={() => toggle(person.id, connected, setConnected)} className={`rounded-lg border px-3 py-2.5 text-[11px] font-semibold transition ${connected.includes(person.id) ? "border-[#B8D8C5] bg-[#E8F4EE] text-[#4E8A69]" : "border-[#DCE5EB] text-[#526B78] hover:border-[#A9C3D5]"}`}>
                    {connected.includes(person.id) ? "Request sent" : "Connect"}
                  </button>
                  <button type="button" aria-label={following.includes(person.id) ? `Unfollow ${person.name}` : `Follow ${person.name}`} onClick={() => toggle(person.id, following, setFollowing)} className={`rounded-lg border px-3 py-2.5 text-[11px] font-semibold transition ${following.includes(person.id) ? "border-[#D8CDED] bg-[#F1EDFC] text-[#8065B3]" : "border-[#DCE5EB] text-[#8293A0] hover:text-[#526B78]"}`}>
                    {following.includes(person.id) ? "Following" : "Follow"}
                  </button>
                </div>
              </article>
            ))}
          </div>
          {filteredPeople.length === 0 && <div className="mt-5 rounded-xl border border-dashed border-[#B8CCDE] bg-white p-10 text-center"><h3 className="font-semibold text-[#153956]">No people found</h3><p className="mt-2 text-sm text-[#718594]">Try another name, skill or interest.</p></div>}
          <p className="mt-3 text-[10px] text-[#8293A0]">Sample profiles are used in this frontend phase. Your own profile appears here only when you enable discoverability and save your changes. Connect and Follow remain demo interactions.</p>
        </section>

        <section>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div><h2 className="text-xl font-bold text-[#153956]">Mentors & facilitators</h2><p className="mt-1 text-sm text-[#718594]">Explore people sharing their experience and teaching skills.</p></div>
            <span className="text-xs text-[#8293A0]">Also included in Discover People</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {visiblePeople.filter((person) => person.role !== "Student" && person.discoverable).map((person) => (
              <article key={person.id} className="flex items-center gap-4 rounded-xl border border-[#E0E8EF] bg-white p-5">
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-bold ${colorStyles.teal}`}>{person.initials}</div>
                <div className="min-w-0 flex-1"><h3 className="text-sm font-bold text-[#153956]">{person.name}</h3><p className="mt-1 text-xs text-[#718594]">{person.role} · {person.location}</p><p className="mt-2 text-xs leading-5 text-[#526B78]">{person.offering}</p></div>
                <Link href={`/dashboard/community/people/${person.id}`} className="shrink-0 text-xs font-semibold text-[#23649A] hover:underline">View →</Link>
              </article>
            ))}
          </div>
        </section>

        <section id="communities">
          <div className="mb-5"><h2 className="text-xl font-bold text-[#153956]">Find your community</h2><p className="mt-1 text-sm text-[#718594]">Connect around the interests and goals that matter to you.</p></div>
          <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
            {["All communities", "Technology", "Entrepreneurship", "Career", "Leadership"].map((category) => (
              <button key={category} type="button" onClick={() => setActiveCategory(category)} className={`shrink-0 rounded-full border px-4 py-2 text-[11px] ${activeCategory === category ? "border-[#153956] bg-[#153956] font-semibold text-white" : "border-[#DCE5EB] bg-white text-[#718594]"}`}>{category}</button>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {filteredCommunities.map((community) => (
              <article key={community.name} className="rounded-xl border border-[#E0E8EF] bg-white p-5">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl ${colorStyles[community.color]}`}>{community.icon}</div>
                <p className="mt-4 text-[9px] font-semibold uppercase tracking-wider text-[#B68B45]">{community.category}</p>
                <h3 className="mt-2 text-base font-bold text-[#153956]">{community.name}</h3>
                <p className="mt-2 text-xs leading-6 text-[#718594]">{community.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">{community.tags.map((tag) => <span key={tag} className="rounded-full bg-[#F0F4F7] px-2.5 py-1 text-[9px] text-[#607786]">{tag}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-[#E5D8BF] bg-[#FCF8F0] p-7 sm:p-9">
          <p className="text-[9px] font-bold uppercase tracking-widest text-[#B68B45]">Better, together</p>
          <h2 className="mt-3 max-w-2xl text-xl font-bold text-[#704F28]">Your skills and ideas deserve to be seen.</h2>
          <p className="mt-3 max-w-2xl text-xs leading-6 text-[#8B795F]">Build a public profile, showcase your projects and choose whether you want to be discovered by other TON members.</p>
          <Link href="/dashboard/profile" className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#A46D24] hover:underline">Manage my profile →</Link>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E0E8EF] py-6 text-[10px] text-[#8293A0]">
          <p>© 2026 Tose Opportunities Network. Together, we move forward.</p>
          <div className="flex gap-4"><Link href="/" className="hover:text-[#23649A]">About TON</Link><Link href="/" className="hover:text-[#23649A]">Privacy</Link><Link href="/" className="hover:text-[#23649A]">Accessibility</Link></div>
        </footer>
      </main>
    </DashboardShell>
  );
}
