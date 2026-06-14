import caseMansion from "@/assets/case-mansion.jpg";
import caseEstate from "@/assets/case-estate.jpg";
import caseHarbor from "@/assets/case-harbor.jpg";
import caseMuseum from "@/assets/case-museum.jpg";
import personRichard from "@/assets/person-richard.jpg";
import personJames from "@/assets/person-james.jpg";
import personDetective from "@/assets/person-detective.jpg";
import evKnife from "@/assets/ev-knife.jpg";
import evNote from "@/assets/ev-note.jpg";
import evWatch from "@/assets/ev-watch.jpg";
import evCctv from "@/assets/ev-cctv.jpg";
import evBlood from "@/assets/ev-blood.jpg";
import evNewspaper from "@/assets/ev-newspaper.jpg";
import evMap from "@/assets/ev-map.jpg";

export const images = {
  caseMansion, caseEstate, caseHarbor, caseMuseum,
  personRichard, personJames, personDetective,
  evKnife, evNote, evWatch, evCctv, evBlood, evNewspaper, evMap,
};

export type CaseStatus = "Active" | "Solved" | "On Hold" | "New" | "Cold";

export interface Case {
  id: string;
  code: string;
  title: string;
  description: string;
  status: CaseStatus;
  priority: "Low" | "Medium" | "High" | "Critical";
  progress: number;
  difficulty: number; // 1-5
  image: string;
  location: string;
  victim?: string;
  startDate: string;
  crimeType: string;
}

const defaultCases: Case[] = [
  {
    id: "1", code: "CASE-2024-001", title: "The Black Inheritance",
    description: "A wealthy businessman found dead in his study.",
    status: "Active", priority: "Critical", progress: 65, difficulty: 4,
    image: caseMansion, location: "Hamilton Residence", victim: "Richard Hamilton",
    startDate: "May 10, 2024", crimeType: "Murder",
  },
  {
    id: "2", code: "CASE-2024-002", title: "The Missing Heir",
    description: "The heir to the Hamilton estate has disappeared.",
    status: "Active", priority: "High", progress: 40, difficulty: 3,
    image: caseEstate, location: "Hamilton Estate",
    startDate: "May 12, 2024", crimeType: "Kidnapping",
  },
  {
    id: "3", code: "CASE-2024-003", title: "Shadows in the Fog",
    description: "Strange events in the old harbor town.",
    status: "New", priority: "Medium", progress: 16, difficulty: 2,
    image: caseHarbor, location: "Old Harbor",
    startDate: "May 28, 2024", crimeType: "Conspiracy",
  },
  {
    id: "4", code: "CASE-2024-004", title: "The Stolen Artifact",
    description: "An antique artifact missing from the city museum.",
    status: "Active", priority: "High", progress: 30, difficulty: 3,
    image: caseMuseum, location: "City Museum",
    startDate: "June 02, 2024", crimeType: "Theft",
  },
  {
    id: "5", code: "CASE-2023-118", title: "The Silent Witness",
    description: "Cold case from last winter, now reopened.",
    status: "Cold", priority: "Medium", progress: 88, difficulty: 5,
    image: caseHarbor, location: "Downtown",
    startDate: "Dec 14, 2023", crimeType: "Murder",
  },
  {
    id: "6", code: "CASE-2023-101", title: "Whispers in the Library",
    description: "Theft of rare manuscripts. Solved last quarter.",
    status: "Solved", priority: "Low", progress: 100, difficulty: 2,
    image: caseMuseum, location: "Public Library",
    startDate: "Oct 03, 2023", crimeType: "Theft",
  },
];

const getInitialCases = (): Case[] => {
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem("detective_cases");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
  }
  return defaultCases;
};

export const cases: Case[] = getInitialCases();

export const updateStoredCases = (newCases: Case[]) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("detective_cases", JSON.stringify(newCases));
  }
  cases.length = 0;
  cases.push(...newCases);
};

export interface Suspect {
  id: string;
  caseId: string;
  name: string;
  age: number;
  occupation: string;
  relationship: string;
  status: string;
  suspicion: number;
  image: string;
  traits: string[];
  alibi: string;
  motive: string;
}

