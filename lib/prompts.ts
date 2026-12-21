// Every prompt uses the same mechanic; only the subject changes.
// Format: [question, ...six decoy answers]
// Decoy answers are used only in two-player games (three are picked at random each round), so they're written the way a
// friend would actually type them in a group chat: short, lowercase, a little messy.

export const categories = [
  { icon: "✿", file: "personality_check.txt", name: "Personal & chaotic" },
  { icon: "♫", file: "pop_culture.mp3", name: "Pop culture & entertainment" },
  { icon: "☻", file: "internet_history.log", name: "Chronically online" },
  { icon: "?", file: "hypothetical.exe", name: "Absurd hypotheticals" },
] as const;

type Prompt = readonly [string, ...string[]];

const byCategory: readonly (readonly Prompt[])[] = [
  // ✿ personality_check.txt — Personal & chaotic
  [
    ["What's the most embarrassing thing you would do for $1,000?","sing the national anthem at a little league game. badly","wear a full ballgown to target for a week","read my 7th grade diary out loud at brunch","let my mom post my baby pics on linkedin","do a tiktok dance in the middle of times square","call my ex and sing happy birthday"],
    ["What minor inconvenience could be your villain origin story?","when my charger only works if i hold it at a weird angle","people who stand up the second the plane lands","getting the one cart with the broken wheel. every time","the self checkout yelling unexpected item in bagging area","when someone says per my last email","wet socks"],
    ["What would your FBI agent be most concerned about?","the 200 tabs i refuse to close","my 3am wikipedia rabbit holes","how many times i look at the same menu before going somewhere","how often i google my symptoms","how many times i've rewatched the same 3 shows","my 4am online shopping cart"],
    ["What is your most irrational personal beef?","automatic faucets. they never see my hands","people who reply k to a whole paragraph","the word moist honestly","people who walk slow in a group of 5","pigeons","when the waiter asks if i'm still working on that"],
    ["What is the worst possible job for you?","librarian. i physically cannot be quiet","literally anything that starts before 8am","gift wrapping at the mall in december","anything with cold calling","mall santa","air traffic control lol absolutely not"],
    ["What would your personal warning label say?","may turn any convo into a 40 min tangent","do not talk to before coffee","says literally way too much","may cry at commercials","will ask wait what happened every 5 min","not responsible for anything said while hungry"],
    ["What would be your suspiciously specific superpower?","knowing exactly when the microwave has 1 sec left","always picking the slowest checkout line","finding the best booth in any restaurant","always picking the right size container for leftovers","parallel parking on the first try","knowing when someone's about to call so i can ignore it"],
    ["What would be your completely useless college major?","group chat studies","the history of being late","snack science lol","professional overthinking","napping (honors)","intro to procrastination"],
    ["What's the most dramatic thing you could say while ordering coffee?","make it strong. i have enemies","whatever you think i deserve","surprise me my life is already chaos","whatever gets me through this day fastest","oat milk. it's been a hard year","large. no further questions"],
    ["What would be your absolutely terrible business idea?","subscription box but it's just single socks","a social media app for people who hate social media","a restaurant that only serves the crust","uber but they just carry your groceries upstairs","a gym that's only the sauna","candles that smell like a new car"],
  ],
  // ♫ pop_culture.mp3 — Pop culture & entertainment
  [
    ["What celebrity would you trust least to plan your birthday party?","any reality star. someone is leaving in tears","whoever is on a press tour rn, it'd turn into a promo event","an influencer. it'd be all content and no cake","a magician, he'd make my friends disappear","someone from the bachelor. it'd turn into a rose ceremony","any rapper, it wouldn't start until 2am"],
    ["What fictional character would be your worst roommate?","gollum. imagine sharing a bathroom","homer simpson, goodbye groceries","sheldon cooper. the chore chart alone","the grinch, he'd hate my decorations","squidward bc of the clarinet","regina george honestly"],
    ["Which reality show would you immediately get eliminated from?","survivor. i'd eat all the rice day one","bake off, everything i make is raw in the middle","love island i'd go to bed at 9","the amazing race i can't read a map","big brother. crying in the diary room by day 2","naked and afraid obviously"],
    ["What would be the title of your Netflix documentary?","unfortunately there are screenshots","the group chat leak","i can explain (but i won't)","she was never on time","the email she never answered","behind the screen time"],
    ["What celebrity feud would you insert yourself into?","whatever one is happening on instagram stories rn","any feud that started over a seating chart","the ones where they just post song lyrics at each other","the one about who had the song first","any beef over a birthday party invite","the one that started in the comments"],
    ["What movie would be significantly improved by adding you to the cast?","titanic. i would've made room on the door","jaws, i'd just tell everyone not to go in the water??","home alone i would've answered the phone","the notebook, i'd tell him to just text her back","mean girls i'd be the 4th plastic","finding nemo. i'd lose him again"],
    ["What fictional world would you last exactly ten minutes in?","hunger games. zero survival skills","jurassic park bc i'd 100% try to pet a dinosaur","the office, the awkwardness would end me","the walking dead, i'd trip","harry potter. the stairs MOVE??","star wars i'd get lost on the first planet"],
    ["What is the one thing you would never let a celebrity see in your phone?","my notes app","the screenshots i forgot to delete","my alarm names lmao","my camera roll","my search history","my unread texts number"],
    ["What would your fake band be called?","wifi password incorrect","the unsent drafts","minor inconvenience","low battery","reply all","seen at 2:14"],
    ["What would you be immediately disqualified for on a game show?","hitting the buzzer with my elbow on accident","arguing with the host about the rules","eating the prop food","yelling the answer before they finish the question","high fiving the other contestants","falling off the stage"],
  ],
  // ☻ internet_history.log — Chronically online
  [
    ["What would you become accidentally famous on TikTok for?","a 17 min rant about airport etiquette","falling asleep in the back of someone's livestream","my gps impression","dropping my phone in a lake on live","arguing with a goose","my laugh"],
    ["What internet trend deserves to be permanently deleted?","crying in the car for content","pranks where the prank is just yelling","every tell me without telling me video","get ready with me for the dentist","gender reveals in general","videos that are just a guy pointing at words"],
    ["What would your controversial Reddit post be about?","aita for bringing a charcuterie board to a funeral","cereal is soup and i won't be taking questions","my roommate labels the ice cubes","tipping at self checkout","socks with sandals is fine actually","a hot dog is a sandwich"],
    ["What would be your fake influencer niche?","way too dramatic grocery hauls","ranking hotel lobby chairs","reviewing the vibes of parking lots","rating gas station snacks","reviewing the wifi at every coffee shop","outfit of the day but it's always sweatpants"],
    ["What would your notes app apology say?","i'm sorry you were offended by my honesty","i've taken time to reflect (on vacation)","my account was hacked","i've been going through a lot (i haven't)","this is not who i am (it is)","taking a break from social media to work on myself"],
    ["What's the most unhinged thing you would put in your LinkedIn bio?","proficient at pretending i understand excel","open to work, closed to morning meetings","thought leader in leaving early","excited to announce i've started napping","self taught in reply all","certified in avoiding eye contact"],
    ["What is something you would have difficulty explaining to someone from 1950?","my screen time","paying money to watch a stranger play video games","why i texted someone who was in the next room","why my fridge needs wifi","what a podcast is","why i pay for 6 streaming services"],
    ["What's your most absurd reason for leaving a group chat?","someone sent a gif from the wrong season","they changed the chat theme to beige","nobody laughed at my pun","someone made a planning spreadsheet","too many voice memos","someone said let's circle back"],
    ["What would your most dramatic away message say?","unavailable. processing a minor inconvenience","brb reinventing my whole personality","dnd unless there are snacks","out of office (emotionally)","currently ignoring everyone","at the beach. don't ask which one"],
    ["What would you do if you woke up with a billion followers?","airplane mode immediately","post my breakfast and disappear","make everyone help me name my plant","start a rumor that pigeons aren't real","sell my old sweatshirts for way too much","delete the app"],
  ],
  // ? hypothetical.exe — Absurd hypotheticals
  [
    ["You've been banned from an IKEA. What did you do?","rearranged the showroom bc it was ugly","reviewed the meatballs out loud like a food critic","told people i live in the display apartment","fell asleep in one of the beds and stayed past closing","tried to pay with meatballs","built a fort in the rug section"],
    ["You become president for one day. What's your first executive order?","no meetings before 10am","free popcorn refills at every movie theater","3 day weekends forever","mandatory nap time at 2pm","free parking everywhere","ban reply all"],
    ["Aliens demand one object that represents humanity. What do you give them?","a tangled pair of wired earbuds","a tv remote with the batteries taped in","one of those live laugh love signs","a phone charger that doesn't work","a slice of pizza","a selfie stick"],
    ["You're starting a cult. What is it centered around?","brunch is sacred","worshipping the one good parking spot","never answering unknown numbers","we only wear crocs","sunday is cereal day","the wifi router is god"],
    ["You have to rename yourself after a household object. What do you choose?","spatula. versatile and a little aggressive","lamp","junk drawer. don't ask","toaster","couch cushion","the remote nobody can ever find"],
    ["You have to invent a conspiracy theory that people might actually believe. What is it?","birds charge their batteries on power lines","every starbucks is secretly the same starbucks","printers can tell when you're in a rush","the moon is just a big lamp","pigeons are government drones","all dentists are in one group chat"],
    ["You've been removed from a luxury hotel. What happened?","tried to take the decorative pillows home","asked room service to rate my outfit","got lost looking for the ice machine at 3am","ordered 40 pancakes from room service","used the pool at 3am","kept calling the front desk to say hi"],
    ["Your villain headquarters needs a disguise. What does it look like?","a cute little stationery store","a weirdly organized laundromat","a suspiciously quiet brunch spot","a dentist's waiting room","a candle shop","a sad mini golf course"],
    ["You get to make one thing illegal. What is it?","saying quick call and then sending a calendar invite","spoilers in thumbnails","fake pockets on jeans","talking during movies","speakerphone in public","socks with holes"],
    ["You get your own very niche podcast. What's it called?","this could've been a text","sorry one more thing","overthinking at the checkout","things i almost said","my ex's playlists ranked","grocery store gossip"],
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
