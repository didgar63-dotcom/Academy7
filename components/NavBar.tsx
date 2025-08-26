'use client';
import Link from 'next/link';
export default function NavBar(){
  return (
    <header className="nav">
      <div className="container flex items-center justify-between">
        <div className="font-extrabold">آکادمی دیدگر</div>
        <nav>
          <Link href="/">خانه</Link>
          <Link href="/courses">دوره‌ها</Link>
          <Link href="/teachers">اساتید</Link>
          <Link href="/contact">تماس با ما</Link>
        </nav>
      </div>
    </header>
  );
}
