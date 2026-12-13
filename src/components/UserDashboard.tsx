import { useEffect, useMemo, useState } from "react";
import { Activity, Award, BookOpen, CheckCircle2, CircleAlert, Compass, ShieldCheck, Trash2, Wallet } from "lucide-react";

type PointEvent={id:string;key:string;label:string;points:number;earnedAt:string;category:"Learning"|"Safety"};
const STORAGE="qryntex.user-dashboard.v1";
const tasks=[
 {key:"guide",label:"Read the Qryntex user guide",detail:"Understand the platform, its sections and how to use it.",points:5,category:"Learning" as const},
 {key:"faq",label:"Review the frequently asked questions",detail:"Learn what is live, what is experimental and where to find help.",points:2,category:"Learning" as const},
 {key:"security",label:"Complete the wallet safety checklist",detail:"Review approvals, signatures, network checks and key safety.",points:5,category:"Safety" as const},
 {key:"testnet",label:"Understand testnet versus mainnet",detail:"Learn why Base Sepolia assets have no intended monetary value.",points:5,category:"Safety" as const}
];
export default function UserDashboard(){
 const [events,setEvents]=useState<PointEvent[]>(()=>{try{const raw=localStorage.getItem(STORAGE);return raw?JSON.parse(raw) as PointEvent[]:[]}catch{return[]}});
 const [notice,setNotice]=useState("");
 useEffect(()=>{try{localStorage.setItem(STORAGE,JSON.stringify(events));setNotice("")}catch{setNotice("Browser storage is unavailable. Your points may not persist; export is not yet available.")}},[events]);
 const total=useMemo(()=>events.reduce((sum,event)=>sum+event.points,0),[events]);
 const completed=new Set(events.map(event=>event.key));
 const add=(task:typeof tasks[number])=>{if(completed.has(task.key))return;setEvents(old=>[...old,{id:task.key,key:task.key,label:task.label,points:task.points,earnedAt:new Date().toISOString(),category:task.category},...old]);};
 const reset=()=>{if(window.confirm("Clear this device's Qryntex learning-points history? This cannot be undone.")){setEvents([])}};
 return <div className="guide-stack user-dashboard">
  <section className="guide-hero"><div><span className="overline">YOUR QRYNTEX SPACE</span><h2>Your Web3 activity, learning and contributions.</h2><p>A personal overview for your Qryntex learning progress and future product activity. This early dashboard stores its points locally in this browser.</p></div><div className="guide-status"><span>LEARNING POINTS</span><b>{total}</b><span>RECORDED ACTIVITIES</span><b>{events.length}</b></div></section>
  <div className="metric-grid">
   <article className="metric-card"><Award/><span>Learning points</span><strong>{total}</strong><small>Non-transferable · no monetary value</small></article>
   <article className="metric-card"><BookOpen/><span>Learning tasks</span><strong>{events.filter(x=>x.category==="Learning").length}/2</strong><small>Completed in this browser</small></article>
   <article className="metric-card"><ShieldCheck/><span>Safety tasks</span><strong>{events.filter(x=>x.category==="Safety").length}/2</strong><small>Completed in this browser</small></article>
   <article className="metric-card"><Activity/><span>On-chain activity</span><strong>Not scored</strong><small>No live points integration yet</small></article>
  </div>
  <section className="panel"><div className="panel-head"><div><span className="overline">GET STARTED</span><h2>Your onboarding checklist</h2><p>Complete these short learning activities to understand Qryntex and use Web3 tools more safely.</p></div><Compass size={20}/></div><div className="dashboard-task-list">{tasks.map(task=><article className="dashboard-task" key={task.key}><div className="dashboard-task-icon">{completed.has(task.key)?<CheckCircle2/>:<BookOpen/>}</div><div className="dashboard-task-copy"><b>{task.label}</b><p>{task.detail}</p><small>{task.category} · {task.points} points · one-time</small></div><button className={completed.has(task.key)?"secondary-button":"primary-button"} disabled={completed.has(task.key)} onClick={()=>add(task)}>{completed.has(task.key)?"Completed":"Mark complete"}</button></article>)}</div></section>
  <section className="panel"><div className="panel-head"><div><span className="overline">POINTS & REPUTATION</span><h2>How the system works</h2><p>These are learning acknowledgements, not a token or financial incentive.</p></div><Award size={20}/></div><ul className="guide-list"><li>Points are awarded only for the four listed onboarding tasks and only once per browser profile.</li><li>Points are stored in local browser storage. Clearing site data or changing devices may remove or reset them.</li><li>Points cannot be transferred, sold, redeemed, withdrawn, exchanged for QRYN or converted into money.</li><li>Wallet balance, transaction value, trading volume, token holdings and referrals do not earn points.</li><li>Research, governance, community and on-chain contribution scoring are not active. They will require transparent rules, moderation, anti-spam controls and privacy review before launch.</li><li>Completing a checklist is self-attested. It does not prove identity, expertise, eligibility, a transaction or an independently verified contribution.</li></ul></section>
  <section className="panel"><div className="panel-head"><div><span className="overline">YOUR ACTIVITY LEDGER</span><h2>Completed activities</h2><p>Only learning and safety checklist completions are recorded at this stage.</p></div><Activity size={20}/></div>{events.length?<><div className="dashboard-ledger">{events.map(event=><article key={event.id}><CheckCircle2/><div><b>{event.label}</b><small>{event.category} · {new Date(event.earnedAt).toLocaleString()}</small></div><strong>+{event.points}</strong></article>)}</div><button className="secondary-button" onClick={reset}><Trash2 size={14}/> Clear local history</button></>:<p className="empty-state">No activities completed yet. Start with the onboarding checklist above.</p>}{notice&&<p className="table-note">{notice}</p>}</section>
  <div className="callout warning"><CircleAlert/><div><b>Early feature notice</b><span>This is a local learning-points prototype, not a live account-wide rewards or reputation system. Qryntex's Cloudflare Worker/D1 backend is not activated for public user profiles or synchronized points. Do not treat these points as QRYN, tokens, rewards, eligibility or future airdrop qualification.</span></div></div>
 </div>;
}
