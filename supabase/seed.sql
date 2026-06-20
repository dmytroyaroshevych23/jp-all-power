-- ============================================
-- JP All Power — Seed Data (Thai Test Data)
-- ============================================

-- Products from MVP_WIREFRAME_SPEC.md Section 5.2
INSERT INTO public.products (sku, name_th, category, sub_category, price, stock, warranty_months, rating, review_count, specs, badge) VALUES
('BAT-LFP-48100', 'แบตเตอรี่ LiFePO4 48V 100Ah', 'battery', 'LiFePO4', 25900, 15, 60, 4.8, 32, '{"voltage":"48V","capacity":"100Ah","energy":"4.8 kWh","cycles":">6,000 รอบ","weight":"45 กก.","size":"520×240×220 มม.","type":"LiFePO4"}', 'ขายดี'),
('BAT-LFP-48200', 'แบตเตอรี่ LiFePO4 48V 200Ah', 'battery', 'LiFePO4', 45900, 8, 60, 4.9, 45, '{"voltage":"48V","capacity":"200Ah","energy":"9.6 kWh","cycles":">6,000 รอบ","weight":"85 กก.","size":"620×280×240 มม.","type":"LiFePO4"}', 'แนะนำ'),
('BAT-LI-12100', 'แบตเตอรี่ Li-ion 12V 100Ah', 'battery', 'Li-ion', 8900, 25, 36, 4.5, 28, '{"voltage":"12V","capacity":"100Ah","energy":"1.2 kWh","cycles":">2,000 รอบ","weight":"12 กก.","size":"260×170×210 มม.","type":"Li-ion"}', ''),
('BMS-4S-100A', 'BMS 4S 100A', 'ev', 'BMS', 1290, 50, 24, 4.7, 19, '{"voltage":"12-16V","current":"100A","cells":"4S"}', ''),
('BMS-16S-200A', 'BMS 16S 200A', 'ev', 'BMS', 3990, 30, 24, 4.8, 23, '{"voltage":"48-58V","current":"200A","cells":"16S"}', 'ขายดี'),
('CHG-48V-10A', 'เครื่องชาร์จ 48V 10A', 'ev', 'Charger', 2990, 20, 36, 4.6, 15, '{"voltage":"48V","current":"10A","type":"CC/CV"}', ''),
('CHG-48V-20A', 'เครื่องชาร์จ 48V 20A', 'ev', 'Charger', 5490, 15, 36, 4.7, 11, '{"voltage":"48V","current":"20A","type":"CC/CV"}', ''),
('INV-3000-48', 'Inverter 3000W 48V', 'solar', 'Inverter', 12900, 10, 36, 4.5, 9, '{"power":"3000W","voltage":"48V","type":"Pure Sine"}', ''),
('INV-5000-48', 'Inverter 5000W 48V', 'solar', 'Inverter', 19900, 5, 36, 4.6, 7, '{"power":"5000W","voltage":"48V","type":"Pure Sine"}', 'มาใหม่'),
('SOL-400W', 'แผงโซลาร์ 400W', 'solar', 'Panel', 6900, 30, 300, 4.8, 16, '{"power":"400W","type":"Monocrystalline","efficiency":"21.5%"}', ''),
('SOL-550W', 'แผงโซลาร์ 550W', 'solar', 'Panel', 9900, 20, 300, 5.0, 8, '{"power":"550W","type":"Monocrystalline","efficiency":"22.3%"}', 'มาใหม่'),
('SOL-CTRL-60A', 'Solar Controller MPPT 60A', 'solar', 'Controller', 4500, 18, 36, 4.7, 13, '{"current":"60A","type":"MPPT","voltage":"12/24/48V"}', ''),
('TOL-DRILL-20V', 'สว่านไฟฟ้าไร้สาย 20V', 'tools', 'Drill', 2990, 12, 24, 4.4, 22, '{"voltage":"20V","type":"Li-ion","speed":"2 Speed"}', ''),
('TOL-MOWER-40V', 'เครื่องตัดหญ้าไร้สาย 40V', 'tools', 'Mower', 3990, 8, 24, 4.5, 6, '{"voltage":"40V","type":"Li-ion","cut":"40cm"}', ''),
('HCHG-7KW', 'Home Charger 7kW', 'ev', 'Charger', 15900, 10, 36, 4.5, 18, '{"power":"7kW","voltage":"220V","type":"Type 2"}', 'แนะนำ');

