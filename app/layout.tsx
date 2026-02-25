import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import MyCard from "@/components/MyCard";
import SideMenu from "@/components/SideMenu";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Thunwa Portfolio",
  description: "My Personal Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#1a1a1a] text-white min-h-screen flex items-center justify-center p-8`}>
        {/* Main Wrapper: คุมความกว้างและจัดให้อยู่กลางหน้าจอเสมอ */}
        <div className="w-full max-w-[1300px] flex items-start justify-between gap-12">
          
          {/* ส่วนซ้าย: Profile Card - กำหนดความกว้างตายตัว */}
          <aside className="w-[380px] sticky top-8">
            <MyCard />
          </aside>

          {/* ส่วนกลาง: เนื้อหาหลัก - ให้ขยายเต็มพื้นที่ที่เหลือ */}
          <main className="flex-grow min-h-[600px] flex items-center">
            <div className="w-full">
              {children}
            </div>
          </main>

          {/* ส่วนขวา: เมนูแนวตั้ง - จัดวางให้ตรงกับองค์ประกอบอื่น */}
          <nav className="w-[60px] flex justify-end sticky top-8">
            <SideMenu />
          </nav>

        </div>
      </body>
    </html>
  );
}