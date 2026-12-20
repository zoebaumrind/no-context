// Every prompt uses the same mechanic; only the subject changes.
// Format: [question, ghost answer 1, ghost answer 2, ghost answer 3]
// Ghost answers are decoys used only in two-player games.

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
    ["What's the most embarrassing thing you would do for $1,000?","Sing the national anthem at a kids' soccer game. Badly.","Wear a full ball gown to the grocery store for a week.","Read my middle school diary out loud at brunch."],
    ["What minor inconvenience could be your villain origin story?","My charger only works at a 47-degree angle.","Someone stood up before the plane reached the gate.","The one cart with a broken wheel at Trader Joe's."],
    ["What would your FBI agent be most concerned about?","The 200 tabs I refuse to close.","My strangely specific Wikipedia rabbit holes.","How often I look up restaurant menus."],
    ["What is your most irrational personal beef?","Automatic faucets that never detect my hands.","People who reply 'k' to a paragraph.","The word moist."],
    ["What is the worst possible job for you?","A librarian in a strict silence-only library.","The person who wakes up people at 4 AM.","Professional gift wrapper."],
    ["What would your personal warning label say?","May turn an innocent conversation into a 40-minute tangent.","Do not engage before first coffee.","Excessive use of the word literally."],
    ["What would be your suspiciously specific superpower?","Knowing when the microwave has one second left.","Picking the checkout line that moves slowest.","Finding the best booth in every restaurant."],
    ["What would be your completely useless college major?","Advanced Group Chat Studies","The History of Being Late","Applied Snack Selection"],
    ["What's the most dramatic thing you could say while ordering coffee?","Make it strong. I have enemies.","Whatever you think I deserve.","This is my last chance."],
    ["What would be your absolutely terrible business idea?","A subscription box of single socks.","A social network only for people who hate social media.","A restaurant that only sells the crust."],
  ],
  // ♫ pop_culture.mp3 — Pop culture & entertainment
  [
    ["What celebrity would you trust least to plan your birthday party?","Anyone who has ever said 'it's giving' unironically.","Whoever is currently on a press tour. It becomes a promo event.","A reality star. Someone is leaving in tears."],
    ["What fictional character would be your worst roommate?","Gollum. Imagine sharing a bathroom.","Gossip Girl. I need some privacy.","Homer Simpson. Goodbye, groceries."],
    ["Which reality show would you immediately get eliminated from?","Survivor. I would eat all the rice on day one.","The Great British Bake Off. Raw in the middle, every time.","Love Island. I'd fall asleep during the drama."],
    ["What would be the title of your Netflix documentary?","Unfortunately, There Are Screenshots","The Group Chat Was Leaked","I Can Explain, But I'd Rather Not"],
    ["What celebrity feud would you insert yourself into?","Any feud that is being fought entirely through Instagram stories.","Whichever one started over a seating chart.","The one where both sides are posting lyrics as subtweets."],
    ["What movie would be significantly improved by adding you to the cast?","Titanic. I would have made room on the door.","Jaws. I'd just suggest not going in the water.","Home Alone. I'd have answered the phone."],
    ["What fictional world would you last exactly ten minutes in?","The Hunger Games. No survival skills.","Jurassic Park. I'm too curious.","The Office. The awkwardness would end me."],
    ["What is the one thing you would never let a celebrity see in your phone?","My notes app grocery lists.","The screenshots I forgot to delete.","My alarm names."],
    ["What would your fake band be called?","Wi-Fi Password Incorrect","The Unsent Drafts","Minor Inconvenience"],
    ["What would you be immediately disqualified for on a game show?","Accidentally pressing the buzzer with my elbow.","Arguing with the host about the rules.","Eating the prop food."],
  ],
  // ☻ internet_history.log — Chronically online
  [
    ["What would you become accidentally famous on TikTok for?","A 17-minute rant about airport etiquette.","Falling asleep in the background of a celebrity livestream.","A very committed impression of my GPS."],
    ["What internet trend deserves to be permanently deleted?","Pretending to cry in the car for content.","Every 'tell me without telling me' video.","Pranks where the prank is just being loud."],
    ["What would your controversial Reddit post be about?","AITA for bringing a charcuterie board to a funeral?","Cereal is a soup and I will not be taking questions.","My roommate labels the ice cubes."],
    ["What would be your fake influencer niche?","Unnecessarily dramatic grocery hauls.","Ranking hotel lobby chairs.","Reviewing the vibes of parking lots."],
    ["What would your notes app apology say?","I'm sorry you were offended by my honesty.","I have taken time to reflect (on my vacation).","To my fans: my account was hacked."],
    ["What's the most unhinged thing you would put in your LinkedIn bio?","Proficient in pretending to understand Excel.","Open to work, closed to morning meetings.","Thought leader in leaving early."],
    ["What is something you would have difficulty explaining to someone from 1950?","My screen time report.","Paying $7 to watch a stranger play video games.","Why I texted someone who was in the next room."],
    ["What's your most absurd reason for leaving a group chat?","Someone used a GIF from the wrong season.","They switched the chat theme to beige.","Nobody appreciated my pun."],
    ["What would your most dramatic away message say?","Unavailable. Processing a minor inconvenience.","BRB, reinventing my entire personality.","Do not disturb unless there are snacks."],
    ["What would you do if you woke up with a billion followers?","Put my phone in airplane mode.","Post a picture of my breakfast and vanish.","Ask everyone to help name my plant."],
  ],
  // ? hypothetical.exe — Absurd hypotheticals
  [
    ["You've been banned from an IKEA. What did you do?","Rearranged the display apartment to my liking.","Started reviewing the meatballs like a food critic.","Told shoppers I lived in the showroom."],
    ["You become president for one day. What's your first executive order?","Ban meetings before 10 AM.","Every movie theater gets unlimited popcorn refills.","Make every weekend a three-day weekend."],
    ["Aliens demand one object that represents humanity. What do you give them?","A tangled pair of wired earbuds.","A TV remote with the batteries taped in.","One of those 'Live Laugh Love' signs."],
    ["You're starting a cult. What is it centered around?","The belief that brunch is a sacrament.","Worshipping the one good parking spot.","Never answering unknown numbers."],
    ["You have to rename yourself after a household object. What do you choose?","Spatula. Versatile and a little aggressive.","Lamp. Bright, but only when switched on.","Junk Drawer. You don't want to know."],
    ["You have to invent a conspiracy theory that people might actually believe. What is it?","Birds charge their batteries on power lines.","Every Starbucks is secretly the same Starbucks.","Printers can sense when you're in a rush."],
    ["You've been removed from a luxury hotel. What happened?","Tried to take the decorative pillows home.","Asked room service to rate my outfit.","Got lost looking for the ice machine."],
    ["Your villain headquarters needs a disguise. What does it look like?","A cute little stationery store.","An extremely organized laundromat.","A suspiciously quiet brunch spot."],
    ["You get to make one thing illegal. What is it?","The phrase 'quick call' followed by a calendar invite.","Spoilers in video thumbnails.","Jeans with fake pockets."],
    ["You get your own very niche podcast. What's it called?","This Could Have Been a Text","Sorry, One More Thing","Overthinking at the Checkout"],
  ],
];

export const prompts: readonly Prompt[] = byCategory.flat();
export const promptCategory: readonly number[] = byCategory.flatMap((list, c) => list.map(() => c));
/** Index ranges for each category within `prompts`. */
export const categoryPrompts: readonly number[][] = byCategory.map((list, c) =>
  list.map((_, i) => byCategory.slice(0, c).reduce((n, l) => n + l.length, 0) + i)
);
