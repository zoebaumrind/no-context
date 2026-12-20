// Every prompt uses the same mechanic; only the subject changes.
// Format: [question, decoy answer 1, decoy answer 2, decoy answer 3]
// Decoy answers are used only in two-player games, so they're written the way a
// friend would actually type them in a group chat: short, lowercase, a little messy.

export const categories = [
  { icon: "✿", file: "personality_check.txt", name: "Personal & chaotic" },
  { icon: "♫", file: "pop_culture.mp3", name: "Pop culture & entertainment" },
  { icon: "☻", file: "internet_history.log", name: "Chronically online" },
  { icon: "?", file: "hypothetical.exe", name: "Absurd hypotheticals" },
] as const;

type Prompt = readonly [string, string, string, string];

const byCategory: readonly (readonly Prompt[])[] = [
  // ✿ personality_check.txt — Personal & chaotic
  [
    ["What's the most embarrassing thing you would do for $1,000?","sing the national anthem at a little league game. badly","wear a full ballgown to target for a week","read my 7th grade diary out loud at brunch"],
    ["What minor inconvenience could be your villain origin story?","when my charger only works if i hold it at a weird angle","people who stand up the second the plane lands","getting the one cart with the broken wheel. every time"],
    ["What would your FBI agent be most concerned about?","the 200 tabs i refuse to close","my 3am wikipedia rabbit holes","how many times i look at the same menu before going somewhere"],
    ["What is your most irrational personal beef?","automatic faucets. they never see my hands","people who reply k to a whole paragraph","the word moist honestly"],
    ["What is the worst possible job for you?","librarian. i physically cannot be quiet","literally anything that starts before 8am","gift wrapping at the mall in december"],
    ["What would your personal warning label say?","may turn any convo into a 40 min tangent","do not talk to before coffee","says literally way too much"],
    ["What would be your suspiciously specific superpower?","knowing exactly when the microwave has 1 sec left","always picking the slowest checkout line","finding the best booth in any restaurant"],
    ["What would be your completely useless college major?","group chat studies","the history of being late","snack science lol"],
    ["What's the most dramatic thing you could say while ordering coffee?","make it strong. i have enemies","whatever you think i deserve","surprise me my life is already chaos"],
    ["What would be your absolutely terrible business idea?","subscription box but it's just single socks","a social media app for people who hate social media","a restaurant that only serves the crust"],
  ],
  // ♫ pop_culture.mp3 — Pop culture & entertainment
  [
    ["What celebrity would you trust least to plan your birthday party?","any reality star. someone is leaving in tears","whoever is on a press tour rn, it'd turn into a promo event","an influencer. it'd be all content and no cake"],
    ["What fictional character would be your worst roommate?","gollum. imagine sharing a bathroom","homer simpson, goodbye groceries","sheldon cooper. the chore chart alone"],
    ["Which reality show would you immediately get eliminated from?","survivor. i'd eat all the rice day one","bake off, everything i make is raw in the middle","love island i'd go to bed at 9"],
    ["What would be the title of your Netflix documentary?","unfortunately there are screenshots","the group chat leak","i can explain (but i won't)"],
    ["What celebrity feud would you insert yourself into?","whatever one is happening on instagram stories rn","any feud that started over a seating chart","the ones where they just post song lyrics at each other"],
    ["What movie would be significantly improved by adding you to the cast?","titanic. i would've made room on the door","jaws, i'd just tell everyone not to go in the water??","home alone i would've answered the phone"],
    ["What fictional world would you last exactly ten minutes in?","hunger games. zero survival skills","jurassic park bc i'd 100% try to pet a dinosaur","the office, the awkwardness would end me"],
    ["What is the one thing you would never let a celebrity see in your phone?","my notes app","the screenshots i forgot to delete","my alarm names lmao"],
    ["What would your fake band be called?","wifi password incorrect","the unsent drafts","minor inconvenience"],
    ["What would you be immediately disqualified for on a game show?","hitting the buzzer with my elbow on accident","arguing with the host about the rules","eating the prop food"],
  ],
  // ☻ internet_history.log — Chronically online
  [
    ["What would you become accidentally famous on TikTok for?","a 17 min rant about airport etiquette","falling asleep in the back of someone's livestream","my gps impression"],
    ["What internet trend deserves to be permanently deleted?","crying in the car for content","pranks where the prank is just yelling","every tell me without telling me video"],
    ["What would your controversial Reddit post be about?","aita for bringing a charcuterie board to a funeral","cereal is soup and i won't be taking questions","my roommate labels the ice cubes"],
    ["What would be your fake influencer niche?","way too dramatic grocery hauls","ranking hotel lobby chairs","reviewing the vibes of parking lots"],
    ["What would your notes app apology say?","i'm sorry you were offended by my honesty","i've taken time to reflect (on vacation)","my account was hacked"],
    ["What's the most unhinged thing you would put in your LinkedIn bio?","proficient at pretending i understand excel","open to work, closed to morning meetings","thought leader in leaving early"],
    ["What is something you would have difficulty explaining to someone from 1950?","my screen time","paying money to watch a stranger play video games","why i texted someone who was in the next room"],
    ["What's your most absurd reason for leaving a group chat?","someone sent a gif from the wrong season","they changed the chat theme to beige","nobody laughed at my pun"],
    ["What would your most dramatic away message say?","unavailable. processing a minor inconvenience","brb reinventing my whole personality","dnd unless there are snacks"],
    ["What would you do if you woke up with a billion followers?","airplane mode immediately","post my breakfast and disappear","make everyone help me name my plant"],
  ],
  // ? hypothetical.exe — Absurd hypotheticals
  [
    ["You've been banned from an IKEA. What did you do?","rearranged the showroom bc it was ugly","reviewed the meatballs out loud like a food critic","told people i live in the display apartment"],
    ["You become president for one day. What's your first executive order?","no meetings before 10am","free popcorn refills at every movie theater","3 day weekends forever"],
    ["Aliens demand one object that represents humanity. What do you give them?","a tangled pair of wired earbuds","a tv remote with the batteries taped in","one of those live laugh love signs"],
    ["You're starting a cult. What is it centered around?","brunch is sacred","worshipping the one good parking spot","never answering unknown numbers"],
    ["You have to rename yourself after a household object. What do you choose?","spatula. versatile and a little aggressive","lamp","junk drawer. don't ask"],
    ["You have to invent a conspiracy theory that people might actually believe. What is it?","birds charge their batteries on power lines","every starbucks is secretly the same starbucks","printers can tell when you're in a rush"],
    ["You've been removed from a luxury hotel. What happened?","tried to take the decorative pillows home","asked room service to rate my outfit","got lost looking for the ice machine at 3am"],
    ["Your villain headquarters needs a disguise. What does it look like?","a cute little stationery store","a weirdly organized laundromat","a suspiciously quiet brunch spot"],
    ["You get to make one thing illegal. What is it?","saying quick call and then sending a calendar invite","spoilers in thumbnails","fake pockets on jeans"],
    ["You get your own very niche podcast. What's it called?","this could've been a text","sorry one more thing","overthinking at the checkout"],
  ],
];

