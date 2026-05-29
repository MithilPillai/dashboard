"use client";
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import KPICards from "./components/KPICards";
import HeatmapSection from "./components/HeatmapSection";
import SLASection from "./components/SLASection";
import TechnicianChart from "./components/TechnicianChart";
import AIInsights from "./components/AIInsights";

export default function Home() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [activePage, setActivePage] = useState("overview");

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    setLoading(true);
    try {
      const res = await fetch("http://127.0.0.1:8000/upload", { method: "POST", body: fd });
      setData(await res.json());
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  // Derived overview data
  const catEntries: [string, number][] = data?.top_categories
    ? Object.entries(data.top_categories).map(([k,v])=>[k,Number(v)]) : [];
  const techEntries: [string, number][] = data?.top_technicians
    ? Object.entries(data.top_technicians).map(([k,v])=>[k,Number(v)]) : [];
  const maxCat = Math.max(...catEntries.map(([,v])=>v), 1);
  const maxTech = Math.max(...techEntries.map(([,v])=>v), 1);
  const totalCat = catEntries.reduce((s,[,v])=>s+v,0)||1;
  const slaPct = data?.total_tickets
    ? (((data.total_tickets - data.sla_breached_tickets)/data.total_tickets)*100).toFixed(1) : "—";
  const CAT_COLORS = ["#4F6EF7","#22C55E","#F59E0B","#F04848","#8B5CF6","#9898A6"];
  const TECH_COLORS = ["#4F6EF7","#22C55E","#F59E0B","#F04848","#8B5CF6"];

  return (
    <div className={darkMode ? "dark" : ""} style={{fontFamily:"var(--font)"}}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      <div style={{display:"flex",minHeight:"100vh",background:"var(--bg)",color:"var(--ink)"}}>

        <Sidebar activePage={activePage} setActivePage={setActivePage} darkMode={darkMode}/>

        <div style={{flex:1,overflow:"auto"}}>
          <Header darkMode={darkMode} setDarkMode={setDarkMode} handleUpload={handleUpload} activePage={activePage}/>

          <div style={{padding:28}}>

            {/* Loading */}
            {loading && (
              <div style={{background:"var(--surface)",border:"1px solid var(--border)",borderRadius:14,padding:"24px 28px",display:"flex",alignItems:"center",gap:16,marginBottom:20}}>
                <div style={{width:24,height:24,border:"2.5px solid var(--accent-mid)",borderTopColor:"var(--accent)",borderRadius:"50%",animation:"spin 0.8s linear infinite",flexShrink:0}}/>
                <div>
                  <div style={{fontSize:14,fontWeight:600,color:"var(--ink)"}}>Analyzing Excel Report…</div>
                  <div style={{fontSize:12.5,color:"var(--ink3)",marginTop:2}}>Running AI-powered diagnostics on your data</div>
                </div>
              </div>
            )}

            {/* Overview */}
            {data && activePage==="overview" && (
              <div>
                {/* Exec banner */}
                <div style={{background:"var(--ink)",borderRadius:14,padding:"24px 28px",marginBottom:24,position:"relative",overflow:"hidden",display:"flex",alignItems:"center",gap:32}}>
                  <div style={{position:"absolute",right:-40,top:-40,width:220,height:220,borderRadius:"50%",background:"rgba(79,110,247,0.15)",pointerEvents:"none"}}/>
                  <div style={{position:"absolute",right:60,bottom:-60,width:160,height:160,borderRadius:"50%",background:"rgba(139,92,246,0.1)",pointerEvents:"none"}}/>
                  <div style={{flex:1,position:"relative"}}>
                    <div style={{fontSize:10,fontWeight:600,letterSpacing:"0.1em",textTransform:"uppercase",color:"rgba(255,255,255,0.4)",marginBottom:8}}>Executive Summary</div>
                    <div style={{fontSize:14,color:"rgba(255,255,255,0.8)",lineHeight:1.7}}>
                      <b style={{color:"#fff"}}>{data.total_tickets}</b> tickets processed.{" "}
                      Avg MTTR <b style={{color:"#fff"}}>{data.average_mttr_hours}h</b>.{" "}
                      SLA breaches <b style={{color:"#fff"}}>{data.sla_breached_tickets}</b>.{" "}
                      Top issue: <b style={{color:"#fff"}}>{Object.keys(data.top_categories)[0]}</b>.
                    </div>
                  </div>
                  <div style={{display:"flex",gap:24,flexShrink:0,position:"relative"}}>
                    {[{num:`${slaPct}%`,label:"SLA Met"},{num:`${data.average_mttr_hours}h`,label:"Avg MTTR"},{num:data.sla_breached_tickets,label:"Breaches"}]
                      .map((s,i)=>(
                        <div key={s.label} style={{display:"flex",alignItems:"stretch",gap:24}}>
                          {i>0&&<div style={{width:1,background:"rgba(255,255,255,0.12)",alignSelf:"stretch"}}/>}
                          <div style={{textAlign:"center"}}>
                            <div style={{fontSize:22,fontWeight:600,color:"#fff",fontFamily:"var(--mono)",lineHeight:1}}>{s.num}</div>
                            <div style={{fontSize:10,fontWeight:500,letterSpacing:"0.06em",textTransform:"uppercase",color:"rgba(255,255,255,0.4)",marginTop:4}}>{s.label}</div>
                          </div>
                        </div>
                    ))}
                  </div>
                </div>

                <KPICards data={data}/>

                {/* Two panels */}
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
                  {/* Technicians */}
                  <div style={{background:"var(--surface)",border:"1px solid var(--border)",borderRadius:14,overflow:"hidden"}}>
                    <div style={{padding:"16px 20px",borderBottom:"1px solid var(--border)",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                      <div>
                        <div style={{fontSize:13,fontWeight:600,color:"var(--ink)"}}>Technician Performance</div>
                        <div style={{fontSize:11.5,color:"var(--ink3)",marginTop:1}}>Resolved tickets this period</div>
                      </div>
                      <span style={{fontSize:11.5,color:"var(--accent)",fontWeight:600,cursor:"pointer"}} onClick={()=>setActivePage("technicians")}>View all →</span>
                    </div>
                    <div style={{padding:"8px 20px 16px"}}>
                      {techEntries.slice(0,5).map(([name,tickets],i)=>(
                        <div key={name} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 0",borderBottom:"1px solid var(--border)"}}>
                          <div style={{width:34,height:34,borderRadius:"50%",background:TECH_COLORS[i%TECH_COLORS.length],display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:700,color:"#fff",flexShrink:0}}>
                            {name.split(" ").map(w=>w[0]).slice(0,2).join("").toUpperCase()}
                          </div>
                          <div style={{flex:1,minWidth:0}}>
                            <div style={{fontSize:13,fontWeight:600,color:"var(--ink)"}}>{name}</div>
                            <div style={{fontSize:11.5,color:"var(--ink3)"}}>{tickets} tickets</div>
                          </div>
                          <div style={{width:80,height:5,background:"var(--bg)",borderRadius:999,overflow:"hidden"}}>
                            <div style={{height:"100%",width:`${Math.round(tickets/maxTech*100)}%`,background:TECH_COLORS[i%TECH_COLORS.length],borderRadius:999}}/>
                          </div>
                          <div style={{fontSize:12,fontWeight:600,color:"var(--ink2)",minWidth:28,textAlign:"right",fontFamily:"var(--mono)"}}>{tickets}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Categories */}
                  <div style={{background:"var(--surface)",border:"1px solid var(--border)",borderRadius:14,overflow:"hidden"}}>
                    <div style={{padding:"16px 20px",borderBottom:"1px solid var(--border)",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                      <div>
                        <div style={{fontSize:13,fontWeight:600,color:"var(--ink)"}}>Issue Categories</div>
                        <div style={{fontSize:11.5,color:"var(--ink3)",marginTop:1}}>Distribution by ticket type</div>
                      </div>
                      <span style={{fontSize:11.5,color:"var(--accent)",fontWeight:600,cursor:"pointer"}}>Details →</span>
                    </div>
                    <div style={{padding:"8px 20px 16px"}}>
                      {catEntries.map(([label,count],i)=>{
                        const pct=((count/totalCat)*100).toFixed(1);
                        const color=CAT_COLORS[i%CAT_COLORS.length];
                        return(
                          <div key={String(label)} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 0",borderBottom:"1px solid var(--border)"}}>
                            <div style={{width:8,height:8,borderRadius:"50%",background:color,flexShrink:0}}/>
                            <div style={{fontSize:12.5,color:"var(--ink2)",flex:1}}>{label}</div>
                            <div style={{width:80,height:5,background:"var(--bg)",borderRadius:999,overflow:"hidden"}}>
                              <div style={{height:"100%",width:`${Math.round(count/maxCat*100)}%`,background:color,borderRadius:999}}/>
                            </div>
                            <div style={{fontSize:12.5,fontWeight:600,color:"var(--ink)",fontFamily:"var(--mono)"}}>{count}</div>
                            <div style={{fontSize:11,color:"var(--ink3)",minWidth:38,textAlign:"right"}}>{pct}%</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {data && activePage==="heatmaps" && <HeatmapSection data={data}/>}
            {data && activePage==="sla" && <SLASection data={data}/>}
            {data && activePage==="technicians" && <TechnicianChart data={data}/>}
            {data && activePage==="insights" && <AIInsights data={data}/>}

            {/* No data */}
            {!data && !loading && (
              <div style={{background:"var(--surface)",border:"2px dashed var(--border)",borderRadius:14,padding:"60px 40px",textAlign:"center",marginTop:8}}>
                <div style={{width:56,height:56,borderRadius:16,background:"var(--accent-light)",margin:"0 auto 16px",display:"flex",alignItems:"center",justifyContent:"center"}}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
                  </svg>
                </div>
                <h3 style={{fontSize:18,fontWeight:600,color:"var(--ink)",marginBottom:8}}>Upload your ManageEngine report</h3>
                <p style={{fontSize:13.5,color:"var(--ink3)",maxWidth:420,margin:"0 auto 24px",lineHeight:1.6}}>
                  Drop your Excel file to generate AI-powered analytics — SLA reports, MTTR insights, technician performance, heatmaps, and executive summaries.
                </p>
                <label style={{display:"inline-flex",alignItems:"center",gap:7,background:"var(--accent)",color:"#fff",border:"none",borderRadius:9,padding:"10px 20px",fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:"var(--font)"}}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
                  </svg>
                  Choose File
                  <input type="file" accept=".xls,.xlsx" onChange={handleUpload} style={{display:"none"}}/>
                </label>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}