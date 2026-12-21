import { prompts, promptCategory, categoryPrompts, categories, decoyNames, decoyFirstNames, decoyStatuses } from "./prompts";
export type Player={id:string,token:string,name:string,avatar:string,status:string,score:number};
type Entry={id:string,author:string,text:string};
type Round={prompt:number,answers:Record<string,string>,entries:Entry[],votes:Record<string,Record<string,string>>,points:Record<string,number>,fooled?:Record<string,number>};
/** Per-game totals for the end-of-game awards. right = correct guesses, fooled = buddies who guessed wrong about you, known = buddies who guessed you right. */
export type Stats={right:number,fooled:number,known:number};
export type Decoy={name:string,avatar:string,status:string};
export type Room={code:string,host:string,players:Player[],phase:"lobby"|"write"|"vote"|"reveal"|"finish",round:number,prompts:number[],current:Round|null,salt?:string,game?:number,decoys?:Decoy[],phaseAt?:number,stats?:Record<string,Stats>};
/** Seconds before the host (or, later, anyone) can skip a round that someone has stopped answering. */
export const SKIP_HOST=20,SKIP_ANYONE=60;
export const avatars=["✿","★","☻","♥","☾","♫","✦","♞"];
// Fallback for rooms created before decoys got random screen names.
export const ghostNames=["deleted_user","unknown.exe","404notfound"];
const rand=(n:number)=>crypto.getRandomValues(new Uint32Array(1))[0]%n;
// Three believable decoy buddies per game, never sharing a name with a real player.
// Each decoy copies the naming style of one of the real players, so if your dad signs
// on as "Mark", the decoys look like "Jen" and "Steve", not "sk8rgrl04".
const LETTERS="ABCDEFGHJKLMNPRSTW";
const root=(n:string)=>n.toLowerCase().replace(/[^a-z]/g,"").slice(0,4);
function take(list:string[],used:Set<string>){while(list.length){const n=list.pop()!;if(!used.has(root(n))){used.add(root(n));return n}}}
function styleLike(model:string,pools:{first:string[],handle:string[],used:Set<string>}):string{
 const words=model.trim().split(/\s+/);
 const plain=words.length<=2&&words.every(w=>/^[\p{L}'-]+$/u.test(w));
 if(!plain)return take(pools.handle,pools.used)??take(pools.first,pools.used)!;
 let n=take(pools.first,pools.used)??take(pools.handle,pools.used)!;
 if(model===model.toUpperCase()&&model!==model.toLowerCase())n=n.toUpperCase();
 else if(/^\p{Lu}/u.test(model))n=n.charAt(0).toUpperCase()+n.slice(1);
 if(words.length===2){const i=LETTERS[rand(LETTERS.length)];n+=" "+(words[1].length===1||/^\p{Lu}$/u.test(words[1].charAt(0))?i:i.toLowerCase())}
 return n;
}
export function pickDecoys(players:Player[]):Decoy[]{
 const taken=new Set(players.map(p=>p.name.toLowerCase().split(/\s+/)[0]));
 const pools={used:new Set(players.map(p=>root(p.name))),first:shuffle(decoyFirstNames.filter(n=>!taken.has(n))),handle:shuffle(decoyNames.filter(n=>!taken.has(n)))};
 const models=shuffle(players.map(p=>p.name));const mine=new Set(players.map(p=>p.avatar));const icons=[...shuffle(avatars.filter(x=>!mine.has(x))),...shuffle(avatars)];const statuses=shuffle(decoyStatuses);
 const away=players.some(p=>p.status);
 return [0,1,2].map(i=>({name:styleLike(models[i%models.length],pools),avatar:icons[i],status:away?statuses[i]:""}));
}
export const decoysOf=(r:Room):Decoy[]=>r.decoys??ghostNames.map(name=>({name,avatar:"♱",status:""}));
// Phones auto-capitalize the first letter about half the time; match that so decoys blend in.
const typed=(t:string)=>rand(2)?t.charAt(0).toUpperCase()+t.slice(1):t;
export function shuffle<T>(a:T[]):T[]{const b=[...a];for(let i=b.length-1;i>0;i--){const j=crypto.getRandomValues(new Uint32Array(1))[0]%(i+1);[b[i],b[j]]=[b[j],b[i]]}return b}
// Each game gets one prompt from every category plus one wildcard, in random order.
export function pickPrompts():number[]{const chosen=categoryPrompts.map(list=>shuffle(list)[0]);const rest=shuffle(prompts.map((_,i)=>i).filter(i=>!chosen.includes(i)));return shuffle([...chosen,rest[0]])}
export function makePlayer(name:string,avatar:string,status:string):Player{
 name=String(name??"").trim();if(!name||name.length>22)throw Error("Choose a screen name of 1–22 characters.");
 return{id:crypto.randomUUID(),token:crypto.randomUUID(),name,avatar:avatars.includes(avatar)?avatar:avatars[0],status:String(status??"").trim().slice(0,80),score:0}
}
export function makeRoom(code:string,p:Player):Room{return{code,host:p.id,players:[p],phase:"lobby",round:0,prompts:pickPrompts(),current:null,salt:crypto.randomUUID(),game:0}}
export function joinRoom(r:Room,p:Player){if(r.phase!=="lobby")throw Error("This game has already started.");if(r.players.length>=8)throw Error("This room is full.");if(r.players.some(x=>x.name.toLowerCase()===p.name.toLowerCase()))throw Error("That screen name is already taken.");
 // Everyone gets their own buddy icon: if yours is taken, you get a free one.
 const used=new Set(r.players.map(x=>x.avatar));if(used.has(p.avatar))p.avatar=shuffle(avatars.filter(a=>!used.has(a)))[0]??p.avatar;
 r.players.push(p)}
const blankStats=(r:Room)=>Object.fromEntries(r.players.map(p=>[p.id,{right:0,fooled:0,known:0}]));
function setPhase(r:Room,phase:Room["phase"]){r.phase=phase;r.phaseAt=Date.now()}
function startRound(r:Room){r.round++;setPhase(r,"write");r.current={prompt:r.prompts[r.round-1],answers:{},entries:[],votes:{},points:{}}}
// Entry ids are derived from a secret per-room salt, so every server instance that
// builds the voting list for a round produces the same ids (authors stay hidden).
function entryId(r:Room,author:string){const t=(r.salt??r.code)+"|"+(r.game??0)+"|"+r.round+"|"+author;let h1=0x811c9dc5,h2=0x1b873593;for(let i=0;i<t.length;i++){const ch=t.charCodeAt(i);h1=Math.imul(h1^ch,16777619);h2=Math.imul(h2^ch,2246822519)}return (h1>>>0).toString(16).padStart(8,"0")+(h2>>>0).toString(16).padStart(8,"0")}
function toVote(r:Room){
 const c=r.current!;const entries=Object.entries(c.answers).map(([author,text])=>({id:entryId(r,author),author,text}));
 if(r.players.length===2)shuffle(prompts[c.prompt].slice(1)).slice(0,3).forEach((text,i)=>entries.push({id:entryId(r,"ghost"+i),author:"ghost"+i,text:typed(text)}));
 c.entries=shuffle(entries);setPhase(r,"vote");
 // If a round was skipped, anyone with no buddy answers to guess has nothing to do.
 for(const p of r.players)if(!c.entries.some(e=>e.author!==p.id&&!e.author.startsWith("ghost")))c.votes[p.id]??={};
 if(Object.keys(c.votes).length===r.players.length)reveal(r);
}
// 1 point for every correct guess, plus 1 point for every buddy who guessed wrong about your answer.
function reveal(r:Room){
 const c=r.current!;r.stats??=blankStats(r);const st=(id:string)=>r.stats![id]??={right:0,fooled:0,known:0};
 const guessed:Record<string,number>={},fooled:Record<string,number>={};
 for(const e of c.entries){
  if(e.author.startsWith("ghost")||!r.players.some(p=>p.id===e.author))continue;
  for(const [voter,v] of Object.entries(c.votes)){
   if(voter===e.author||!Object.keys(v).length)continue;
   if(v[e.id]===e.author){guessed[voter]=(guessed[voter]??0)+1;st(voter).right++;st(e.author).known++}
   else{fooled[e.author]=(fooled[e.author]??0)+1;st(e.author).fooled++}
  }
 }
 for(const p of r.players){c.points[p.id]=(guessed[p.id]??0)+(fooled[p.id]??0);p.score+=c.points[p.id]}
 c.fooled=fooled;setPhase(r,"reveal");
}
const waited=(r:Room)=>(Date.now()-(r.phaseAt??0))/1000;
export function act(r:Room,p:Player,a:any){
 if(a.action==="leave"){if(r.phase!=="lobby")throw Error("You can sign off after the game.");r.players=r.players.filter(x=>x.id!==p.id);if(p.id===r.host)r.host=r.players[0]?.id??"";return}
 if(a.action==="start"){if(p.id!==r.host||r.phase!=="lobby")throw Error("Only the host can start.");if(r.players.length<2)throw Error("Invite at least one friend.");r.decoys=r.players.length===2?pickDecoys(r.players):[];r.stats=blankStats(r);startRound(r);return}
 if(a.action==="next"){if(r.phase!=="reveal"||(p.id!==r.host&&waited(r)<SKIP_ANYONE))throw Error("Wait for the host.");if(r.round===5)r.phase="finish";else startRound(r);return}
 if(a.action==="restart"){if(p.id!==r.host||r.phase!=="finish")throw Error("Wait for the host.");r.players.forEach(x=>x.score=0);r.round=0;r.prompts=pickPrompts();r.current=null;r.phase="lobby";r.game=(r.game??0)+1;r.stats={};return}
 if(a.round!==r.round)throw Error("This round has already ended.");
 const c=r.current!;
 if(a.action==="skip"){
  if(r.phase!=="write"&&r.phase!=="vote")throw Error("Nothing to skip.");
  const w=waited(r);if(w<(p.id===r.host?SKIP_HOST:SKIP_ANYONE))throw Error("Give your buddies a little more time.");
  if(r.phase==="write"){if(!Object.keys(c.answers).length)throw Error("Nobody has answered yet.");toVote(r)}else reveal(r);return}
 if(a.action==="submit"){if(r.phase!=="write")throw Error("Answers are closed.");if(c.answers[p.id])throw Error("You already sent your message.");const answer=String(a.answer??"").trim();if(!answer||answer.length>220)throw Error("Write an answer of 1–220 characters.");c.answers[p.id]=answer;if(Object.keys(c.answers).length===r.players.length)toVote(r);return}
 if(a.action==="vote"){if(r.phase!=="vote")throw Error("Voting is closed.");if(c.votes[p.id])throw Error("You already voted.");const v=a.guesses;if(!v||typeof v!=="object"||Array.isArray(v))throw Error("Choose your guesses.");
 const otherEntries=c.entries.filter(e=>e.author!==p.id);const otherPlayers=r.players.filter(x=>x.id!==p.id);if(r.players.length===2){const keys=Object.keys(v);if(keys.length!==1||!otherEntries.some(e=>e.id===keys[0])||v[keys[0]]!==otherPlayers[0].id)throw Error("Choose one answer.");}
 else {if(Object.keys(v).length!==otherEntries.length||!otherEntries.every(e=>otherPlayers.some(x=>x.id===v[e.id]))||new Set(Object.values(v)).size!==otherEntries.length)throw Error("Match each answer to a different buddy.")}
 c.votes[p.id]=v;if(r.players.every(x=>c.votes[x.id]))reveal(r);return}
 throw Error("Unknown action.");
}
export function view(r:Room,p:Player){
 const c=r.current;const show=r.phase==="reveal"||r.phase==="finish";
 return {code:r.code,host:r.host,me:p.id,players:r.players.map(({token,...x})=>x),phase:r.phase,round:r.round,ghosts:r.players.length===2&&r.phase!=="lobby"?decoysOf(r):[],prompt:c?prompts[c.prompt][0]:null,category:c?categories[promptCategory[c.prompt]]:null,submitted:c?Object.keys(c.answers):[],voted:c?Object.keys(c.votes):[],ownAnswer:c?.answers[p.id]??"",entries:c&&r.phase!=="write"?c.entries.filter(e=>show||e.author!==p.id).map(e=>show?e:{id:e.id,text:e.text}):[],myVotes:c?.votes[p.id]??{},points:show?c?.points??{}:{},fooled:show?c?.fooled??{}:{},votes:show?c?.votes??{}:{},stats:r.phase==="finish"?r.stats??{}:{},phaseAt:r.phaseAt??0,now:Date.now(),skipHost:SKIP_HOST,skipAnyone:SKIP_ANYONE,totalRounds:5}
}
