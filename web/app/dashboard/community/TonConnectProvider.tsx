"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type RequestStatus = "Pending" | "Accepted" | "Declined";

export type ConnectionPerson = {
  id: string;
  name: string;
  initials: string;
  role: string;
  headline: string;
  location: string;
  skills: string[];
  connectedSince: string;
};

export type ConnectionRequest = ConnectionPerson & {
  sentAt: string;
  status: RequestStatus;
};

export type ChatMessage = {
  id: string;
  sender: "me" | "them";
  text: string;
  time: string;
};

export type Conversation = ConnectionPerson & {
  lastMessage: string;
  time: string;
  unread: number;
  messages: ChatMessage[];
};

type TonConnectState = {
  incoming: ConnectionRequest[];
  outgoing: ConnectionRequest[];
  connections: ConnectionPerson[];
  conversations: Conversation[];
  selectedConversationId: string | null;
  acceptRequest: (id: string) => void;
  declineRequest: (id: string) => void;
  cancelRequest: (id: string) => void;
  removeConnection: (id: string) => void;
  openConversation: (id: string) => void;
  sendMessage: (text: string) => void;
  selectConversation: (id: string | null) => void;
};

const STORAGE_KEY = "ton-connect-demo-v2";

const seedIncoming: ConnectionRequest[] = [
  {
    id: "tendai-k",
    name: "Tendai K.",
    initials: "TK",
    role: "Learning facilitator",
    headline: "Volunteer facilitator · Digital skills and coding",
    location: "Mutare, Zimbabwe",
    skills: ["HTML", "CSS", "Digital literacy", "Teaching"],
    connectedSince: "",
    sentAt: "Received recently",
    status: "Pending",
  },
  {
    id: "nyasha-p",
    name: "Nyasha P.",
    initials: "NP",
    role: "Student",
    headline: "Information Systems student · Interested in product design",
    location: "Harare, Zimbabwe",
    skills: ["UI/UX", "Figma", "Research"],
    connectedSince: "",
    sentAt: "Received today",
    status: "Pending",
  },
  {
    id: "kuda-m",
    name: "Kuda M.",
    initials: "KM",
    role: "Student",
    headline: "Computer Science student · Building mobile applications",
    location: "Gweru, Zimbabwe",
    skills: ["Java", "Android", "Kotlin"],
    connectedSince: "",
    sentAt: "Received yesterday",
    status: "Pending",
  },
  {
    id: "rudo-t",
    name: "Rudo T.",
    initials: "RT",
    role: "Mentor",
    headline: "Software developer · Supporting early-career developers",
    location: "Online · Zimbabwe",
    skills: ["JavaScript", "React", "Career guidance"],
    connectedSince: "",
    sentAt: "Received 2 days ago",
    status: "Pending",
  },
  {
    id: "brian-c",
    name: "Brian C.",
    initials: "BC",
    role: "Student",
    headline: "Data analytics learner · Interested in community projects",
    location: "Masvingo, Zimbabwe",
    skills: ["Excel", "SQL", "Power BI"],
    connectedSince: "",
    sentAt: "Received 3 days ago",
    status: "Pending",
  },
];

const seedOutgoing: ConnectionRequest[] = [
  {
    id: "tariro-m",
    name: "Tariro M.",
    initials: "TM",
    role: "Student",
    headline: "Software Engineering student · Interested in AI and web development",
    location: "Harare, Zimbabwe",
    skills: ["React", "JavaScript", "Python"],
    connectedSince: "",
    sentAt: "Sent recently",
    status: "Pending",
  },
  {
    id: "farai-d",
    name: "Farai D.",
    initials: "FD",
    role: "Student",
    headline: "Computer Engineering student · Interested in robotics",
    location: "Chitungwiza, Zimbabwe",
    skills: ["Arduino", "C++", "Electronics"],
    connectedSince: "",
    sentAt: "Sent today",
    status: "Pending",
  },
  {
    id: "simba-r",
    name: "Simba R.",
    initials: "SR",
    role: "Learning facilitator",
    headline: "Volunteer coding tutor · Helping beginners learn Python",
    location: "Online · Zimbabwe",
    skills: ["Python", "Teaching", "Programming"],
    connectedSince: "",
    sentAt: "Sent yesterday",
    status: "Pending",
  },
  {
    id: "melissa-g",
    name: "Melissa G.",
    initials: "MG",
    role: "Student",
    headline: "Business student · Exploring entrepreneurship and technology",
    location: "Bulawayo, Zimbabwe",
    skills: ["Entrepreneurship", "Research", "Communication"],
    connectedSince: "",
    sentAt: "Sent 2 days ago",
    status: "Pending",
  },
];

