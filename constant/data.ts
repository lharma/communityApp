import {Users,CalendarCheck,MessageSquare,Search,Heart,ShieldCheck} from 'lucide-react'
export const features = [
  {
    icon: Users,
    title: 'Communities',
    desc: "Find and join groups around your interests. Developers, artists, runners — there is a community for everything.",
  },
  {
    icon: CalendarCheck,
    title: 'Events & RSVPs',
    desc: 'Create events with a single click. Members RSVP instantly and get reminders so no one misses out.',
  },
  {
    icon: MessageSquare,
    title: 'Live Comments',
    desc: 'Real conversations under every event. Ask questions, share hype, and keep the buzz going.',
  },
  {
    icon: Search,
    title: 'Smart Search',
    desc: 'Instantly filter communities and events by name, topic, or date. Find exactly what you\'re looking for.',
  },
  {
    icon: Heart,
    title: 'Likes & Reactions',
    desc: 'Show love for events you\'re excited about. Popular events surface automatically.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Auth',
    desc: 'Sign up in seconds. Fully secured with industry-standard authentication and session management.',
  },
]

export const steps = [
  { num: '1', title: 'Create account', desc: 'Sign up free in under 30 seconds. No credit card needed.' },
  { num: '2', title: 'Join communities', desc: 'Browse and join groups that match your interests.' },
  { num: '3', title: 'Discover events', desc: 'RSVP to upcoming events happening in your communities.' },
  { num: '4', title: 'Connect & vibe', desc: 'Comment, react, and build real relationships with people.' },
]

export const communities = [
  {
    emoji: '💻',
    bg: 'bg-blue-500/10',
    name: 'Dev Collective GH',
    sub: 'Technology · Accra',
    desc: 'Ghanaian developers building the future. Weekly code jams, career talks, and open source collabs.',
    members: '2.4k',
  },
  {
    emoji: '🎨',
    bg: 'bg-orange-500/10',
    name: 'Creators Hub',
    sub: 'Design · Kumasi',
    desc: 'Designers, illustrators, and digital artists sharing work, feedback, and inspiration daily.',
    members: '1.8k',
  },
  {
    emoji: '🏃',
    bg: 'bg-green-500/10',
    name: 'Run Kumasi',
    sub: 'Fitness · Kumasi',
    desc: 'Weekend runs, fitness challenges, and accountability for every level — beginner to marathon.',
    members: '940',
  },
]

export const stats = [
  { val: '12k+', label: 'Active members' },
  { val: '340+', label: 'Communities' },
  { val: '1.8k', label: 'Events hosted' },
  { val: '98%', label: 'Satisfaction rate' },
]
