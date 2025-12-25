
import React from 'react';
import { 
  Plane, 
  Car, 
  Hotel, 
  Utensils, 
  Camera, 
  Smartphone, 
  Wind, 
  Monitor, 
  CreditCard,
  CheckCircle,
  AlertTriangle,
  CloudSun,
  FileText
} from 'lucide-react';
import { BudgetCategory, DayPlan, PhotoTip } from './types';

export const BUDGET_DATA: BudgetCategory[] = [
  { name: '往返机票', value: 16500, description: '东航直飞或大促 1.5-1.8万', color: '#3b82f6' },
  { name: '租车保险油费', value: 9000, description: 'SUV全险 0.8-1万', color: '#10b981' },
  { name: '住宿费用', value: 12000, description: '精品民宿/Motel 约1000/晚', color: '#f59e0b' },
  { name: '餐饮美食', value: 6000, description: '超市自炊+海鲜大餐', color: '#ef4444' },
  { name: '活动项目', value: 6000, description: '跳伞/冰川直升机+米湖巡游', color: '#8b5cf6' },
];

export const ITINERARY: DayPlan[] = [
  {
    day: 1,
    title: '抵达基督城',
    route: 'Christchurch (CHC)',
    driveTime: '市区活动',
    honeyPoint: '雅芳河(Avon River)泛舟，享受英式浪漫。',
    videoMaterial: '复古电车穿梭街头、集装箱市集(Re:START Mall)的活力。',
    details: ['下午取车', '超市(Pak\'nSave)采购物资', '入住市中心精品酒店'],
    imageUrl: 'https://images.unsplash.com/photo-1599818816942-870094052066?auto=format&fit=crop&q=80&w=800'
  },
  {
    day: 2,
    title: '星空之约',
    route: '基督城 - 特卡波湖 (Lake Tekapo)',
    driveTime: '3小时',
    honeyPoint: '全球暗夜保护区观星团，在牧羊人教堂下许愿。',
    videoMaterial: '蒂凡尼蓝湖水、延时摄影下的璀璨银河、教堂剪影。',
    details: ['打卡好牧羊人教堂', '漫步湖畔欣赏鲁冰花(季节限定)', '享受高山温泉'],
    imageUrl: 'https://images.unsplash.com/photo-1507502707541-f369a3b18502?auto=format&fit=crop&q=80&w=800'
  },
  {
    day: 3,
    title: '雪山绝恋',
    route: '特卡波湖 - 库克山国家公园 (Mt Cook)',
    driveTime: '1.5小时',
    honeyPoint: '徒步胡克谷步道(Hooker Valley Track)，直面雪山冰湖。',
    videoMaterial: 'Pukaki湖的奶蓝色背景、雪山公路大片、湖面浮冰。',
    details: ['沿途经过Lake Pukaki', '品尝高山三文鱼', '入住The Hermitage Hotel'],
    imageUrl: 'https://images.unsplash.com/photo-1447070111767-09a7d52327f7?auto=format&fit=crop&q=80&w=800'
  },
  {
    day: 4,
    title: '寻找孤独',
    route: '库克山 - 瓦纳卡 (Wanaka)',
    driveTime: '2.5小时',
    honeyPoint: '瓦纳卡湖畔野餐，等待“孤独的树”消失在黄昏。',
    videoMaterial: 'Lindis Pass的金色秋意、航拍公路曲线、湖畔漫步。',
    details: ['穿越Lindis Pass', '尝试高空跳伞(预算选项)', '湖畔骑行'],
    imageUrl: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&q=80&w=800'
  },
  {
    day: 5,
    title: '巅峰景观',
    route: '瓦纳卡 - 皇后镇 (Queenstown)',
    driveTime: '1.5小时',
    honeyPoint: '下午在皇后镇码头喝杯咖啡，看游船来往。',
    videoMaterial: '皇冠山脉公路俯瞰全景、卡德罗纳胸罩围栏。',
    details: ['走皇冠山脉公路 (Crown Range Rd)', 'Fergburger 汉堡挑战', '缆车俯瞰瓦卡蒂普湖'],
    imageUrl: 'https://images.unsplash.com/photo-1444464666168-49d633b867ad?auto=format&fit=crop&q=80&w=800'
  },
  {
    day: 6,
    title: '极限节奏',
    route: '皇后镇 (Queenstown)',
    driveTime: '全天活动',
    honeyPoint: 'TSS蒸汽船巡游，在高原牧场享受下午茶。',
    videoMaterial: '蹦极的尖叫、蒸汽船的黑色浓烟、极限运动快剪。',
    activities: '蒸汽船巡游 或 瓦卡蒂普跳伞',
    details: ['极限运动日', 'Skyline餐厅晚餐', '逛逛当地设计师店'],
    imageUrl: 'https://images.unsplash.com/photo-1544085311-11a028465b0c?auto=format&fit=crop&q=80&w=800'
  },
  {
    day: 7,
    title: '魔戒归来',
    route: '皇后镇 - 格莱诺基 (Glenorchy)',
    driveTime: '45分钟',
    honeyPoint: '格莱诺基栈桥深情对视，背景是静谧的群山。',
    videoMaterial: '绝美湖畔公路、森林深处的“天堂路”、指环王取景地。',
    details: ['电影取景地打卡', '骑马探索魔戒森林', '拍摄公路情绪大片'],
    imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=800'
  },
  {
    day: 8,
    title: '峡湾秘境',
    route: '皇后镇 - 米尔福德峡湾 - 蒂阿瑙',
    driveTime: '5小时 (往返)',
    honeyPoint: '在游轮甲板上相拥，感受瀑布溅起的水雾。',
    videoMaterial: '飞流直下的瀑布、偶尔出现的企鹅、海豹懒洋洋。',
    details: ['参加峡湾巡游团', '经过Homer Tunnel', '夜宿蒂阿瑙看萤火虫洞'],
    imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800'
  },
  {
    day: 9,
    title: '赏秋之魂',
    route: '蒂阿瑙 - 箭镇 - 瓦纳卡/哈斯特',
    driveTime: '3小时',
    honeyPoint: '漫步落叶满地的箭镇主街，寻找秋天的童话。',
    videoMaterial: '满山金黄的色彩、复古建筑、落叶分镜。',
    details: ['箭镇秋季摄影', '昔日华人淘金地遗址', '往西海岸方向推进'],
    imageUrl: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&q=80&w=800'
  },
  {
    day: 10,
    title: '冰川倒影',
    route: '西海岸 - 福克斯冰川 (Fox Glacier)',
    driveTime: '3.5小时',
    honeyPoint: '清晨前往马瑟森湖(Lake Matheson)，看雪山倒影。',
    videoMaterial: '完美的雪山镜面倒影、直升机冰川巡航视频。',
    details: ['马瑟森湖徒步', 'Heli-hike 冰川徒步', '西海岸雨林漫步'],
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800'
  },
  {
    day: 11,
    title: '高山铁路',
    route: '福克斯冰川 - 格雷茅斯/阿瑟山口 - 基督城',
    driveTime: '5小时',
    honeyPoint: 'Castle Hill 怪石嶙峋中捉迷藏。',
    videoMaterial: '阿瑟山口高山铁路、Castle Hill航拍大场景。',
    details: ['穿越阿瑟山口国家公园', 'Castle Hill打卡(纳尼亚传奇)', '回到基督城归还车辆'],
    imageUrl: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=800'
  },
  {
    day: 12,
    title: '依依不舍',
    route: '基督城 - 上海',
    driveTime: '回程',
    honeyPoint: '整理12天的甜蜜影像，在云端回忆。',
    videoMaterial: '总结性的Vlog剪辑片段、航拍回放。',
    details: ['最后补货', '办理还车', '愉快回国'],
    imageUrl: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80&w=800'
  }
];

