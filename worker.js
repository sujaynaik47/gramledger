export default {async fetch(req,env){
const u=new URL(req.url),db=env.DB;
if(u.pathname!='/api')return env.ASSETS.fetch(req);
if(req.method!=='GET' && (!env.EDIT_KEY || req.headers.get('X-Edit-Key')!==env.EDIT_KEY))return new Response('Read only',{status:403});
await db.prepare('CREATE TABLE IF NOT EXISTS assets(id TEXT PRIMARY KEY,kind TEXT,location TEXT,status TEXT,day TEXT,notes TEXT)').run();
if(req.method==='GET')return Response.json((await db.prepare('SELECT * FROM assets ORDER BY day DESC,id').all()).results);
if(req.method==='DELETE')await db.prepare('DELETE FROM assets WHERE id=?').bind(u.searchParams.get('id')).run();
else if(req.method==='POST'){
const obj=await req.json(),v='id kind location status day notes'.split(' ').map(k=>String(obj[k]??'').trim());
if(!v.slice(0,5).every(Boolean))return new Response(null,{status:422});
await db.prepare('INSERT OR REPLACE INTO assets VALUES(?,?,?,?,?,?)').bind(...v).run()
}else return new Response(null,{status:405});
return Response.json(true)
}}
