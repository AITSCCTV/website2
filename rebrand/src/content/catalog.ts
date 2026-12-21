import {c} from './shared';
export const serviceIndex=[
 {id:'cctv',title:c('CCTV systems','ระบบกล้องวงจรปิด','视频监控系统')},
 {id:'smart-home',title:c('Smart home & automation','สมาร์ทโฮมและระบบอัตโนมัติ','智能家居与自动化')},
 {id:'access-control',title:c('Access control','ระบบควบคุมการเข้า–ออก','门禁系统')},
 {id:'network',title:c('Network & fiber infrastructure','เครือข่ายและโครงสร้างพื้นฐานไฟเบอร์','网络与光纤基础设施')},
 {id:'internet-telephone',title:c('Internet & telephone systems','ระบบอินเทอร์เน็ตและโทรศัพท์','互联网与电话系统')},
 {id:'solar',title:c('Solar energy systems','ระบบพลังงานแสงอาทิตย์','太阳能系统')},
 {id:'cctv-rental',title:c('CCTV rental','บริการเช่ากล้องวงจรปิด','监控设备租赁')},
 {id:'integrated-security',title:c('Integrated security systems','ระบบรักษาความปลอดภัยแบบบูรณาการ','综合安防系统')},
];
export const industryIndex=[
 {id:'homes',title:c('Residential homes','บ้านพักอาศัย','住宅')},
 {id:'offices-retail',title:c('Offices & retail','สำนักงานและร้านค้า','办公与零售')},
 {id:'education',title:c('Schools & education','โรงเรียนและสถานศึกษา','学校与教育机构')},
 {id:'buildings-hospitality',title:c('Buildings, condos & hospitality','อาคาร คอนโด และธุรกิจที่พัก','楼宇、公寓与酒店')},
 {id:'industrial',title:c('Factories & warehouses','โรงงานและคลังสินค้า','工厂与仓库')},
];
export const projectServices:Record<string,string[]>={'home-cctv-wifi':['cctv','network','internet-telephone'],'home-soi44':['cctv'],'home-rama5':['network','internet-telephone'],'office-solard':['cctv'],'retail-pt':['network'],'school-classroom':['audio-visual'],'school-kasetsart':['network','internet-telephone'],'building-chidlom':['network'],'building-network':['network'],'building-lopburi':['network'],'industrial-nvr':['cctv'],'industrial-factory':['cctv']};

export const projectServiceOptions=[...serviceIndex.map(s=>({id:s.id,title:s.title})),{id:'audio-visual',title:c('Classroom audio & smart devices','ระบบเสียงและอุปกรณ์อัจฉริยะในห้องเรียน','教室音响与智能设备')}];
