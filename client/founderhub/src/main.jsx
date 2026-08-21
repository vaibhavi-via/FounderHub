import React,{useEffect,useState} from "react";
import {createRoot} from "react-dom/client";
import axios from "axios";
import "./style.css";

const API="http://localhost:8000/api";

function App(){
 const [idea,setIdea]=useState("AI-powered learning assistant for diploma students");
 const [analysis,setAnalysis]=useState(null),[cases,setCases]=useState([]),[docs,setDocs]=useState([]),[loading,setLoading]=useState(false);
 useEffect(()=>{axios.get(API+"/cases/").then(r=>setCases(r.data)).catch(()=>{});axios.get(API+"/documents/").then(r=>setDocs(r.data)).catch(()=>{});},[]);
 const analyze=async()=>{setLoading(true);try{setAnalysis((await axios.post(API+"/ai/idea-analysis",{idea})).data)}catch(e){alert("Start the FastAPI backend first.")}finally{setLoading(false)}};
 return <div className="app">
  <aside><h1>FounderHub</h1><p className="muted">Your guided startup journey</p><nav><a>Dashboard</a><a>My Startup</a><a>Roadmap</a><a>Founder Experiences</a><a>Documentation</a></nav></aside>
  <main><header><div><p className="eyebrow">FOUNDER DASHBOARD</p><h2>Turn your idea into action.</h2></div><span className="pill">Validation Stage</span></header>
   <section className="hero card"><div><p className="eyebrow">YOUR STARTUP</p><h3>EduMate AI</h3><p>AI-powered learning assistant for diploma students</p><div className="progress"><span style={{width:"42%"}}/></div><small>42% journey completed</small></div><div className="next"><span>🎯 NEXT ACTION</span><strong>Interview 20 target users</strong><p>Validate the problem before building more features.</p><button onClick={analyze}>Analyze My Idea</button></div></section>
   <section className="grid"><div className="card"><h3>🤖 AI Idea Validation</h3><textarea value={idea} onChange={e=>setIdea(e.target.value)}/><button onClick={analyze}>{loading?"Analyzing...":"Analyze with AI"}</button>{analysis&&<div className="analysis"><div className="score">{analysis.overall_score}<small>/100</small></div><p>{analysis.summary}</p><div className="scores"><b>Problem {analysis.problem_strength}/10</b><b>Market {analysis.market_potential}/10</b><b>Feasibility {analysis.feasibility}/10</b></div><h4>Next actions</h4><ol>{analysis.next_actions.map((x,i)=><li key={i}>{x}</li>)}</ol></div>}</div>
   <div className="card"><h3>📋 Roadmap</h3>{["Validate problem","Interview users","Analyze feedback","Build MVP","Get first users"].map((x,i)=><div className="task" key={x}><span>{i<2?"✓":"○"}</span>{x}<em>{i<2?"Done":i===2?"Next":""}</em></div>)}</div></section>
   <section><div className="section-title"><h3>📚 Learn from other founders</h3><span>{cases.length} experiences</span></div><div className="cards">{cases.map(c=><article className="case card" key={c.id}><small>{c.industry} · {c.stage}</small><h4>{c.title}</h4><p><b>Action:</b> {c.action}</p><p><b>Result:</b> {c.result}</p><p><b>Learning:</b> {c.learning}</p><strong>Next: {c.next_action}</strong></article>)}</div></section>
   <section><div className="section-title"><h3>📑 Documentation guidance</h3><span>Stage-based</span></div><div className="cards">{docs.map(d=><article className="case card" key={d.id}><small>{d.stage}</small><h4>{d.name}</h4><p>{d.purpose}</p><p><b>What you need:</b> {d.requirements}</p><button className="secondary">View guide</button></article>)}</div></section>
  </main>
 </div>
}
createRoot(document.getElementById("root")).render(<App/>);
