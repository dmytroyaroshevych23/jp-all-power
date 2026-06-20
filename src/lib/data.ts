// Test data from MVP_WIREFRAME_SPEC.md Section 5

export const testCustomers = [
  { id: "USR-001", name: "สมชาย ใจดี", phone: "081-234-5678", email: "somchai@email.com", address: "123 ถ.สุขุมวิท แขวงคลองเตย เขตคลองเตย กรุงเทพฯ 10110", vehicle: "MG ZS EV", level: "Silver", points: 1250 },
  { id: "USR-002", name: "สมหญิง รักสุขภาพ", phone: "089-876-5432", email: "somying@email.com", address: "456 ถ.ลาดพร้าว แขวงจันทร์เกษม เขตจตุจักร กรุงเทพฯ 10900", vehicle: "Tesla Model 3", level: "Gold", points: 3800 },
  { id: "USR-003", name: "วิชัย เจริญสุข", phone: "092-345-6789", email: "vichai@email.com", address: "789 ถ.รัชดาภิเษก แขวงลาดยาว เขตจตุจักร กรุงเทพฯ 10900", vehicle: "BYD Atto 3", level: "Platinum", points: 8500 },
  { id: "USR-004", name: "พิมพ์ใจ สดใส", phone: "095-678-1234", email: "pimjai@email.com", address: "321 ถ.พระราม 4 แขวงลุมพินี เขตปทุมวัน กรุงเทพฯ 10330", vehicle: "Nissan Leaf", level: "Silver", points: 450 },
  { id: "USR-005", name: "นิพนธ์ มั่งมี", phone: "086-543-2109", email: "nipon@email.com", address: "654 ถ.เพชรบุรี แขวงมักกะสัน เขตราชเทวี กรุงเทพฯ 10400", vehicle: "MG EP", level: "Gold", points: 2100 },
];

