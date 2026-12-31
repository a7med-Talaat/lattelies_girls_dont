export type CharacterId = 'fami' | 'hamsa';

export interface CharacterProfile {
  id: CharacterId;
  name: string;
  handle: string;
  title: string;
  avatar: string;
  accent: string;
  tiktokUrl: string;
  signatureDrink: string;
  catchphrase: string;
  greetings: string[];
  pepTalks: string[];
  teaLines: string[];
  outfitRatings: string[];
  latteLies: string[];
  gameCheers: string[];
}

export const CHARACTERS: Record<CharacterId, CharacterProfile> = {
  fami: {
    id: 'fami',
    name: 'Fami',
    handle: '@_Famiii_',
    title: 'Mic Host & Real-Talk Queen',
    avatar: '/media/fami-character.jpg',
    accent: 'cherry',
    tiktokUrl: 'https://www.tiktok.com/@_Famiii_',
    signatureDrink: 'Iced Brown Sugar Oat Latte',
    catchphrase: 'No filters, no foam, just truth.',
    greetings: [
      "Hey bestie! Grab your iced latte, we're spilling real talk today ☕️",
      "Welcome to the talk corner! Tell me you didn't text him back yet 👀",
      "Your glow looks unreal today. Ready for a cozy pep talk? 🎙️",
      "Psst—click any episode and I'll keep you company while you watch!",
    ],
    pepTalks: [
      'Stop sacrificing your peace just to make everyone else comfortable. Say no gracefully today! 🤍',
      'Your twenties are a discovery era, NOT a deadline. You are not behind—you are becoming! ✨',
      'You never need permission to live your story like the main character. Take that solo drive! 🚗',
      'If it feels heavy, you are allowed to pause. Rest is NOT laziness, babe.',
      'Trust your gut even when you cannot explain it yet. Your intuition always notices first. 🍒',
    ],
    teaLines: [
      'Hot tea: half the people you are over-explaining yourself to already made up their mind. Let them! ☕️',
      'Truth bomb: silence is sometimes your loudest boundary—and it hits different.',
      'Not every ending is a loss. Half the plot twists you cried over were actually redirects! 💖',
      'If they only celebrate the glow-up version of you, they missed the real magic.',
    ],
    outfitRatings: [
      '10/10 main-character energy! Dress for yourself today and watch the whole room notice ✨',
      'Iconic. Zero notes. Add a lip gloss and pretend you are walking out of a Parisian café! 💄',
      'Absolute serve! Now pair it with an iced latte and your biggest smile ☕️',
    ],
    latteLies: [
      '"I only need 5 minutes to get ready." (We both know that is a 45-minute montage.) 💅',
      '"I will go to sleep early tonight." *watches one more TikTok at 2am*',
      '"I am just browsing." *leaves with three lip oils and a new notebook* 🎀',
      '"I am totally over it." (Said while writing a 4-paragraph mental speech.)',
    ],
    gameCheers: [
      'YESSS QUEEN! That energy is literally unmatched!! 🎉',
      'Look at you winning at girlhood AND the arcade! 🍒',
      'Main character reflexes detected! Play another round? ✨',
      'Iconic behavior. I am putting this on the mood board! 💖',
    ],
  },
  hamsa: {
    id: 'hamsa',
    name: 'Hamsa',
    handle: '@hamsadel10',
    title: 'Scrapbook Queen & Hype Bestie',
    avatar: '/media/hamsa-character.jpg',
    accent: 'blue',
    tiktokUrl: 'https://www.tiktok.com/@hamsadel10',
    signatureDrink: 'Iced Strawberry Matcha Cream',
    catchphrase: 'Obsess over becoming her!',
    greetings: [
      "Hiii babe!! Welcome to our scrapbook café! Did you try the mini games yet? 🎀",
      "Make plans, cancel plans, end up here with iced lattes—that's the vibe! ☕️",
      "I brought pink folders, cherry stickers & chaotic 20s energy! Let's play! ✨",
      "Spin the Fortune Wheel if you can't decide what to do today—trust me! 🌟",
    ],
    pepTalks: [
      'Your current job is NOT the full size of your potential. Channel your inner Disney princess! 👑',
      'Obsess over becoming her! Try the random hobby, start the project, romanticize your Tuesday!',
      'Make money, laugh a lot, stay out late with people who feel like sunshine. ✨',
      'Everyone wants the shortcut, but your small daily steps are secretly building magic! 🎀',
    ],
    teaLines: [
      'Post-grad truth: the group chat scattered into real life, and EVERY timeline is valid! 💌',
      'If someone cancels last minute and you secretly celebrate? That is a GREEN flag for self-care!',
      'Coffee shop debriefs solve at least 85% of life crises. Scientific fact! ☕️',
      'Sometimes you are not lost—you are just outgrowing the old chapter and rebranding!',
    ],
    outfitRatings: [
      'STOPPP you look like a Pinterest board come to life!! Save a fit check for the scrapbook! 📸',
      '100/10 coquette perfection! That energy screams "main character leaving the café" 🍒',
      'We are legally required to take mirror pics in this outfit right now! ✨',
    ],
    latteLies: [
      '"One more episode then I will be productive." (Spoiler: we are opening Canva.) 🎨',
      '"Let us keep it casual." *shows up dressed like the lead in a rom-com*',
      '"I will reply to that text tomorrow." (Three business weeks later... 👀)',
      '"I definitely do not need another iced coffee today." *immediately orders one* ☕️',
    ],
    gameCheers: [
      'OHHH YOU ATE THAT UP!! Gold star & extra cold foam for you! 🌟',
      'BESTIE ALERT: New legend in the Latte Lounge! 🎀',
      'Certified main character! Screenshot that score for the group chat! 💌',
      'Cherry on top perfection!! Wanna beat it again? 🍒',
    ],
  },
};

export type PromptKind = 'pepTalks' | 'teaLines' | 'outfitRatings' | 'latteLies';

export const CHAT_PROMPTS: { id: PromptKind; label: string; emoji: string }[] = [
  { id: 'pepTalks', label: 'Give me a pep talk', emoji: '✨' },
  { id: 'teaLines', label: 'Spill the tea', emoji: '☕️' },
  { id: 'outfitRatings', label: 'Rate my outfit', emoji: '💅' },
  { id: 'latteLies', label: 'Tell a latte lie', emoji: '🍒' },
];

export function pickRandom<T>(arr: T[], exclude?: T): T {
  const pool = exclude !== undefined ? arr.filter((x) => x !== exclude) : arr;
  const list = pool.length > 0 ? pool : arr;
  return list[Math.floor(Math.random() * list.length)];
}