export const PHOTO_TIPS: PhotoTip[] = [
  { title: '手机+云台', content: '记录最真实的日常互动，稳定是关键。', icon: 'Smartphone' },
  { title: '无人机', content: '新西兰是无人机天堂。库克山、湖畔公路航拍必选。下载AirShare避开禁飞区。', icon: 'Wind' },
  { title: '运动相机', content: '录制跳伞、喷气船等极限瞬间，防水防震。', icon: 'Camera' },
  { title: '黄金时间', content: '早7-8点与晚5-6点，光线柔和，色彩最动人。', icon: 'CloudSun' },
  { title: '情绪分镜', content: '多拍细节：牵手漫步、对视眼神、超市推车，这些让Vlog更具温度。', icon: 'Monitor' }
];

export const SAVING_TIPS = [
  { icon: <Plane className="w-5 h-5" />, title: '机票策略', content: '避开复活节假期，提前3个月关注航司大促，上海直飞有时比转机更划算。' },
  { icon: <Utensils className="w-5 h-5" />, title: '超市自炊', content: 'Pak\'nSave最便宜。三文鱼、牛羊排极便宜，Airbnb煎牛排浪漫又省钱。' },
  { icon: <Car className="w-5 h-5" />, title: '租车秘籍', content: '选择中型SUV即可，无需硬派越野。提前在平台比价并锁定全险。' },
  { icon: <CheckCircle className="w-5 h-5" />, title: '精选活动', content: '跳伞和Heli-hike较贵，预算紧张可二选一，米湖巡游性价比极高。' }
];

export const REMINDERS = [
  { icon: <FileText className="w-5 h-5" />, title: '证件准备', content: '中国驾照原件+NZTA认证翻译件，NZeTA电子签提前办理。' },
  { icon: <AlertTriangle className="w-5 h-5" />, title: '驾驶规则', content: '左侧行驶！右转是大转，务必看清交规，安全第一。' },
  { icon: <CloudSun className="w-5 h-5" />, title: '天气穿搭', content: '4月温差大，带好冲锋衣和轻羽绒。白色/浅色风衣拍照最出片。' },
  { icon: <CreditCard className="w-5 h-5" />, title: '支付习惯', content: '大部分地方支持Visa/Mastercard，少量备点现金，部分超市可用微信/支付宝。' }
];
