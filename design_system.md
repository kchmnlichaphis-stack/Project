# Design System & UI/UX Guide: Nakhon Si Thammarat Songthaew Guide

## 1. Brand Identity & Mood
**"Trusted, Accessible, Local"**
การออกแบบเน้นความเรียบง่าย ทันสมัย (Modern Clean) แต่แฝงกลิ่นอายท้องถิ่นด้วยคู่สีที่สื่อถึงการเดินทางและจังหวัด
- **Primary Tone:** Professional & Trustworthy
- **Accent Tone:** Energetic & Noticeable (จุดจอดรถ/ปุ่มสำคัญ)

---

## 2. Color Palette (Tailwind CSS Variables)

เราจะใช้ระบบสี Semantic เพื่อให้รองรับ Dark Mode ได้ง่ายในอนาคต

### Primary Colors
- **Brand Blue (Deep Sea):** `#0F4C81` (สีน้ำเงินเข้ม สื่อถึงความน่าเชื่อถือ และทะเลนครศรีฯ)
  - `bg-primary` / `text-primary`
- **Songthaew Blue (Vivid):** `#007AFF` (สีรถสองแถวส่วนใหญ่ในนครฯ โดดเด่น มองเห็นง่าย)
  - `bg-blue-500`

### Secondary / Accent
- **Warning/Action (Amber):** `#F59E0B` (สำหรับปุ่ม Search หรือ Highlight เส้นทาง)
- **Status Success (Green):** `#10B981` (รถมาถึงแล้ว / สถานะปกติ)
- **Status Error (Red):** `#EF4444` (รถหมด / ยกเลิก)

### Neutral (Backgrounds & Text)
- **Background:** `#FFFFFF` (White) / `#F8FAFC` (Slate-50 for secondary bg)
- **Text Main:** `#1E293B` (Slate-800)
- **Text Body:** `#475569` (Slate-600)
- **Text Muted:** `#94A3B8` (Slate-400)

---

## 3. Typography
เลือกใช้ Google Fonts ที่อ่านง่ายทั้งไทยและอังกฤษ

- **Font Family:** `Inter` (English) + `Sarabun` (Thai)
  - *เหตุผล:* สารบรรณเป็นฟอนต์มาตรฐานที่อ่านง่าย เข้ากับบริบทท้องถิ่นและทางการได้ดี

- **Scale:**
  - `h1`: Text-3xl / Bold (หน้าแรก, หัวข้อใหญ่)
  - `h2`: Text-xl / Semibold (ชื่อสายรถ, ชื่อจุดจอด)
  - `body`: Text-base / Regular (เนื้อหาทั่วไป)
  - `small`: Text-sm / Medium (Metadata, ราคารถ)

---

## 4. UI Component Library (Shadcn/ui)

เราจะใช้ **shadcn/ui** เป็นฐาน และปรับแต่ง theme ตาม Palette ข้างต้น

### Core Components
1.  **Buttons (`<Button />`)**
    - `variant="default"` (Blue): สำหรับปุ่มหลัก "Start Navigation", "Search"
    - `variant="outline"`: สำหรับ Filter หรือตัวเลือกที่ไม่สำคัญมาก
    - `variant="ghost"`: สำหรับปุ่ม Back หรือ Menu Icon

2.  **Cards (`<Card />`)**
    - **Route Card:** แสดงสายรถ (Logo สีรถ + ชื่อสาย + ราคา)
    - **Stop Card:** แสดงรายละเอียดจุดจอด

3.  **Input / Form (`<Input />`, `<Select />`)**
    - ช่องกรอก Origin / Destination (ขนาดใหญ่เพื่อให้กดง่ายบนมือถือ)

4.  **Navigation**
    - **Bottom Tab Bar (Mobile):** [Home / Map / Saved / Settings]
    - **Sticky Header:** สำหรับช่อง Search ที่ต้องเข้าถึงได้ตลอดเวลา

5.  **Map Overlays (Custom)**
    - **Floating Action Button (FAB):** ปุ่ม "Center Map" หรือ "My Location"
    - **Bottom Sheet (Drawer):** เลื่อนขึ้นมาจากด้านล่างเมื่อกดเลือกจุดจอด (แสดงรายละเอียดโดยไม่ต้องเปลี่ยนหน้า)

---

## 5. Page Structure

### A. Landing / Map View (หน้าหลัก)
*Layout: Full-screen Map with Floating UI*
- **Header:** Search Bar ("ไปไหนดี?") + Language Toggle
- **Center:** Interactive Map (Mapbox/Leaflet)
- **Bottom:** "Near Me" Carousel (ป้ายรถเมล์ใกล้ตัว) หรือ Popular Destinations

### B. Admin Dashboard (สำหรับจัดการเส้นทาง)
*Layout: Sidebar Layout (Classic SaaS)*
- **Sidebar:** Dashboard, Routes Management, Stops Management, Reviews, Settings
- **Content Area:**
  - **Data Table:** รายการสายรถ (Sortable, Filterable)
  - **Action Bar:** "Add New Route" (+ Button)

### C. Settings (User/Admin)
- **Preferences:** Language, Notification
- **Admin Section:** API Key configs, User Roles

---

## 6. Implementation Notes
- ติดตั้ง `lucide-react` สำหรับ Icons (Bus, MapPin, Navigation)
- ใช้ `clsx` หรือ `cn` utility สำหรับ merge classes
- รองรับ **Mobile First** Design 100% (เพราะ user หลักคือนักท่องเที่ยวภาคสนาม)