export const testProducts = [
  { id: "BAT-LFP-48100", sku: "BAT-LFP-48100", name: "แบตเตอรี่ LiFePO4 48V 100Ah", category: "แบตเตอรี่", price: 25900, stock: 15, warranty: "5 ปี", rating: 4.8, reviews: 32, specs: { voltage: "48V", capacity: "100Ah", energy: "4.8 kWh", cycles: ">6,000 รอบ", weight: "45 กก.", size: "520×240×220 มม." }, badge: "ขายดี" },
  { id: "BAT-LFP-48200", sku: "BAT-LFP-48200", name: "แบตเตอรี่ LiFePO4 48V 200Ah", category: "แบตเตอรี่", price: 45900, stock: 8, warranty: "5 ปี", rating: 4.9, reviews: 45, specs: { voltage: "48V", capacity: "200Ah", energy: "9.6 kWh", cycles: ">6,000 รอบ", weight: "85 กก.", size: "620×280×240 มม." }, badge: "แนะนำ" },
  { id: "BAT-LI-12100", sku: "BAT-LI-12100", name: "แบตเตอรี่ Li-ion 12V 100Ah", category: "แบตเตอรี่", price: 8900, stock: 25, warranty: "3 ปี", rating: 4.5, reviews: 28, specs: { voltage: "12V", capacity: "100Ah", energy: "1.2 kWh", cycles: ">2,000 รอบ", weight: "12 กก.", size: "260×170×210 มม." }, badge: "" },
  { id: "BMS-4S-100A", sku: "BMS-4S-100A", name: "BMS 4S 100A", category: "อุปกรณ์ EV", price: 1290, stock: 50, warranty: "2 ปี", rating: 4.7, reviews: 19, specs: { voltage: "12-16V", current: "100A", cells: "4S" }, badge: "" },
  { id: "BMS-16S-200A", sku: "BMS-16S-200A", name: "BMS 16S 200A", category: "อุปกรณ์ EV", price: 3990, stock: 30, warranty: "2 ปี", rating: 4.8, reviews: 23, specs: { voltage: "48-58V", current: "200A", cells: "16S" }, badge: "ขายดี" },
  { id: "CHG-48V-10A", sku: "CHG-48V-10A", name: "เครื่องชาร์จ 48V 10A", category: "อุปกรณ์ EV", price: 2990, stock: 20, warranty: "3 ปี", rating: 4.6, reviews: 15, specs: { voltage: "48V", current: "10A", type: "CC/CV" }, badge: "" },
  { id: "CHG-48V-20A", sku: "CHG-48V-20A", name: "เครื่องชาร์จ 48V 20A", category: "อุปกรณ์ EV", price: 5490, stock: 15, warranty: "3 ปี", rating: 4.7, reviews: 11, specs: { voltage: "48V", current: "20A", type: "CC/CV" }, badge: "" },
  { id: "INV-3000-48", sku: "INV-3000-48", name: "Inverter 3000W 48V", category: "โซลาร์", price: 12900, stock: 10, warranty: "3 ปี", rating: 4.5, reviews: 9, specs: { power: "3000W", voltage: "48V", type: "Pure Sine" }, badge: "" },
  { id: "INV-5000-48", sku: "INV-5000-48", name: "Inverter 5000W 48V", category: "โซลาร์", price: 19900, stock: 5, warranty: "3 ปี", rating: 4.6, reviews: 7, specs: { power: "5000W", voltage: "48V", type: "Pure Sine" }, badge: "มาใหม่" },
  { id: "SOL-400W", sku: "SOL-400W", name: "แผงโซลาร์ 400W", category: "โซลาร์", price: 6900, stock: 30, warranty: "25 ปี", rating: 4.8, reviews: 16, specs: { power: "400W", type: "Monocrystalline", efficiency: "21.5%" }, badge: "" },
  { id: "SOL-550W", sku: "SOL-550W", name: "แผงโซลาร์ 550W", category: "โซลาร์", price: 9900, stock: 20, warranty: "25 ปี", rating: 5.0, reviews: 8, specs: { power: "550W", type: "Monocrystalline", efficiency: "22.3%" }, badge: "มาใหม่" },
  { id: "SOL-CTRL-60A", sku: "SOL-CTRL-60A", name: "Solar Controller MPPT 60A", category: "โซลาร์", price: 4500, stock: 18, warranty: "3 ปี", rating: 4.7, reviews: 13, specs: { current: "60A", type: "MPPT", voltage: "12/24/48V" }, badge: "" },
  { id: "TOL-DRILL-20V", sku: "TOL-DRILL-20V", name: "สว่านไฟฟ้าไร้สาย 20V", category: "เครื่องมือ", price: 2990, stock: 12, warranty: "2 ปี", rating: 4.4, reviews: 22, specs: { voltage: "20V", type: "Li-ion", speed: "2 Speed" }, badge: "" },
  { id: "TOL-MOWER-40V", sku: "TOL-MOWER-40V", name: "เครื่องตัดหญ้าไร้สาย 40V", category: "เครื่องมือ", price: 3990, stock: 8, warranty: "2 ปี", rating: 4.5, reviews: 6, specs: { voltage: "40V", type: "Li-ion", cut: '40cm' }, badge: "" },
  { id: "HCHG-7KW", sku: "HCHG-7KW", name: "Home Charger 7kW", category: "อุปกรณ์ EV", price: 15900, stock: 10, warranty: "3 ปี", rating: 4.5, reviews: 18, specs: { power: "7kW", voltage: "220V", connector: "Type 2" }, badge: "แนะนำ" },
];

export const testRepairs = [
  { id: "RP-2024-001", product: "แบตเตอรี่ MG ZS EV", brand: "MG ZS EV", serial: "MG12345EV001", problem: "แบตเตอรี่ไม่เก็บไฟ ชาร์จเต็มแล้วใช้งานได้แค่ 2 ชม.", status: "เสนอราคา", statusCode: "quote", date: "10/01/2568", quote: { inspection: 500, parts: 3500, labor: 1500, vat: 385, total: 5885 }, techNote: "พบว่า BMS มีปัญหาโมดูลเสีย แนะนำเปลี่ยน BMS ใหม่ — ช่างสมศักดิ์", progress: 3 },
  { id: "RP-2024-002", product: "BMS 16S 200A", brand: "Generic", serial: "BMS16200001", problem: "Error E02 ขึ้นตลอดเวลา", status: "ทดสอบ", statusCode: "testing", date: "05/01/2568", quote: { inspection: 500, parts: 2800, labor: 1200, vat: 315, total: 4815 }, techNote: "เปลี่ยนโมดูลป้องกัน OVP แล้ว กำลังทดสอบ", progress: 5 },
  { id: "RP-2024-003", product: "Home Charger 7kW", brand: "JP All Power", serial: "HCHG7K001", problem: "เปิดไม่ติด ไม่มีไฟ", status: "กำลังซ่อม", statusCode: "repairing", date: "25/12/2567", quote: { inspection: 500, parts: 1500, labor: 1200, vat: 224, total: 3424 }, techNote: "พบบอร์ดควบคุมไหม้ กำลังรอชิ้นส่วน", progress: 4 },
  { id: "RP-2024-004", product: "แผงโซลาร์ 550W", brand: "Generic", serial: "SOL550001", problem: "ไม่จ่ายไฟ วัดแรงดันได้ 0V", status: "พร้อมส่งมอบ", statusCode: "ready", date: "20/12/2567", quote: { inspection: 300, parts: 1800, labor: 700, vat: 175, total: 2975 }, techNote: "เปลี่ยน bypass diode แล้ว ทดสอบผ่าน", progress: 6 },
  { id: "RP-2024-005", product: "สว่านไร้สาย 20V", brand: "Makita", serial: "DRILL20001", problem: "แบตเสื่อม ชาร์จแล้วใช้งานได้ไม่กี่นาที", status: "รับงานแล้ว", statusCode: "received", date: "15/01/2568", quote: null, techNote: "", progress: 1 },
];

