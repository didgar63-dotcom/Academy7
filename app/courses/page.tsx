import NavBar from '../../components/NavBar';
import Footer from '../../components/Footer';
import { headers } from 'next/headers';
async function getCourses(){
  try{
    const h = headers();
    const host = h.get('x-vercel-forwarded-host') || h.get('host') || 'localhost:3000';
    const proto = host.includes('localhost') ? 'http' : 'https';
    const base = process.env.NEXT_PUBLIC_BASE_URL || `${proto}://${host}`;
    const res = await fetch(`${base}/api/courses`, { cache: 'no-store' });
    if(!res.ok) return [];
    return res.json();
  }catch(e){
    console.error(e);
    return [];
  }
}
export default async function CoursesPage(){
  const courses = await getCourses();
  return (<>
    <NavBar />
    <main className="container" style={{padding:'24px 0'}}>
      <h2 style={{color:'#0b5fff'}}>همه دوره‌ها</h2>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))',gap:16,marginTop:12}}>
        {courses.length===0? <div className="card">هیچ دوره‌ای موجود نیست.</div> : courses.map((c:any)=>(<div key={c.slug} className="card"><img src={c.image} alt={c.title} style={{width:'100%',height:140,objectFit:'cover',borderRadius:8}}/><h3 style={{marginTop:8}}>{c.title}</h3><p style={{color:'#666'}}>{c.summary}</p></div>))}
      </div>
    </main>
    <Footer />
  </>);
}
