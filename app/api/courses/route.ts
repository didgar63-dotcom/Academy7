import { NextResponse } from 'next/server';
export async function GET(){
  const data = [
    { slug:'programming', title:'دوره برنامه‌نویسی', summary:'مبانی تا پیشرفته', price:1490000, image:'/images/course1.jpg' },
    { slug:'web', title:'طراحی وب', summary:'UI/UX و Next.js', price:1290000, image:'/images/course2.jpg' },
    { slug:'ai', title:'هوش مصنوعی', summary:'مفاهیم و پیاده‌سازی', price:1890000, image:'/images/course3.jpg' }
  ];
  return NextResponse.json(data);
}
