// Local mock data. Names and messages are invented; no real people or accounts.

export type Tick = "sent" | "delivered" | "read";

export interface Message {
  id: string;
  from: "me" | "them";
  author?: string; // sender name inside groups
  text: string;
  time: string; // "HH:MM"
  tick?: Tick; // only for messages from me
}

export interface Chat {
  id: string;
  name: string;
  group: boolean;
  members?: string[];
  pinned?: boolean;
  muted?: boolean;
  favourite?: boolean;
  unread: number;
  /** Minutes since midnight of the last message, used for ordering. */
  lastAt: number;
  lastLabel: string; // "09:41", "Yesterday", "Mon"
  status?: string; // "online", "last seen today at 08:12"
  messages: Message[];
}

export interface Status {
  id: string;
  name: string;
  time: string;
  seen: boolean;
}

export interface Channel {
  id: string;
  name: string;
  followers: string;
  verified?: boolean;
}

export interface Community {
  id: string;
  name: string;
  groups: { name: string; last: string; time: string }[];
}

export type CallKind = "incoming" | "outgoing" | "missed";

export interface Call {
  id: string;
  name: string;
  kind: CallKind;
  video: boolean;
  when: string;
  count?: number;
}

export const ME = { name: "Siva", about: "Building a design system", phone: "+91 98765 43210" };

export const CHATS: Chat[] = [
  {
    id: "design-team", name: "Design Team", group: true, pinned: true, unread: 3, lastAt: 9 * 60 + 41, lastLabel: "09:41",
    members: ["Priya", "Arun", "Meera", "You"],
    messages: [
      { id: "1", from: "them", author: "Priya", text: "Uploaded the new color tokens to Figma 🎨", time: "09:12" },
      { id: "2", from: "me", text: "Nice. Does the dark palette pass contrast?", time: "09:15", tick: "read" },
      { id: "3", from: "them", author: "Arun", text: "Yes, every text color is above 4.5:1", time: "09:30" },
      { id: "4", from: "them", author: "Meera", text: "Motion tokens next: springs and durations", time: "09:38" },
      { id: "5", from: "them", author: "Priya", text: "Can we review the toggle animation today?", time: "09:41" },
    ],
  },
  {
    id: "ashok", name: "Ashok", group: false, pinned: true, unread: 0, lastAt: 9 * 60 + 5, lastLabel: "09:05", status: "online",
    messages: [
      { id: "1", from: "them", text: "Did you try the Ionic build?", time: "08:50" },
      { id: "2", from: "me", text: "Running it in the browser now", time: "08:58", tick: "read" },
      { id: "3", from: "me", text: "Tabs and transitions look close to native so far", time: "09:05", tick: "read" },
    ],
  },
  {
    id: "meera", name: "Meera Krishnan", group: false, favourite: true, unread: 2, lastAt: 8 * 60 + 47, lastLabel: "08:47",
    status: "last seen today at 08:50",
    messages: [
      { id: "1", from: "me", text: "Morning! Sharing the spec in a bit", time: "08:30", tick: "read" },
      { id: "2", from: "them", text: "Sure, take your time", time: "08:44" },
      { id: "3", from: "them", text: "Lunch at 1?", time: "08:47" },
    ],
  },
  {
    id: "family", name: "Family", group: true, muted: true, favourite: true, unread: 12, lastAt: 7 * 60 + 58, lastLabel: "07:58",
    members: ["Amma", "Appa", "Kavya", "You"],
    messages: [
      { id: "1", from: "them", author: "Amma", text: "Good morning ☀️", time: "06:30" },
      { id: "2", from: "them", author: "Kavya", text: "Photos from the weekend coming up", time: "07:58" },
    ],
  },
  {
    id: "arun", name: "Arun", group: false, unread: 0, lastAt: -1, lastLabel: "Yesterday", status: "last seen yesterday at 22:10",
    messages: [
      { id: "1", from: "them", text: "Pushed the Postgres migration", time: "21:40" },
      { id: "2", from: "me", text: "Great, CI is green 👍", time: "21:52", tick: "delivered" },
    ],
  },
  {
    id: "ios-devs", name: "iOS Devs Chennai", group: true, unread: 0, lastAt: -2, lastLabel: "Yesterday",
    members: ["Karthik", "Divya", "Rahul", "You"],
    messages: [
      { id: "1", from: "them", author: "Karthik", text: "Anyone tried keyframe animations on iOS 17?", time: "18:05" },
      { id: "2", from: "me", text: "Yes, PhaseAnimator is great for multi-step motion", time: "18:20", tick: "read" },
    ],
  },
  {
    id: "priya", name: "Priya", group: false, unread: 0, lastAt: -3, lastLabel: "Mon", status: "online",
    messages: [{ id: "1", from: "me", text: "Thanks for the review!", time: "17:00", tick: "sent" }],
  },
  {
    id: "rahul", name: "Rahul", group: false, unread: 1, lastAt: -4, lastLabel: "Sun", status: "last seen Sunday at 11:02",
    messages: [{ id: "1", from: "them", text: "Cricket on Saturday?", time: "11:00" }],
  },
];

export const STATUSES: Status[] = [
  { id: "s1", name: "Meera Krishnan", time: "12 minutes ago", seen: false },
  { id: "s2", name: "Arun", time: "40 minutes ago", seen: false },
  { id: "s3", name: "Kavya", time: "Today, 07:15", seen: true },
  { id: "s4", name: "Rahul", time: "Yesterday, 21:30", seen: true },
];

export const CHANNELS: Channel[] = [
  { id: "c1", name: "Design Systems Weekly", followers: "48K followers", verified: true },
  { id: "c2", name: "Swift Tips", followers: "120K followers", verified: true },
  { id: "c3", name: "Ionic Community", followers: "35K followers" },
  { id: "c4", name: "Motion Design", followers: "9.2K followers" },
];

export const COMMUNITIES: Community[] = [
  {
    id: "m1", name: "Chennai Builders",
    groups: [
      { name: "Announcements", last: "Meetup moved to Saturday", time: "08:15" },
      { name: "iOS Devs Chennai", last: "PhaseAnimator is great…", time: "Yesterday" },
    ],
  },
  {
    id: "m2", name: "Apartment Block C",
    groups: [
      { name: "Announcements", last: "Water supply 6–8 AM", time: "Mon" },
      { name: "Parents", last: "School bus timing changed", time: "Sun" },
    ],
  },
];

export const CALLS: Call[] = [
  { id: "k1", name: "Ashok", kind: "outgoing", video: true, when: "Today, 09:20" },
  { id: "k2", name: "Meera Krishnan", kind: "missed", video: false, when: "Today, 08:02", count: 2 },
  { id: "k3", name: "Design Team", kind: "incoming", video: true, when: "Yesterday, 18:45" },
  { id: "k4", name: "Amma", kind: "incoming", video: false, when: "Yesterday, 07:30" },
  { id: "k5", name: "Rahul", kind: "missed", video: true, when: "Sunday, 10:55" },
  { id: "k6", name: "Arun", kind: "outgoing", video: false, when: "Saturday, 16:10" },
];

export const FAVOURITE_CONTACTS = ["Ashok", "Meera Krishnan", "Amma"];
