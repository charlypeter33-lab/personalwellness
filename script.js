const DAILY=[
["org","Spend 15 minutes organizing my space or preparing for tomorrow","Daily action"],
["sleep","Get 7–9 hours of sleep",""],
["water","Drink water and choose balanced meals",""],
["grat","Notice positive moments and practice gratitude",""],
["out","Spend time outside",""]];
const WEEKLY=[
["gwrite","Write down three things I’m grateful for",1],
["recharge","Make time to recharge",1],
["work","Schedule three workouts",3],
["reach","Reach out to one person I care about",1],
["budget","Review my budget",1],
["career","Spend one hour exploring career or internship opportunities",1]];
const AREAS=[
["Emotional wellness",["Manage stress in healthy ways, such as music, journaling, or walking.","Take a break when work or school feels overwhelming.","Recognize my accomplishments and practice self-compassion."],"Write down three things I’m grateful for and make time to recharge."],
["Spiritual wellness",["Reflect on my personal values, beliefs, and purpose.","Practice gratitude and notice positive moments.","Spend time outdoors and make choices that reflect who I want to become."],"Write down three things I’m grateful for and make time to recharge."],
["Physical wellness",["Exercise at least three times each week.","Aim for 7–9 hours of sleep and a consistent routine.","Drink water and choose balanced meals when possible."],"Schedule three workouts and reach out to at least one person I care about."],
["Social wellness",["Make time to connect with family and friends.","Stay in touch with classmates and build relationships through group work.","Attend campus activities when my schedule allows."],"Schedule three workouts and reach out to at least one person I care about."],
["Financial wellness",["Follow a weekly and monthly budget.","Build savings and work toward paying off my credit card.","Set aside money from each paycheck and limit unnecessary spending."],"Review my budget and spend one hour exploring career or internship opportunities."],
["Occupational wellness",["Continue developing leadership and customer-service skills at work.","Explore internships and career opportunities.","Balance work responsibilities with school and personal time."],"Review my budget and spend one hour exploring career or internship opportunities."],
["Intellectual wellness",["Stay organized with assignments, deadlines, and study time.","Learn about topics that interest me beyond class.","Ask questions, participate, and develop useful new skills."],"Spend 15 minutes organizing my space or preparing for the next day (daily)."],
["Environmental wellness",["Keep my bedroom and study space clean and organized.","Spend time outside and enjoy nature.","Reduce waste, recycle when possible, and choose positive spaces."],"Spend 15 minutes organizing my space or preparing for the next day (daily)."]];
const DAYS=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const $=s=>document.querySelector(s);
const now=new Date(), ti=(now.getDay()+6)%7;
const mon=new Date(now.getFullYear(),now.getMonth(),now.getDate()-ti);
const key=mon.getFullYear()+"-"+(mon.getMonth()+1)+"-"+mon.getDate();
const fmt=d=>d.toLocaleDateString(undefined,{month:"short",day:"numeric"});
const sun=new Date(mon);sun.setDate(mon.getDate()+6);
$("#range").textContent=fmt(mon)+" – "+fmt(sun);
let st={d:{},w:{}};
try{const r=JSON.parse(localStorage.getItem("wellness:"+key)||"null");if(r&&r.d&&r.w)st=r}catch(e){}
function save(){try{localStorage.setItem("wellness:"+key,JSON.stringify(st))}catch(e){}}
function build(){
 $("#head").innerHTML="<th>Goal</th>"+DAYS.map((d,i)=>`<th class="${i==ti?"today":""}">${d}${i==ti?"<span class='small'>today</span>":""}</th>`).join("");
 $("#daily").innerHTML=DAILY.map(([id,t,s])=>`<tr><td>${t}${s?`<span class="small">${s}</span>`:""}</td>`+DAYS.map((d,i)=>`<td><input type="checkbox" data-d="${id}" data-i="${i}" aria-label="${t}, ${d}" ${(st.d[id]||[])[i]?"checked":""} ${i>ti?"disabled":""}></td>`).join("")+"</tr>").join("");
 $("#weekly").innerHTML=WEEKLY.map(([id,t,n])=>{const v=st.w[id]||[];const c=v.filter(Boolean).length;
  const b=Array.from({length:n},(_,i)=>`<input type="checkbox" data-w="${id}" data-i="${i}" aria-label="${t}${n>1?", workout "+(i+1):""}" ${v[i]?"checked":""}>`).join("");
  return `<div class="goal ${c==n?"done":""}"><div><b>${t}</b>${n>1?`<span class="small">${c} of ${n} done</span><div class="boxes">${b}</div>`:`<div class="boxes">${b}</div>`}</div></div>`}).join("");
 $("#areaList").innerHTML=AREAS.map(([n,l,a])=>`<details><summary>${n}</summary><ul>${l.map(x=>`<li>${x}</li>`).join("")}</ul><p>${a}</p></details>`).join("");
 prog();
}
function prog(){
 let tot=DAILY.length*(ti+1),done=0;
 DAILY.forEach(([id])=>{for(let i=0;i<=ti;i++)if((st.d[id]||[])[i])done++});
 WEEKLY.forEach(([id,t,n])=>{tot+=n;done+=(st.w[id]||[]).filter(Boolean).length});
 const p=Math.round(done/tot*100);
 $("#fill").style.width=p+"%";$("#pct").textContent=p+"%";$(".meter").setAttribute("aria-valuenow",p);
}
document.addEventListener("change",e=>{const t=e.target,i=+t.dataset.i;
 if(t.dataset.d){(st.d[t.dataset.d]=st.d[t.dataset.d]||[])[i]=t.checked;save();prog()}
 else if(t.dataset.w){(st.w[t.dataset.w]=st.w[t.dataset.w]||[])[i]=t.checked;save();build()}});
$("#reset").onclick=()=>{$("#confirm").classList.add("on");$("#reset").style.display="none";$("#no").focus()};
$("#no").onclick=()=>{$("#confirm").classList.remove("on");$("#reset").style.display=""};
$("#yes").onclick=()=>{st={d:{},w:{}};save();build();$("#no").click()};
build();