export const testBatteries = [
  { id: "BAT-REG-001", name: "MG ZS EV Battery", type: "LiFePO4", voltage: "48V", capacity: "100Ah", serial: "MG12345EV001", purchaseDate: "15/01/2567", health: 85, nextCheck: "15/01/2568", lastCheck: "15/06/2567", cycles: 2500, maxCycles: 6000, estimatedReplace: "15/01/2572" },
  { id: "BAT-REG-002", name: "Solar Bank 48V", type: "LiFePO4", voltage: "48V", capacity: "200Ah", serial: "SOLAR200001", purchaseDate: "01/06/2567", health: 95, nextCheck: "01/06/2568", lastCheck: "01/12/2567", cycles: 800, maxCycles: 6000, estimatedReplace: "01/06/2577" },
  { id: "BAT-REG-003", name: "รถกอล์ฟ 48V", type: "Lead-Acid → LiFePO4", voltage: "48V", capacity: "100Ah", serial: "GOLF48001", purchaseDate: "20/03/2566", health: 72, nextCheck: "ถึงเวลาเปลี่ยน!", lastCheck: "20/09/2567", cycles: 4200, maxCycles: 6000, estimatedReplace: "20/03/2569" },
];

export const testWarranties = [
  { id: "WAR-001", product: "LiFePO4 48V 100Ah", serial: "LF-001-12345", purchaseDate: "15/01/2567", period: "5 ปี", expiry: "15/01/2572", remaining: "3 ปี 8 เดือน", remainingPct: 73, status: "active" },
  { id: "WAR-002", product: "BMS 16S 200A", serial: "BMS-001-67890", purchaseDate: "20/06/2567", period: "2 ปี", expiry: "20/06/2569", remaining: "1 ปี 5 เดือน", remainingPct: 70, status: "active" },
  { id: "WAR-003", product: "เครื่องชาร์จ 48V 20A", serial: "CHG-001-54321", purchaseDate: "10/09/2567", period: "3 ปี", expiry: "10/09/2570", remaining: "2 ปี 2 เดือน", remainingPct: 72, status: "active" },
  { id: "WAR-004", product: "Inverter 5000W 48V", serial: "INV-001-98765", purchaseDate: "05/01/2568", period: "3 ปี", expiry: "05/01/2571", remaining: "1 ปี 11 เดือน", remainingPct: 64, status: "active" },
  { id: "WAR-005", product: "แผงโซลาร์ 550W", serial: "SOL-001-11111", purchaseDate: "15/01/2567", period: "25 ปี", expiry: "15/01/2592", remaining: "23 ปี 6 เดือน", remainingPct: 96, status: "active" },
];