-- Knowledge Articles from MVP_WIREFRAME_SPEC.md Section 5.6
INSERT INTO public.articles (title_th, content, category, tags, read_count, is_published) VALUES
('LiFePO4 คืออะไร? ทำไมถึงได้รับความนิยม', 'LiFePO4 (ลิเธียมเหล็กฟอสเฟต) เป็นแบตเตอรี่ลิเธียมชนิดหนึ่งที่มีความปลอดภัยสูง อายุการใช้งานยาวนานกว่า 6,000 รอบ เหมาะสำหรับใช้งานกับระบบโซลาร์และรถไฟฟ้า', 'battery', '{"LiFePO4","แบตเตอรี่","พื้นฐาน"}', 2345, true),
('เปรียบเทียบ LiFePO4 vs Li-ion ต่างกันยังไง?', 'LiFePO4 มีความปลอดภัยสูงกว่า อายุใช้งานนานกว่า แต่มีน้ำหนักมากกว่า Li-ion เล็กน้อย ในขณะที่ Li-ion มีความหนาแน่นพลังงานสูงกว่า', 'battery', '{"LiFePO4","Li-ion","เปรียบเทียบ"}', 1890, true),
('LTO — แบตเตอรี่ที่ชาร์จเร็วที่สุดในโลก', 'LTO (Lithium Titanate) สามารถชาร์จเต็มได้ในเวลาเพียง 10-15 นาที มีอายุการใช้งานมากกว่า 20,000 รอบ', 'battery', '{"LTO","แบตเตอรี่","ชาร์จเร็ว"}', 1234, true),
('Sodium-ion แบตเตอรี่แห่งอนาคต', 'Sodium-ion ใช้โซเดียมแทนลิเธียม มีต้นทุนต่ำกว่า วัตถุดิบหาง่าย แต่มีความหนาแน่นพลังงานต่ำกว่า Li-ion', 'battery', '{"Sodium-ion","แบตเตอรี่","อนาคต"}', 1567, true),
('วิธีเลือก Home Charger สำหรับบ้านคุณ', 'การเลือก Home Charger ควรพิจารณาจากกำลังไฟที่ต้องการ งบประมาณ และระบบไฟฟ้าของบ้าน', 'ev', '{"Home Charger","EV","ติดตั้ง"}', 1890, true),
('BMS คืออะไร? จำเป็นแค่ไหน?', 'BMS (Battery Management System) คือระบบจัดการแบตเตอรี่ที่คอยควบคุมการชาร์จและการคายประจุให้ปลอดภัย', 'ev', '{"BMS","EV","การดูแล"}', 1678, true),
('วิธีคำนวณระบบโซลาร์ด้วยตัวเอง', 'คำนวณจากปริมาณไฟฟ้าที่ใช้ต่อวัน หารด้วยชั่วโมงแสงแดดเฉลี่ย จะได้ขนาดระบบที่ต้องการ', 'solar', '{"โซลาร์","คำนวณ","DIY"}', 1567, true),
('On-Grid vs Off-Grid เลือกแบบไหนดี?', 'On-Grid เหมาะสำหรับพื้นที่ที่มีไฟฟ้าเข้าถึง ช่วยลดค่าไฟ Off-Grid เหมาะสำหรับพื้นที่ห่างไกลที่ไม่มีไฟฟ้า', 'solar', '{"On-Grid","Off-Grid","โซลาร์"}', 1234, true),
('วิธีดูแลแบตสว่านให้ยืดอายุการใช้งาน', 'ไม่ควรชาร์จทิ้งไว้ค้างคืน ควรใช้งานจนหมดแล้วชาร์จใหม่ เก็บในที่อุณหภูมิห้อง', 'tools', '{"เครื่องมือ","ดูแล","สว่าน"}', 890, true),
('10 ข้อผิดพลาดในการชาร์จแบตเตอรี่', 'การชาร์จแบตเตอรี่ผิดวิธีอาจทำให้แบตเสื่อมเร็วหรือเกิดอันตรายได้ มาดู 10 ข้อที่ควรหลีกเลี่ยง', 'battery', '{"ชาร์จ","แบตเตอรี่","ข้อผิดพลาด"}', 2100, true);

-- Courses from MVP_WIREFRAME_SPEC.md Section 5.7
INSERT INTO public.courses (title_th, category, price, lesson_count, duration_hours, rating, student_count, is_free, is_published) VALUES
('ซ่อมแบตเตอรี่ลิเธียมขั้นพื้นฐาน', 'battery', 2990, 15, 10.0, 4.8, 1200, false, true),
('ระบบ EV Charging ครบวงจร', 'ev', 3990, 12, 8.0, 4.9, 850, false, true),
('ติดตั้ง Home Charger ด้วยตัวเอง', 'ev', 1990, 8, 4.0, 4.7, 2500, false, true),
('ระบบ Solar Cell สำหรับบ้าน', 'solar', 2490, 10, 6.0, 4.6, 650, false, true),
('BMS ขั้นสูงสำหรับช่าง', 'battery', 5990, 20, 15.0, 4.9, 320, false, true),
('ความรู้พื้นฐานแบตเตอรี่', 'battery', 0, 5, 2.0, 4.5, 2500, true, true);
