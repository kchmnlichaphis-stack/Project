# Architecture & Tech Stack: Nakhon Si Thammarat Songthaew Guide

## 1. Executive Summary
เพื่อให้บรรลุเป้าหมายเรื่อง **"ความเร็วในการพัฒนา"**, **"ความเสถียร"** และ **"ค่าใช้จ่ายต่ำ (Cost-effective)"**
เราขอแนะนำ **Stack 1: Modern Web (PWA)** เป็นตัวเลือกหลัก

---

## 2. Tech Stack Comparison

### Option 1: Modern Web / PWA (Recommended)
- **Frontend:** Next.js (React Framework)
- **Backend/DB:** Supabase (PostgreSQL)
- **Styling:** Tailwind CSS + Shadcn/ui
- **Hosting:** Vercel (Frontend), Supabase (Backend)
- **Maps:** Mapbox GL JS or React-Leaflet

| Pros (ข้อดี) | Cons (ข้อเสีย) |
| :--- | :--- |
| **Speed:** พัฒนาเร็วมากด้วย Component Library และ Tooling ของ Next.js | **Performance:** อาจจะไม่ลื่นไหลเท่า Native App แท้ๆ (แต่ PWA สมัยนี้ใกล้เคียงมาก) |
| **Accessibility:** นักท่องเที่ยวไม่ต้องโหลดแอพ (Scan QR -> ใช้งานได้เลย) **สำคัญมากสำหรับการใช้งานระยะสั้น** | **Push Notification:** บน iOS ยังมีข้อจำกัดบางอย่างเทียบกับ Native |
| **Cost:** เริ่มต้นฟรีทั้ง Vercel และ Supabase | |
| **SEO:** Google Index ได้ง่าย คนค้นหา "รถสองแถว นครศรี" จะเจอง่ายกว่า | |

### Option 2: Cross-Platform Mobile App
- **Frontend:** Flutter
- **Backend/DB:** Firebase
- **Maps:** Google Maps SDK

| Pros (ข้อดี) | Cons (ข้อเสีย) |
| :--- | :--- |
| **Feel:** การใช้งานลื่นไหลแบบ Native App | **Friction:** ผู้ใช้ต้องเสียเวลาดาวน์โหลดแอพ (ซึ่งนักท่องเที่ยวอาจไม่อยากทำ) |
| **Device Access:** เข้าถึง GPS/Hardware ได้ดีกว่า | **Deployment:** ต้องรอ Review จาก Apple/Google Store (ช้า) |
| | **Cost:** Google Maps API ราคาค่อนข้างสูงถ้า Load เยอะ |

---

## 3. Final Recommendation: Option 1 (Next.js + Supabase)

**เหตุผลที่เลือก:**
1.  **Zero Friction for Tourists:** นักท่องเที่ยวที่มาเที่ยว 2-3 วัน ต้องการข้อมูล "เดี๋ยวนี้" การให้เขา Download App ขนาด 50MB เป็นเรื่องยาก การทำ Web App (PWA) ที่สแกน QR Code แล้วดูเส้นทางได้เลย ตอบโจทย์กว่า
2.  **Relational Data:** ข้อมูลเส้นทางรถสองแถวมีความสัมพันธ์กัน (Route -> Stops -> Times). การใช้ PostgreSQL (Supabase) จัดการข้อมูลพวกนี้ง่ายและเสถียรกว่า NoSQL (Firebase)
3.  **Cost Efficiency:** Mapbox มี Free Tier ที่ใจดีกว่า Google Maps และ Vercel/Supabase มี Free Tier ที่รองรับ Scale ช่วงแรกได้สบาย

---

## 4. Key Libraries & Tools

### Frontend (Next.js App Router)
- **`leaflet` / `react-leaflet`**: สำหรับแสดงแผนที่ (ฟรีและ Open Source ใช้ร่วมกับ OpenStreetMap ได้เพื่อประหยัด cost สูงสุดในเฟสแรก) หรือ **`mapbox-gl`** ถ้าต้องการความสวยงามยอมจ่ายนิดหน่อย
- **`framer-motion`**: เพื่อทำ Animation ให้ดู Premium ตามโจทย์
- **`lucide-react`**: Icon Set ที่สวยและเบา
- **`zustand`**: จัดการ Global State (เช่น User Location, Selected Route)

### Backend (Supabase)
- **`supabase-js`**: เชื่อมต่อ client กับ Database/Auth
- **`PostGIS`**: (Supabase Extension) สำหรับคำนวณระยะทางและค้นหา "จุดจอดรถที่ใกล้ที่สุด" (Nearest Neighbor) ซึ่งจำเป็นมากสำหรับแอพเดินทาง

### Deployment
- **Frontend:** Vercel (Zero config deploy)
- **Database:** Supabase Cloud