export const testArticles = [
  { id: "ART-001", title: "LiFePO4 คืออะไร? ทำไมถึงได้รับความนิยม", category: "แบตเตอรี่", readTime: "5 นาที", views: 2345, date: "15/01/2568", content: "แบตเตอรี่ LiFePO4 (ลิเธียมไอออนฟอสเฟต) เป็นแบตเตอรี่ที่ได้รับความนิยมสูงสุดในปัจจุบัน เนื่องจากความปลอดภัยสูง อายุการใช้งานยาวนานกว่า 6,000 รอบ และทนความร้อนได้ดี เหมาะสำหรับรถ EV ระบบโซลาร์ และการใช้งานที่ต้องการความเชื่อถือได้สูง" },
  { id: "ART-002", title: "เปรียบเทียบ LiFePO4 vs Li-ion ต่างกันยังไง?", category: "แบตเตอรี่", readTime: "5 นาที", views: 1890, date: "12/01/2568", content: "LiFePO4 และ Li-ion ต่างกันในหลายด้าน โดย LiFePO4 มีความปลอดภัยสูงกว่า อายุการใช้งานนานกว่า แต่ energy density ต่ำกว่า เหมาะกับงานที่ต้องการความทนทาน" },
  { id: "ART-003", title: "LTO — แบตเตอรี่ที่ชาร์จเร็วที่สุดในโลก", category: "แบตเตอรี่", readTime: "3 นาที", views: 1234, date: "10/01/2568", content: "LTO (Lithium Titanate) เป็นแบตเตอรี่ที่ชาร์จได้เร็วที่สุด ทนอุณหภูมิต่ำ และมีอายุการใช้งานมากกว่า 20,000 รอบ" },
  { id: "ART-004", title: "Sodium-ion แบตเตอรี่แห่งอนาคต", category: "แบตเตอรี่", readTime: "4 นาที", views: 1567, date: "08/01/2568", content: "Sodium-ion เป็นเทคโนโลยีแบตเตอรี่รุ่นใหม่ที่ใช้โซเดียมแทนลิเธียม ราคาถูกกว่า วัตถุดิบหาได้ง่ายกว่า" },
  { id: "ART-005", title: "วิธีเลือก Home Charger สำหรับบ้านคุณ", category: "EV", readTime: "7 นาที", views: 1890, date: "05/01/2568", content: "การเลือก Home Charger ที่เหมาะสมขึ้นอยู่กับรุ่นรถ EV ระบบไฟฟ้าในบ้าน และการใช้งานประจำวัน" },
  { id: "ART-006", title: "BMS คืออะไร? จำเป็นแค่ไหน?", category: "EV", readTime: "5 นาที", views: 1678, date: "03/01/2568", content: "BMS (Battery Management System) คือระบบควบคุมแบตเตอรี่ที่ทำหน้าที่ป้องกันการชาร์จเกิน จ่ายไฟเกิน และสมดุลเซลล์" },
  { id: "ART-007", title: "วิธีคำนวณระบบโซลาร์ด้วยตัวเอง", category: "โซลาร์", readTime: "8 นาที", views: 1567, date: "01/01/2568", content: "การคำนวณระบบโซลาร์เริ่มจากการหาโหลดที่ใช้งาน จำนวนชั่วโมงแสงแดด และเลือกขนาดแผงและแบตเตอรี่ที่เหมาะสม" },
  { id: "ART-008", title: "On-Grid vs Off-Grid เลือกแบบไหนดี?", category: "โซลาร์", readTime: "5 นาที", views: 1234, date: "28/12/2567", content: "On-Grid เชื่อมต่อกับการไฟฟ้า ไม่ต้องใช้แบตเตอรี่ ราคาถูกกว่า Off-Grid ใช้งานได้แม้ไฟดับ เหมาะกับพื้นที่ห่างไกล" },
  { id: "ART-009", title: "วิธีดูแลแบตสว่านให้ยืดอายุการใช้งาน", category: "เครื่องมือ", readTime: "3 นาที", views: 890, date: "25/12/2567", content: "การดูแลแบตเตอรี่สว่านไร้สายให้ถูกวิธีจะยืดอายุการใช้งานได้เป็นปี" },
  { id: "ART-010", title: "10 ข้อผิดพลาดในการชาร์จแบตเตอรี่", category: "แบตเตอรี่", readTime: "5 นาที", views: 2100, date: "20/12/2567", content: "การชาร์จแบตเตอรี่ที่ผิดวิธีเป็นสาเหตุหลักของแบตเสื่อมก่อนเวลา เรียนรู้ 10 ข้อผิดพลาดที่พบบ่อยและวิธีหลีกเลี่ยง" },
];

