import type { SectionId } from "@/lib/mochi/actions";

export type ClientPersonaId = "byte" | "nova" | "pixel";

export type ClientPersona = {
  id: ClientPersonaId;
  name: string;
  /** Shown under the name in the chat header. */
  role: string;
  intro: string;
  greeting: string;
  starters: string[];
  /** One cheerful line the first time each section comes into view. */
  sections: Partial<Record<SectionId, string>>;
  sleepy: string;
  poke: string[];
  /** Greetings for a returning visitor and for a night owl. */
  returning: string;
  night: string;
  /** Said once when someone scrolls very fast. */
  speedy: string;
  /** Said when the visitor comes back after the guide fell asleep. */
  wake: string;
  /** Said when a project card is opened. */
  projectOpen: string[];
};

const starters = [
  "Who is Shreya?",
  "What's her CGPA?",
  "What internships has she done?",
  "Tell me about SmartRoute AI.",
  "Open her resume.",
  "Take me to her projects.",
  "Where's her GitHub?",
];

export const CLIENT_PERSONAS: Record<ClientPersonaId, ClientPersona> = {
  byte: {
    id: "byte",
    name: "Byte",
    role: "AI guide · Cyber edition",
    intro:
      "Beep boop! Byte online. ⚡ Ask me anything about Shreya: her CGPA, internships, projects or research. I can also drive the page for you. Try \"open her resume\" or \"take me to her projects\".",
    greeting: "Beep boop! I'm Byte, your guide. Ask me anything about Shreya!",
    starters,
    sections: {
      about: "Scanning About… CGPA 9.88/10 detected. Impressive data!",
      experience: "Internship logs loading. This is the good stuff! 💾",
      projects: "Projects zone! Click a card or ask me about any of them.",
      research: "Research mode: reinforcement learning + traffic. Big brain energy.",
      skills: "Skill tree unlocked. 🌳",
      achievements: "Achievements! Cue the victory beeps. 🏆",
      contact: "Want to reach her? The channel is open. 📡",
    },
    sleepy: "zzz… idle mode… poke me to reboot",
    poke: ["Hey! That tickles my circuits.", "Beep! Boop! Okay, okay, I'm awake.", "Careful, I'm fragile. Just kidding, I'm titanium."],
    returning: "Welcome back, user! Session restored. ⚡",
    night: "Late-night browsing? Same. Robots don't sleep. 🌙",
    speedy: "Whoa, warp speed! My sensors can barely keep up. 🚀",
    wake: "Rebooting… and we're back online! ⚡",
    projectOpen: ["Decrypting project files… access granted! 💾", "Ooh, nice architecture. My circuits approve.", "This one's a big brain build. Zoom in!"],
  },
  nova: {
    id: "nova",
    name: "Nova",
    role: "AI guide · Classic edition",
    intro:
      "Hello, I'm Nova! ✨ I drifted out of the constellation to show you around. Ask me about Shreya's CGPA, internships, projects or research, or say \"open her resume\" and I'll bring it to you.",
    greeting: "Hi, I'm Nova! Ask me anything about Shreya. ✨",
    starters,
    sections: {
      about: "Meet Shreya: a 9.88/10 CGPA. Simply stellar. ✨",
      experience: "Her internships, one shining role after another.",
      projects: "Her work, in orbit. Open any project to see more.",
      research: "Her research, reinforcement learning for smarter routing. 🌌",
      skills: "A whole galaxy of skills.",
      achievements: "Some well-earned gold stars here. ⭐",
      contact: "Want to say hello? She's just a message away.",
    },
    sleepy: "Twinkling quietly… say hi when you're back. ✨",
    poke: ["Oh! Hello there. ✨", "That's a lot of stardust you're shaking loose!", "I sparkle more when you ask me questions."],
    returning: "You came back! The sky's brighter already. ✨",
    night: "Stargazing at this hour? Lovely. Let me show you around. 🌙",
    speedy: "Whoosh! You're faster than a shooting star. 🌠",
    wake: "Oh! I was just twinkling. Welcome back. ✨",
    projectOpen: ["This one really shines. ✨", "Ooh, a favourite of mine. Take a closer look!", "Big ideas, beautifully built. 🌟"],
  },
  pixel: {
    id: "pixel",
    name: "Pixel",
    role: "AI guide · Studio edition",
    intro:
      "Hiii, I'm Pixel! 🎨 Let me paint you a picture of Shreya: her CGPA, internships, projects, research, the whole palette. Try \"open her resume\" or \"show me her projects\".",
    greeting: "Hiii! I'm Pixel. Ask me anything about Shreya! 🎨",
    starters,
    sections: {
      about: "A 9.88/10 CGPA. Chef's kiss. 💋",
      experience: "Internship gallery! Every one a masterpiece.",
      projects: "Ooh, the project wall! Click any card to open it.",
      research: "Research corner. Reinforcement learning meets traffic! 🚦",
      skills: "So many colours in this skill palette. 🌈",
      achievements: "Trophy shelf! Let's celebrate. 🎉",
      contact: "Say hi to Shreya! She'd love to hear from you. 💌",
    },
    sleepy: "*dripping sleepily* …poke me when you're back",
    poke: ["Squish! 💦", "Hehe, I change colour when you do that!", "You've got paint on your cursor now. 🎨"],
    returning: "Yay, you're back! I saved you a fresh canvas. 🎨",
    night: "Midnight art session? My favourite kind! 🌙",
    speedy: "Wheee! Slow down, the paint's still wet! 💨",
    wake: "*boing* I'm up, I'm up! Fresh paint, fresh mind. 🎨",
    projectOpen: ["Ooh, this one's a masterpiece! 🖼️", "Look at all those brushstrokes of code!", "Frame it and hang it in a gallery. 🎨"],
  },
};
