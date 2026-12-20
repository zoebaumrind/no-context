import assert from "node:assert/strict";
import { act,makePlayer,makeRoom,joinRoom,view } from "../lib/game";
import { decoyNames } from "../lib/prompts";
for(const n of [2,3,8]){
 const ps=Array.from({length:n},(_,i)=>makePlayer("buddy"+i,"✿",""));
 const r=makeRoom("ABC123",ps[0]);for(const p of ps.slice(1))joinRoom(r,p);
 assert.throws(()=>act(r,ps[1],{action:"start"}));
 act(r,ps[0],{action:"start"});
 for(let round=1;round<=5;round++){
  assert.equal(r.round,round);
  for(const p of ps){act(r,p,{action:"submit",round,answer:"Answer from "+p.name});if(r.phase==="write")assert.equal(view(r,ps[0]).entries.length,0)}
  assert.equal(r.phase,"vote");assert.equal(r.current!.entries.length,n===2?5:n);
  for(const p of ps){
   const v=view(r,p); assert(!JSON.stringify(v).includes(p.token));assert(v.entries.every(e=>!("author" in e)));assert.equal(v.entries.length,n===2?4:n-1);
   const guesses=Object.fromEntries(r.current!.entries.filter(e=>e.author!==p.id&&!e.author.startsWith("ghost")).map(e=>[e.id,e.author]));
   act(r,p,{action:"vote",round,guesses});
  }
  assert.equal(r.phase,"reveal");
  assert.equal(view(r,ps[0]).entries.length,n===2?5:n);
  assert.equal(ps[0].score,round*(n-1));
  act(r,ps[0],{action:"next"});
 }
 assert.equal(r.phase,"finish");assert.equal(ps[0].score,5*(n-1));
 act(r,ps[0],{action:"restart"});assert.equal(r.phase,"lobby");assert(ps.every(p=>p.score===0));
 console.log("PASS: five full rounds, privacy and scoring,",n,"players");
}
{
 // Two-player decoys get believable, unique screen names that never clash with a real player.
 const a=makePlayer("jess.xo","✿",""),b=makePlayer("maya","★","");
 const r=makeRoom("XYZ789",a);joinRoom(r,b);
 assert.equal(view(r,a).ghosts.length,0); // decoys are picked when the game starts
 act(r,a,{action:"start"});
 const g=view(r,a).ghosts;
 assert.equal(g.length,3);assert.equal(new Set(g.map(x=>x.name)).size,3);
 assert(g.every(x=>x.name!=="jess.xo"&&x.name!=="maya"&&x.avatar));
 console.log("PASS: two-player decoys",g.map(x=>x.name).join(", "));
}
{
 // Decoys copy the real players' naming style.
 const r=makeRoom("DAD123",makePlayer("Mark","✿",""));joinRoom(r,makePlayer("Zoe","★",""));act(r,r.players[0],{action:"start"});
 const g=view(r,r.players[0]).ghosts.map(x=>x.name);
 assert(g.every(n=>/^[A-Z][a-z]+$/.test(n)),"plain capitalized names: "+g);
 const r2=makeRoom("SCR123",makePlayer("sk8r_boi","✿",""));joinRoom(r2,makePlayer("xx.zoe.xx","★",""));act(r2,r2.players[0],{action:"start"});
 assert(view(r2,r2.players[0]).ghosts.every(x=>decoyNames.includes(x.name)),"screen-name style");
 console.log("PASS: decoys match naming style",g.join(", "));
}
