import NavBar from '../components/NavBar';
import Footer from '../components/Footer';
export default function Page(){
  return (<>
    <NavBar />
    <main className="container" style={{padding:'40px 0'}}>
      <h1 style={{fontSize:36,color:'#0b5fff'}}>به آکادمی دیدگر خوش آمدید</h1>
      <p style={{marginTop:12}}>یادگیری با کیفیت، آینده‌ای روشن — دوره‌های تخصصی برنامه‌نویسی، طراحی وب و هوش مصنوعی</p>
    </main>
    <Footer />
  </>);
}