export const suspects: Suspect[] = [
  {
    id: "s1", caseId: "1", name: "James Whitaker", age: 38,
    occupation: "Business Partner", relationship: "Business Associate",
    status: "Person of Interest", suspicion: 78, image: personJames,
    traits: ["Intelligent", "Cautious", "Ambitious"],
    alibi: "Claims he was at his office from 9 PM to 11 PM on May 12.",
    motive: "Financial disagreement over recent acquisition.",
  },
  {
    id: "s2", caseId: "1", name: "Eleanor Hamilton", age: 42,
    occupation: "Spouse", relationship: "Wife of Victim",
    status: "Witness", suspicion: 34, image: personRichard,
    traits: ["Reserved", "Composed"],
    alibi: "Was at the opera with friends.",
    motive: "Insurance benefit, contested will.",
  },
  {
    id: "s3", caseId: "1", name: "Marcus Vale", age: 55,
    occupation: "Estate Caretaker", relationship: "Employee",
    status: "Suspect", suspicion: 52, image: personDetective,
    traits: ["Quiet", "Loyal"],
    alibi: "Sleeping in the gatehouse.",
    motive: "Recently fired from the household.",
  },
];

export interface Evidence {
  id: string;
  caseId: string;
  title: string;
  type: "Weapon" | "Document" | "Object" | "Video" | "Sample" | "Photo";
  image: string;
  description: string;
  collectedAt: string;
}

export const evidence: Evidence[] = [
  { id: "e1", caseId: "1", title: "Bloody Knife", type: "Weapon", image: evKnife, description: "Found near the study window. Trace blood matches victim.", collectedAt: "May 13, 2024" },
  { id: "e2", caseId: "1", title: "Handwritten Note", type: "Document", image: evNote, description: "Threatening note in jacket pocket: 'You will pay for what you did.'", collectedAt: "May 13, 2024" },
  { id: "e3", caseId: "1", title: "Broken Watch", type: "Object", image: evWatch, description: "Victim's watch stopped at 10:45 PM.", collectedAt: "May 13, 2024" },
  { id: "e4", caseId: "1", title: "CCTV Photo", type: "Video", image: evCctv, description: "Hallway camera captured movement at 10:42 PM.", collectedAt: "May 14, 2024" },
  { id: "e5", caseId: "1", title: "Blood Sample", type: "Sample", image: evBlood, description: "Lab analysis pending. Cross-reference with suspects.", collectedAt: "May 14, 2024" },
  { id: "e6", caseId: "1", title: "Daily Chronicle", type: "Document", image: evNewspaper, description: "News article describing the discovery.", collectedAt: "May 15, 2024" },
  { id: "e7", caseId: "1", title: "Estate Map", type: "Document", image: evMap, description: "Marked entry routes to the study.", collectedAt: "May 16, 2024" },
];

export interface TimelineEvent {
  id: string;
  caseId: string;
  time: string;
  date: string;
  title: string;
  source: string;
  type: "Security" | "Statement" | "Footage" | "Discovery" | "Lab";
}

export const timelineEvents: TimelineEvent[] = [
  { id: "t1", caseId: "1", date: "May 12, 2024", time: "08:30 PM", title: "Richard Hamilton seen entering his study.", source: "Security", type: "Security" },
  { id: "t2", caseId: "1", date: "May 12, 2024", time: "10:15 PM", title: "Maid heard a loud noise from upstairs.", source: "Maid Statement", type: "Statement" },
  { id: "t3", caseId: "1", date: "May 12, 2024", time: "10:45 PM", title: "James Whitaker arrived at the residence.", source: "CCTV Footage", type: "Footage" },
  { id: "t4", caseId: "1", date: "May 12, 2024", time: "11:30 PM", title: "Lights in the study were still on.", source: "Security", type: "Security" },
  { id: "t5", caseId: "1", date: "May 13, 2024", time: "07:00 AM", title: "Body discovered by the maid.", source: "Maid Statement", type: "Discovery" },
  { id: "t6", caseId: "1", date: "May 14, 2024", time: "02:15 PM", title: "Forensic sweep of study completed.", source: "Lab Report", type: "Lab" },
];

