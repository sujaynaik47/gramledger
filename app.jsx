import React,{useState as state} from 'react'
import {createRoot} from 'react-dom/client'
const statuses=['Working','Needs repair','Out of service'],types=['Streetlight','Road','Water tank','Public building','Bus shelter','Other'],fields=['id','kind','location','status','day','notes']
function App(){
const [rows,set]=state([]),[item,edit]=state(null),[q,search]=state(''),[status,filter]=state(''),[msg,notify]=state('Loading register…')
async function sync(method='GET',data){
try{
let headers={'Content-Type':'application/json'};
if(method!=='GET'){
 const key=prompt('Public demo data only. Enter the owner edit key to continue.');
 if(!key)return;
 headers['X-Edit-Key']=key
}
let r=await fetch('/api'+(method==='DELETE'?'?id='+encodeURIComponent(data.id):''),{method,headers,body:method==='POST'?JSON.stringify(data):undefined})
if(r.status===403)return alert('Editing locked. Check your owner key.');if(!r.ok)throw Error()
if(method==='GET'){set(await r.json());notify('')}else{edit(null);search('');filter('');await sync()}
}catch{notify('Unable to sync. Check your connection and refresh.');alert('Request failed. Please retry.')}}
React.useEffect(()=>{sync()},[])
let visible=rows.filter(x=>(!status||x.status===status)&&Object.values(x).join(' ').toLowerCase().includes(q.toLowerCase()))
function csv(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF'+[fields,...visible.map(r=>fields.map(k=>r[k]))].map(line=>line.map(v=>'"'+(/^[+=@-]/.test(v)?"'":"")+v.replaceAll('"','""')+'"').join(',')).join('\r\n')]));a.download='Assets.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
return <><header><b>▥　GramLedger</b><span>Village infrastructure</span></header><main>
<section><div><small>PUBLIC DEMO   /   SAMPLE DATA ONLY</small><h1>Asset register</h1></div><button onClick={()=>edit({})}>＋ Add asset</button></section>
<article>{['All assets',...statuses].map((s,i)=><div key={s}><strong>{rows.filter(x=>!i||x.status===s).length}</strong>{s}</div>)}</article>
<aside><nav><input placeholder="Search ID, location or type" value={q} onChange={e=>search(e.target.value)}/><select value={status} onChange={e=>filter(e.target.value)}><option value="">All conditions</option>{statuses.map(x=><option key={x}>{x}</option>)}</select><button className="light" onClick={csv}>↓ Export CSV</button><button className="light" onClick={()=>print()}>Print</button></nav>
<div style={{overflow:'auto'}}><table><thead><tr>{['ID','Type','Village / landmark','Condition','Checked','Notes',''].map(x=><th key={x}>{x}</th>)}</tr></thead><tbody>{visible.map(r=><tr key={r.id}>{fields.map(k=><td key={k}>{k==='status'?<mark style={{background:['#dcf4e6','#fff0cc','#ffdfd9'][statuses.indexOf(r[k])]}}>{r[k]}</mark>:r[k]}</td>)}<td><button className="light" onClick={()=>edit(r)}>Edit</button></td></tr>)}</tbody></table></div>
{(msg||!visible.length)&&<center>{msg||(rows.length?'No matching assets':'Add your first asset to begin the village survey.')}</center>}</aside>
{item&&<footer><form onSubmit={e=>{e.preventDefault();let d=Object.fromEntries(new FormData(e.target));d.id=d.id.trim().toUpperCase();if(!d.id||!d.location.trim()||(!item.id&&rows.some(r=>r.id===d.id)))return alert('Use a unique ID and enter a location.');sync('POST',d)}}>
<h2>{item.id?'Edit asset':'New asset'}</h2>{fields.map((k,i)=><label key={k}>{['Asset ID','Asset type','Village and landmark','Condition','Inspection date','Notes (optional)'][i]}{i===1||i===3?<select name={k} defaultValue={item[k]||''} required><option value="">Choose…</option>{(i===1?types:statuses).map(x=><option key={x}>{x}</option>)}</select>:<input name={k} readOnly={i===0&&!!item.id} defaultValue={item[k]} required={i!==5} maxLength={i===0?24:160} type={i===4?'date':'text'}/>}</label>)}
<nav><button>Save</button><button type="button" className="light" onClick={()=>edit(null)}>Cancel</button>{item.id&&<button type="button" className="light" onClick={()=>confirm('Delete this asset?')&&sync('DELETE',item)}>Delete</button>}</nav></form></footer>}</main></>}
createRoot(document.getElementById('root')).render(<App/>)