export const testCourses = [
  { id: "CRS-001", title: "ซ่อมแบตเตอรี่ลิเธียมขั้นพื้นฐาน", lessons: 15, duration: "10 ชม.", price: 2990, students: 1200, rating: 4.8, ratingCount: 25, level: "เริ่มต้น", instructor: "วิศวกรสมชาย ใจดี", description: "เรียนรู้การซ่อมแบตเตอรี่ลิเธียมตั้งแต่พื้นฐานไปจนถึงการใช้งานจริง", hasCertificate: true, free: false },
  { id: "CRS-002", title: "ระบบ EV Charging ครบวงจร", lessons: 12, duration: "8 ชม.", price: 3990, students: 850, rating: 4.9, ratingCount: 18, level: "กลาง", instructor: "วิศวกรสมชาย ใจดี", description: "เข้าใจระบบ EV Charging ตั้งแต่ Type 1 ถึง DC Fast Charge", hasCertificate: true, free: false },
  { id: "CRS-003", title: "ติดตั้ง Home Charger ด้วยตัวเอง", lessons: 8, duration: "4 ชม.", price: 1990, students: 2500, rating: 4.7, ratingCount: 42, level: "เริ่มต้น", instructor: "วิศวกรสมชาย ใจดี", description: "ขั้นตอนการติดตั้ง Home Charger อย่างปลอดภัยและถูกต้อง", hasCertificate: true, free: false },
  { id: "CRS-004", title: "ระบบ Solar Cell สำหรับบ้าน", lessons: 10, duration: "6 ชม.", price: 2490, students: 650, rating: 4.6, ratingCount: 15, level: "กลาง", instructor: "วิศวกรสมชาย ใจดี", description: "ออกแบบและติดตั้งระบบโซลาร์สำหรับบ้านพักอาศัย", hasCertificate: true, free: false },
  { id: "CRS-005", title: "BMS ขั้นสูงสำหรับช่าง", lessons: 20, duration: "15 ชม.", price: 5990, students: 320, rating: 4.9, ratingCount: 12, level: "สูง", instructor: "วิศวกรสมชาย ใจดี", description: "เจาะลึก BMS Circuit, Cell Balancing, Protection Circuit สำหรับช่างผู้เชี่ยวชาญ", hasCertificate: true, free: false },
];

export const testPosts = [
  { id: "POST-001", title: "เปลี่ยน EV เป็นแบต LFP ใช้งานได้ดีมาก!", category: "EV", author: "สมชาย", likes: 8, comments: 12, time: "1 ชม.ที่แล้ว", content: "เปลี่ยนมาใช้ LiFePO4 ใน MG ZS EV หลังจากใช้มา 2 ปี ประทับใจมากครับ แบตทนกว่าเดิมเยอะ" },
  { id: "POST-002", title: "ใครเคยใช้ Sodium-ion บ้าง? มาแชร์ประสบการณ์", category: "แบตเตอรี่", author: "สมหญิง", likes: 15, comments: 24, time: "3 ชม.ที่แล้ว", content: "อยากรู้ว่า Sodium-ion ใช้งานจริงเป็นยังไงบ้าง ราคาคุ้มไหม เมื่อเทียบกับ LFP" },
  { id: "POST-003", title: "แชร์วิธีติดตั้ง Solar System 5kW ในบ้าน", category: "โซลาร์", author: "วิชัย", likes: 22, comments: 18, time: "1 วันที่แล้ว", content: "ติดตั้งเองแบบ Off-Grid 5kW สำหรับบ้าน 2 ชั้น ประหยัดค่าไฟได้เดือนละ 3,000 บาท" },
];

export const testNotifications = [
  { id: "NOTIF-001", type: "repair", title: "งานซ่อม RP-2024-001", message: "เปลี่ยนสถานะเป็น กำลังตรวจสอบ", time: "10:30 น.", date: "วันนี้", read: false },
  { id: "NOTIF-002", type: "order", title: "คำสั่งซื้อ #ORD-2025-001", message: "จัดส่งแล้ว", time: "08:15 น.", date: "วันนี้", read: false },
  { id: "NOTIF-003", type: "battery", title: "แบตเตอรี่ MG ZS EV", message: "ครบกำหนดเช็กแบตใน 30 วัน", time: "", date: "3 วันที่แล้ว", read: true },
  { id: "NOTIF-004", type: "promo", title: "โปรโมชั่น Home Charger", message: "ลด 10% เฉพาะสมาชิก Gold", time: "", date: "7 วันที่แล้ว", read: true },
];

export const currentUser = testCustomers[0];
