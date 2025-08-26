import NavBar from '../../components/NavBar';
import Footer from '../../components/Footer';
export default function Teachers(){ return (<><NavBar/><main className='container' style={{padding:24}}><h2 style={{color:'#0b5fff'}}>اساتید</h2><div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:16,marginTop:12}}>{[1,2,3].map(i=>(<div key={i} className='card'><img src={`/images/teacher${i}.jpg`} alt='' style={{width:'100%',height:140,objectFit:'cover',borderRadius:8}}/><div style={{marginTop:8}}>استاد {i}</div></div>))}</div></main><Footer/></>); }