const seedConnections: ConnectionPerson[] = [
  {
    id: "alex-m",
    name: "Alex M.",
    initials: "AM",
    role: "Student",
    headline: "Computer Science student · Aspiring data scientist",
    location: "Bulawayo, Zimbabwe",
    skills: ["Python", "Data analysis", "SQL"],
    connectedSince: "Connected recently",
  },
  {
    id: "chipo-n",
    name: "Chipo N.",
    initials: "CN",
    role: "Verified Mentor",
    headline: "Data Science professional · Supporting beginners",
    location: "Online · Zimbabwe",
    skills: ["Python", "Data Science", "Career guidance"],
    connectedSince: "Connected recently",
  },
];

const seedConversations: Conversation[] = [];

const TonConnectContext = createContext<TonConnectState | null>(null);

export function TonConnectProvider({ children }: { children: ReactNode }) {
  const [incoming, setIncoming] = useState(seedIncoming);
  const [outgoing, setOutgoing] = useState(seedOutgoing);
  const [connections, setConnections] = useState(seedConnections);
  const [conversations, setConversations] = useState(seedConversations);
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.incoming)) setIncoming(parsed.incoming);
        if (Array.isArray(parsed.outgoing)) setOutgoing(parsed.outgoing);
        if (Array.isArray(parsed.connections)) setConnections(parsed.connections);
        if (Array.isArray(parsed.conversations)) setConversations(parsed.conversations);
        if (typeof parsed.selectedConversationId === "string" || parsed.selectedConversationId === null) {
          setSelectedConversationId(parsed.selectedConversationId);
        }
      }
    } catch (error) {
      console.error("Could not restore TON Connect demo state:", error);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const state = { incoming, outgoing, connections, conversations, selectedConversationId };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [incoming, outgoing, connections, conversations, selectedConversationId, hydrated]);

  const acceptRequest = useCallback((id: string) => {
    const request = incoming.find(
      (item) => item.id === id && item.status === "Pending"
    );
    if (!request) return;

    const person: ConnectionPerson = {
      id: request.id,
      name: request.name,
      initials: request.initials,
      role: request.role,
      headline: request.headline,
      location: request.location,
      skills: request.skills,
      connectedSince: "Connected just now",
    };

    setIncoming((current) =>
      current.map((item) =>
        item.id === id ? { ...item, status: "Accepted" } : item
      )
    );
    setConnections((current) =>
      current.some((item) => item.id === id) ? current : [person, ...current]
    );
  }, [incoming]);

  const declineRequest = useCallback((id: string) => {
    setIncoming((current) =>
      current.map((item) => item.id === id ? { ...item, status: "Declined" } : item)
    );
  }, []);

  const cancelRequest = useCallback((id: string) => {
    setOutgoing((current) => current.filter((item) => item.id !== id));
  }, []);

  const removeConnection = useCallback((id: string) => {
    setConnections((current) => current.filter((item) => item.id !== id));
    setConversations((current) => current.filter((item) => item.id !== id));
    setSelectedConversationId((current) => current === id ? null : current);
  }, []);

  const openConversation = useCallback((id: string) => {
    const person = connections.find((item) => item.id === id);
    if (!person) {
      setSelectedConversationId(null);
      return;
    }

    setConversations((current) => {
      const existing = current.find((item) => item.id === id);
      if (existing) {
        return current.map((item) =>
          item.id === id ? { ...item, unread: 0 } : item
        );
      }

      const newConversation: Conversation = {
        ...person,
        lastMessage: "You are connected. Start the conversation.",
        time: "New",
        unread: 0,
        messages: [],
      };
      return [newConversation, ...current];
    });
    setSelectedConversationId(id);
  }, [connections]);

  const selectConversation = useCallback((id: string | null) => {
    setSelectedConversationId(id);
  }, []);

  const sendMessage = useCallback((text: string) => {
    const trimmed = text.trim();
    if (!trimmed || !selectedConversationId) return;
    const now = new Date();
    const time = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    const message: ChatMessage = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      sender: "me",
      text: trimmed,
      time,
    };
    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === selectedConversationId
          ? { ...conversation, messages: [...conversation.messages, message], lastMessage: trimmed, time }
          : conversation
      )
    );
  }, [selectedConversationId]);

  const value = useMemo(
    () => ({
      incoming, outgoing, connections, conversations, selectedConversationId,
      acceptRequest, declineRequest, cancelRequest, removeConnection,
      openConversation, sendMessage, selectConversation,
    }),
    [
      incoming, outgoing, connections, conversations, selectedConversationId,
      acceptRequest, declineRequest, cancelRequest, removeConnection,
      openConversation, sendMessage, selectConversation,
    ]
  );

  return <TonConnectContext.Provider value={value}>{children}</TonConnectContext.Provider>;
}

export function useTonConnect() {
  const context = useContext(TonConnectContext);
  if (!context) {
    throw new Error("useTonConnect must be used inside TonConnectProvider.");
  }
  return context;
}