export const prompts: readonly Prompt[] = byCategory.flat();
export const promptCategory: readonly number[] = byCategory.flatMap((list, c) => list.map(() => c));
/** Index ranges for each category within `prompts`. */
export const categoryPrompts: readonly number[][] = byCategory.map((list, c) =>
  list.map((_, i) => byCategory.slice(0, c).reduce((n, l) => n + l.length, 0) + i)
);

/** Believable screen names and away messages for the three decoy accounts in two-player games. */
export const decoyNames = [
  "jess.xo","mikeyb_22","sk8rgrl04","lilbean","kaylaaa.m","dannyboi7","brit_xoxo","sam_i_am99",
  "rachel.k","tyler.d","emmaaa_b","jakeyy","nat.ali","gracieee","mattyp_","bella_rose3",
  "chrisss","ally.cat","dani.o","lukeee_","hannahbanana","jordyn.m","kev_in","sophie.lou",
];
/** Plain first names, for when real players just type their name ("mark", "Zoe"). */
export const decoyFirstNames = [
  "jen","mike","lisa","dave","sarah","chris","amy","steve","kate","rob","beth","dan",
  "emily","matt","laura","nick","megan","tom","julie","alex","rachel","kevin","molly","josh",
  "anna","ben","claire","greg","nina","paul","tess","sam",
];
export const decoyStatuses = [
  "brb shower","at work ugh","dont text me","sleeping (lie)","eating","in class probably",
  "","","on the phone","be right back","gym","ask me later",
];
