
const sentences=[
"Pass me the ruler, please.",
"Thank you. You're welcome.",
"I'm sorry. It's okay.",
"Can I go to the toilet, please?",
"Here you are.",
"My name is _____.",
"I am seven.",
"My favourite colour is purple.",
"I love pizza.",
"This is my desk.",
"No, this is not my chair.",
"I am a girl / I am a boy."
];
const teams=[
{name:"Red",emoji:"🚗"},
{name:"Blue",emoji:"🚙"},
{name:"Green",emoji:"🚕"},
{name:"Yellow",emoji:"🚓"},
{name:"Purple",emoji:"🚘"}
];
let round=0,pos=[0,0,0,0,0];
const track=document.getElementById("track"),controls=document.getElementById("controls");
teams.forEach((t,i)=>{
 let lane=document.createElement("div");lane.className="lane";
 lane.innerHTML=`<div class="label">${t.name}</div><div class="car" id="c${i}">${t.emoji}</div>`;
 track.appendChild(lane);
 let b=document.createElement("button");b.textContent="Move "+t.name;
 b.onclick=()=>{pos[i]+=60;document.getElementById("c"+i).style.left=pos[i]+"px";};
 controls.appendChild(b);
});
function show(){document.getElementById("round").textContent=`Round ${round+1} / ${sentences.length}`;document.getElementById("sentence").textContent=sentences[round];}
function nextRound(){if(round<sentences.length-1){round++;show();}else alert("Game Finished!");}
function resetGame(){round=0;pos=[0,0,0,0,0];teams.forEach((_,i)=>document.getElementById("c"+i).style.left="0px");show();}
show();