export interface Note {
  id: string;
  caseId: string;
  title: string;
  category: "Plan" | "Interview" | "Evidence" | "Clue" | "Background";
  date: string;
  body: string;
}

export const notes: Note[] = [
  { id: "n1", caseId: "1", title: "Investigation Plan", category: "Plan", date: "Today, 09:15 AM", body: "Prioritize CCTV review, request lab fast-track on knife sample, secure scene." },
  { id: "n2", caseId: "1", title: "Interview - Maid", category: "Interview", date: "Yesterday, 04:30 PM", body: "Maid (Helena) seemed nervous when questioned about the 10:15 PM noise. Schedule follow-up." },
  { id: "n3", caseId: "1", title: "Blood Sample Analysis", category: "Evidence", date: "May 13, 11:20 AM", body: "Lab confirms two distinct blood types on the knife. Cross-check with suspects." },
  { id: "n4", caseId: "1", title: "Strange Symbol (X729)", category: "Clue", date: "May 12, 08:45 PM", body: "Symbol carved into desk drawer. Possible coded ledger reference." },
  { id: "n5", caseId: "1", title: "Hamilton Family Tree", category: "Background", date: "May 11, 03:10 PM", body: "Mapped relations and stakes in the inheritance." },
];

export interface Task {
  id: string;
  caseId: string;
  title: string;
  done: boolean;
}

export const tasks: Task[] = [
  { id: "k1", caseId: "1", title: "Interview suspects in Black Inheritance", done: false },
  { id: "k2", caseId: "1", title: "Analyze the blood sample", done: true },
  { id: "k3", caseId: "1", title: "Check the CCTV footage", done: false },
  { id: "k4", caseId: "1", title: "Search the library archives", done: false },
  { id: "k5", caseId: "1", title: "Visit Hamilton Residence", done: false },
  { id: "k6", caseId: "2", title: "Map estate exits", done: false },
  { id: "k7", caseId: "4", title: "Review museum guard logs", done: true },
];

export interface Message {
  id: string;
  from: string;
  role: string;
  body: string;
  ago: string;
  unread?: boolean;
}

export const messages: Message[] = [
  { id: "m1", from: "Forensic Lab", role: "Lab", body: "Blood sample results ready.", ago: "10 min ago", unread: true },
  { id: "m2", from: "Captain Morgan", role: "Police", body: "Meeting at 3 PM today.", ago: "1 hour ago" },
  { id: "m3", from: "Lab Technician", role: "Lab", body: "New evidence uploaded.", ago: "3 hours ago" },
  { id: "m4", from: "Informant 'Crow'", role: "Informant", body: "Saw Whitaker near the docks Tuesday night.", ago: "Yesterday" },
];

export interface Achievement {
  id: string; title: string; description: string; progress: number; total: number;
}
export const achievements: Achievement[] = [
  { id: "a1", title: "Case Solver", description: "Solve 10 cases", progress: 7, total: 10 },
  { id: "a2", title: "Evidence Collector", description: "Collect 50 items", progress: 26, total: 50 },
  { id: "a3", title: "Sharp Investigator", description: "Solve a case in hard difficulty", progress: 1, total: 1 },
  { id: "a4", title: "Detail Oriented", description: "Find 100 clues", progress: 68, total: 100 },
  { id: "a5", title: "Master Detective", description: "Reach level 20", progress: 12, total: 20 },
  { id: "a6", title: "First Arrest", description: "Make your first arrest", progress: 1, total: 1 },
];

export const stats = {
  activeCases: 12,
  evidenceItems: 26,
  suspects: 8,
  casesSolved: 4,
  tasksPending: 23,
};

export const caseStatusBreakdown = [
  { name: "Active", value: 12, color: "var(--gold)" },
  { name: "New", value: 5, color: "var(--info)" },
  { name: "On Hold", value: 3, color: "var(--destructive)" },
  { name: "Solved", value: 4, color: "var(--success)" },
];
