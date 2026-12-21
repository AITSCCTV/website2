export const BASE = '/website2';
export const LINE = 'https://line.me/R/ti/p/@aitscctv';
export const PHONE = 'tel:+6628782951;ext=100';
export const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSdB3VqQ5hoTTrXIbbitcY-3NUoRikdHlloTxfnEPzHm-r15kA/viewform';
export const services = [
 ['CCTV','กล้องวงจรปิด','Clear coverage, planned around your property.','ภาพชัด ครอบคลุมจุดสำคัญ ออกแบบให้เหมาะกับพื้นที่','cctv-camera-service'],
 ['Smart Home','สมาร์ทโฮม','Lighting, comfort and security in one connected home.','เชื่อมต่อแสงสว่าง ความสะดวกสบาย และความปลอดภัยในบ้าน','home-automation'],
 ['Access Control','ควบคุมการเข้า–ออก','Manage access for residents, staff and visitors.','จัดการสิทธิ์เข้า–ออกสำหรับผู้อยู่อาศัย พนักงาน และผู้มาติดต่อ','access-control-system'],
 ['Network · Fiber & LAN','เครือข่าย · ไฟเบอร์และแลน','A carefully planned backbone for your connected systems.','วางโครงข่ายอย่างเป็นระบบ เพื่อให้อุปกรณ์ทำงานร่วมกันได้เสถียร','network-service'],
 ['Internet & Telephone','อินเทอร์เน็ตและโทรศัพท์','Reliable connectivity across rooms, floors and teams.','เชื่อมต่อการสื่อสารระหว่างห้อง ชั้น และทีมงาน','internet-system'],
 ['Solar','โซลาร์เซลล์','A solar solution evaluated for your site and usage.','ประเมินระบบโซลาร์ตามหน้างานและรูปแบบการใช้พลังงาน','solar-cell-system'],
 ['CCTV Rental','เช่ากล้องวงจรปิด','Temporary monitoring for events and exhibitions.','ระบบเฝ้าระวังชั่วคราวสำหรับงานอีเวนต์และนิทรรศการ','cctv-rental-service'],
] as const;
export const segments = [ ['Home','บ้าน'],['Office & Retail','สำนักงานและร้านค้า'],['School & Education','โรงเรียนและสถานศึกษา'],['Building & Condo','อาคารและคอนโด'],['Industrial & Warehouse','โรงงานและคลังสินค้า'] ] as const;
export const segmentServices:number[][]=[[0,1,2,3,4,5],[0,2,3,4,5,6],[0,2,3,4,5,6],[0,1,2,3,4,5,6],[0,2,3,4,5,6]];
export const faqs = [
 ['Is the site assessment or quotation chargeable?','สำรวจหน้างานและเสนอราคามีค่าใช้จ่ายไหม?','Site assessment, floor-plan consultation and the initial estimate are free, subject to actual service conditions. The quotation is tailored to the equipment, installation and site requirements.','สำรวจหน้างาน ให้คำปรึกษาจากแปลน และประเมินราคาเบื้องต้นฟรีตามเงื่อนไขบริการจริง โดยเสนอราคาตามอุปกรณ์ งานติดตั้ง และสภาพพื้นที่จริง'],
 ['Should I choose wired or wireless smart home systems?','สมาร์ทโฮมแบบเดินสายหรือไร้สาย แบบไหนเหมาะกว่า?','It depends on the building, renovation plans and equipment. Share your floor plan so the team can compare wiring, coverage and maintenance needs.','ขึ้นอยู่กับอาคาร แผนปรับปรุง และอุปกรณ์ ส่งแปลนให้ทีมงานช่วยเปรียบเทียบงานเดินสาย ระยะครอบคลุม และการดูแลระบบ'],
 ['Can CCTV work reliably alongside Wi-Fi and LAN?','กล้องวงจรปิดทำงานร่วมกับ Wi-Fi และ LAN ได้เสถียรไหม?','The camera traffic, network capacity, cable routes and wireless coverage need to be planned together. AITS evaluates these as one system before installation.','ต้องวางแผนปริมาณข้อมูลกล้อง ความสามารถของเครือข่าย แนวเดินสาย และสัญญาณไร้สายร่วมกัน AITS ประเมินองค์ประกอบเหล่านี้เป็นระบบเดียวก่อนติดตั้ง'],
 ['What does the warranty cover?','รับประกันอะไรบ้าง?','Cameras and recorders are covered for two years, and installation service for one year. Confirm product-specific terms and exclusions in your quotation before installation.','รับประกันกล้องและเครื่องบันทึก 2 ปี และบริการติดตั้ง 1 ปี โปรดยืนยันเงื่อนไขเฉพาะสินค้าและข้อยกเว้นในใบเสนอราคาก่อนติดตั้ง'],
 ['Can AITS help maintain an existing system?','มีบริการดูแลระบบเดิมไหม?','Contact the team with your equipment details and the issue. Maintenance scope and any charges are assessed for the system; no maintenance package is assumed.','แจ้งข้อมูลอุปกรณ์และปัญหากับทีมงาน เพื่อประเมินขอบเขตการดูแลและค่าใช้จ่ายตามระบบจริง'],
] as const;
export const titles = {
 en:'AITSCCTV | CCTV, Smart Home, Security & IT Solutions — A.I.T.S. Co., Ltd.',
 th:'AITSCCTV | กล้องวงจรปิด สมาร์ทโฮม ความปลอดภัย และระบบไอที — บ. เอ.ไอ.ที.เอส. จำกัด',
};
export const descriptions = {
 en:'End-to-end CCTV, smart home, access control, fiber/LAN, internet, telephone, solar & CCTV rental with 20+ years of experience.',
 th:'ครบวงจรกล้องวงจรปิด สมาร์ทโฮม คอนโทรล ไฟเบอร์/แลน อินเทอร์เน็ต โทรศัพท์ โซลาร์ และเช่ากล้อง ประสบการณ์กว่า 20 ปี',
};
