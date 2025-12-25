
import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, 
  X, 
  MapPin, 
  Calendar, 
  Camera, 
  DollarSign, 
  Info, 
  Send, 
  ChevronRight, 
  ChevronDown, 
  Navigation, 
  ExternalLink, 
  Map as MapIcon, 
  Search, 
  CheckCircle, 
  Smartphone, 
  Wind, 
  CloudSun, 
  Monitor,
  Navigation2,
  Trophy,
  Heart,
  Activity,
  // Added Plane icon to imports
  Plane
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { BUDGET_DATA, ITINERARY, PHOTO_TIPS, SAVING_TIPS, REMINDERS } from './constants';
import { GoogleGenAI } from '@google/genai';

interface ChatMessage {
  role: 'user' | 'ai';
  text: string;
  links?: { title: string; uri: string; type: 'map' | 'search' }[];
}

// 丰富的活动库数据
const FEATURED_ACTIVITIES = [
  { title: '跳伞 (Skydive)', location: '皇后镇/瓦纳卡', price: '¥2200+', tag: '极限挑战', icon: 'Wind', desc: '在15000英尺高空俯瞰南阿尔卑斯雪山与瓦卡蒂普湖。' },
  { title: '冰川徒步 (Heli-Hike)', location: '福克斯冰川', price: '¥2800+', tag: '一生必去', icon: 'Activity', desc: '直升机飞跃冰川缝隙，穿上冰爪在幽蓝的冰洞中穿行。' },
  { title: '暗夜观星', location: '特卡波', price: '¥450+', tag: '浪漫瞬间', icon: 'CloudSun', desc: '全球暗夜保护区，用专业天文望远镜窥探银河系的秘密。' },
  { title: 'Onsen 温泉', location: '皇后镇', price: '¥600+', tag: '蜜月必选', icon: 'Heart', desc: '网红木桶温泉，俯瞰沙特欧瓦河谷，晚霞时分最浪漫。' },
  { title: '峡湾巡游', location: '米尔福德峡湾', price: '¥500+', tag: '自然奇观', icon: 'Navigation2', desc: '近距离观赏飞流直下的瀑布和懒洋洋的海豹。' },
  { title: '高山火车', location: '阿瑟山口', price: '¥800+', tag: '摄影精选', icon: 'Camera', desc: '被评为世界最美观光铁路之一，穿越崇山岭。' }
];

// 交互式地图组件 (简化 SVG 版)
const RouteMap = () => (
  <div className="bg-blue-50/50 rounded-3xl p-8 border border-blue-100 mb-20">
    <div className="grid md:grid-cols-3 gap-12 items-center">
      <div className="md:col-span-1 space-y-6">
        <h3 className="text-2xl font-serif font-bold text-slate-800">南岛12日自驾路线图</h3>
        <p className="text-slate-600 text-sm leading-relaxed">
          经典的“中线+西海岸”环线。从基督城出发，逆时针绕行，涵盖了最纯净的湖泊、最高耸的雪山和最狂野的海滩。
        </p>
        <div className="space-y-3">
          <div className="flex items-center text-xs font-bold text-blue-600 uppercase tracking-widest">
            <Navigation2 className="w-4 h-4 mr-2" /> 路线核心节点
          </div>
          <div className="flex flex-wrap gap-2">
            {['基督城', '特卡波', '库克山', '瓦纳卡', '皇后镇', '格莱诺基', '米湖', '箭镇', '福克斯', '阿瑟山口'].map((city, i) => (
              <span key={i} className="px-3 py-1 bg-white border border-blue-100 rounded-full text-xs text-slate-500 shadow-sm">{city}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="md:col-span-2 relative h-[400px] flex justify-center">
        {/* Stylized Map SVG */}
        <svg viewBox="0 0 500 600" className="h-full w-auto drop-shadow-2xl">
          {/* South Island Base */}
          <path d="M200,50 L350,150 L450,300 L400,500 L250,550 L100,500 L50,300 L100,100 Z" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="2" />
          {/* Route Path */}
          <path d="M380,180 L320,280 L280,330 L250,380 L200,430 L180,480 L140,400 L120,300 L180,220 L380,180" fill="none" stroke="#3b82f6" strokeWidth="3" strokeDasharray="8 4" />
          
          {/* Cities */}
          {[
            { x: 380, y: 180, name: '基督城 (始发/终点)', label: 'R' },
            { x: 320, y: 280, name: '特卡波', label: 'D2' },
            { x: 280, y: 330, name: '库克山', label: 'D3' },
            { x: 250, y: 380, name: '瓦纳卡', label: 'D4' },
            { x: 200, y: 430, name: '皇后镇', label: 'D5' },
            { x: 180, y: 480, name: '米尔福德', label: 'D8' },
            { x: 140, y: 400, name: '箭镇', label: 'D9' },
            { x: 120, y: 300, name: '福克斯冰川', label: 'D10' },
            { x: 180, y: 220, name: '阿瑟山口', label: 'D11' },
          ].map((pt, i) => (
            <g key={i}>
              <circle cx={pt.x} cy={pt.y} r="6" fill="#2563eb" />
              <text x={pt.x + 10} y={pt.y + 5} className="text-[10px] font-bold fill-slate-700">{pt.name}</text>
            </g>
          ))}
        </svg>
        <div className="absolute top-4 right-4 bg-white/80 backdrop-blur px-3 py-2 rounded-lg border border-slate-100 text-[10px] space-y-1 shadow-lg">
          <div className="flex items-center"><div className="w-2 h-2 bg-blue-600 rounded-full mr-2"></div> 停留过夜点</div>
          <div className="flex items-center"><div className="w-4 h-0.5 border-t-2 border-dashed border-blue-600 mr-2"></div> 自驾建议路线</div>
        </div>
      </div>
    </div>
  </div>
);

const Navbar = ({ activeSection, onNavClick }: { activeSection: string, onNavClick: (id: string) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navItems = [
    { id: 'home', label: '首页' },
    { id: 'budget', label: '预算' },
    { id: 'route-map', label: '路线图' },
    { id: 'itinerary', label: '行程' },
    { id: 'activities', label: '活动' },
    { id: 'photography', label: '拍摄' },
    { id: 'ai-assistant', label: 'AI管家' }
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center space-x-2">
            <Navigation className="text-blue-600 w-8 h-8" />
            <span className="font-serif text-xl font-bold tracking-tight">Pure NZ Odyssey</span>
          </div>
          
          <div className="hidden lg:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavClick(item.id)}
                className={`text-sm font-medium transition-colors ${
                  activeSection === item.id ? 'text-blue-600' : 'text-slate-600 hover:text-blue-500'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="lg:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600" aria-label="Toggle Menu">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 py-4 px-4 space-y-2 animate-in fade-in slide-in-from-top-1 duration-200">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onNavClick(item.id);
                setIsOpen(false);
              }}
              className="block w-full text-left px-4 py-2 text-slate-600 hover:bg-slate-50 rounded-lg"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

const Hero = ({ onActionClick }: { onActionClick: (id: string) => void }) => (
  <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0">
      <img 
        src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=2000" 
        alt="New Zealand Landscape" 
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/40"></div>
    </div>
    <div className="relative text-center text-white px-4">
      <div className="inline-flex items-center bg-blue-600/30 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 mb-6 text-xs font-bold tracking-[0.2em] uppercase">
        <Plane className="w-3 h-3 mr-2" /> 上海直飞启航 12天极致自驾
      </div>
      <h1 className="font-serif text-5xl md:text-7xl mb-6 font-bold leading-tight animate-in fade-in slide-in-from-bottom-4 duration-1000">
        新西兰南岛<br/>
        <span className="text-blue-300 italic">自驾之魂</span>
      </h1>
      <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto font-light tracking-wide animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-200">
        这是一场关于雪山、湖泊与暗夜的电影感探索之旅。<br/>
        从上海浦东出发，直抵纯净之境。
      </p>
      <div className="flex flex-col md:flex-row gap-4 justify-center items-center animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
        <button 
          onClick={() => onActionClick('route-map')}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full text-lg font-medium transition-transform active:scale-95 flex items-center shadow-lg"
        >
          查看自驾路线 <ChevronRight className="ml-2 w-5 h-5" />
        </button>
      </div>
    </div>
  </section>
);

const ActivitySection = () => (
  <section id="activities" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">项目精选与参考价</h2>
        <p className="text-slate-500 max-w-lg mx-auto">除了美景，南岛的体验项目是赋予旅行灵魂的关键。建议 12 天内精选 3-4 个深度参与。</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {FEATURED_ACTIVITIES.map((act, i) => (
          <div key={i} className="group bg-slate-50 rounded-3xl p-6 border border-slate-100 hover:bg-white hover:shadow-2xl hover:shadow-blue-200/50 transition-all duration-500">
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-white rounded-2xl shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-colors">
                {act.icon === 'Wind' && <Wind className="w-6 h-6" />}
                {act.icon === 'Activity' && <Activity className="w-6 h-6" />}
                {act.icon === 'CloudSun' && <CloudSun className="w-6 h-6" />}
                {act.icon === 'Heart' && <Heart className="w-6 h-6" />}
                {act.icon === 'Navigation2' && <Navigation2 className="w-6 h-6" />}
                {act.icon === 'Camera' && <Camera className="w-6 h-6" />}
              </div>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-[10px] font-bold uppercase tracking-widest">{act.tag}</span>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">{act.title}</h3>
            <p className="text-sm text-slate-500 mb-4 h-12 overflow-hidden">{act.desc}</p>
            <div className="flex justify-between items-center pt-4 border-t border-slate-200">
              <div className="text-xs text-slate-400 font-medium flex items-center">
                <MapPin className="w-3 h-3 mr-1" /> {act.location}
              </div>
              <div className="text-blue-600 font-bold font-serif">{act.price}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const BudgetSection = () => {
  return (
    <section id="budget" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">2人行预算分配 (上海出发)</h2>
          <p className="text-slate-500 max-w-lg mx-auto">总计约 4.8万 - 5.1万 RMB。包含高品质租车与 2-3 个核心挑战项目。</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={BUDGET_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={140}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {BUDGET_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend layout="vertical" verticalAlign="middle" align="right" />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="space-y-6">
            {BUDGET_DATA.map((item, idx) => (
              <div key={idx} className="flex items-start p-4 bg-white rounded-xl shadow-sm border border-transparent hover:border-blue-100 transition-colors">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center mr-4 shrink-0" style={{ backgroundColor: `${item.color}20` }}>
                  <DollarSign style={{ color: item.color }} className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <h3 className="font-bold text-slate-800">{item.name}</h3>
                    <span className="font-serif font-bold text-slate-900">¥{(item.value / 1000).toFixed(1)}k</span>
                  </div>
                  <p className="text-sm text-slate-500">{item.description}</p>
                </div>
              </div>
            ))}
            <div className="mt-8 p-6 bg-blue-600 text-white rounded-2xl shadow-xl shadow-blue-200">
              <div className="flex items-center mb-2">
                <Plane className="w-5 h-5 mr-2" />
                <h4 className="font-bold">上海出发提示 (PVG)</h4>
              </div>
              <p className="text-sm opacity-90 leading-relaxed italic">
                “建议提前3个月锁定东航直飞基督城（季节性）或纽航上海直飞奥克兰转机。4月机票往返 8k-9k 算好价。”
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ItinerarySection = () => {
  const [expandedDay, setExpandedDay] = useState<number | null>(1);

  return (
    <section id="itinerary" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">12天南岛深度环线</h2>
          <p className="text-slate-500 max-w-lg mx-auto">基督城进出，涵盖中线精华与西海岸绝美风光。</p>
        </div>

        <div className="space-y-4">
          {ITINERARY.map((day) => (
            <div 
              key={day.day} 
              className={`bg-white rounded-2xl shadow-sm overflow-hidden border transition-all duration-300 ${
                expandedDay === day.day ? 'border-blue-200 ring-1 ring-blue-100' : 'border-slate-100 hover:border-slate-300'
              }`}
            >
              <button 
                onClick={() => setExpandedDay(expandedDay === day.day ? null : day.day)}
                className="w-full text-left px-6 py-4 flex items-center justify-between focus:outline-none"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm shrink-0 shadow-sm">
                    D{day.day}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800">{day.title}</h3>
                    <p className="text-xs text-slate-500 flex items-center">
                      <MapPin className="w-3 h-3 mr-1" /> {day.route}
                      {day.driveTime && <span className="ml-2 font-medium text-blue-500">· {day.driveTime}</span>}
                    </p>
                  </div>
                </div>
                <ChevronDown className={`w-5 h-5 transition-transform text-slate-400 ${expandedDay === day.day ? 'rotate-180' : ''}`} />
              </button>
              
              {expandedDay === day.day && (
                <div className="grid md:grid-cols-2 gap-8 p-6 pt-0 border-t border-slate-50 animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="space-y-4">
                    <div className="bg-pink-50 rounded-xl p-4 border border-pink-100">
                      <h4 className="text-sm font-bold text-pink-700 flex items-center mb-1 uppercase tracking-wider">
                        <span className="mr-2">💍</span> 蜜月甜点
                      </h4>
                      <p className="text-sm text-slate-700 leading-relaxed">{day.honeyPoint}</p>
                    </div>
                    
                    <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                      <h4 className="text-sm font-bold text-blue-700 flex items-center mb-1 uppercase tracking-wider">
                        <Camera className="w-4 h-4 mr-2" /> 视频素材
                      </h4>
                      <p className="text-sm text-slate-700 leading-relaxed">{day.videoMaterial}</p>
                    </div>

                    <div className="px-1">
                      <h4 className="text-sm font-bold text-slate-800 mb-2">当日详情:</h4>
                      <ul className="space-y-2">
                        {day.details.map((detail, idx) => (
                          <li key={idx} className="text-sm text-slate-600 flex items-start">
                            <CheckCircle className="w-4 h-4 mr-2 text-green-500 shrink-0 mt-0.5" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <div className="relative group overflow-hidden rounded-2xl h-full min-h-[250px] shadow-sm">
                    <img src={day.imageUrl} alt={day.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <p className="text-sm font-serif italic">Day {day.day} Highlight</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ... PhotographySection, AdviceSection, ChatAssistant, and Footer sections follow with minor refinements
const PhotographySection = () => (
  <section id="photography" className="py-24 bg-slate-900 text-white overflow-hidden relative">
    <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
      <Camera className="w-96 h-96 -mr-24 -mt-24" />
    </div>
    
    <div className="max-w-7xl mx-auto px-4 relative">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">蜜月短片拍摄攻略</h2>
        <p className="text-slate-400 max-w-lg mx-auto">用光影记录爱，把12天的回忆剪成电影。</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {PHOTO_TIPS.map((tip, idx) => (
          <div key={idx} className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors">
            <div className="mb-6 p-4 bg-blue-500/20 rounded-2xl w-fit">
              {tip.icon === 'Smartphone' && <Smartphone className="text-blue-400" />}
              {tip.icon === 'Wind' && <Wind className="text-blue-400" />}
              {tip.icon === 'Camera' && <Camera className="text-blue-400" />}
              {tip.icon === 'CloudSun' && <CloudSun className="text-blue-400" />}
              {tip.icon === 'Monitor' && <Monitor className="text-blue-400" />}
            </div>
            <h3 className="text-xl font-bold mb-3">{tip.title}</h3>
            <p className="text-slate-400 leading-relaxed text-sm">{tip.content}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 bg-gradient-to-r from-blue-900/40 to-indigo-900/40 border border-white/10 rounded-3xl p-8 md:p-12">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-serif font-bold mb-6 italic">秋季穿搭建议</h3>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3">
                <div className="w-2 h-2 rounded-full bg-white"></div>
                <span className="text-slate-300">白色裙子/浅色风衣：在深蓝湖水前对比鲜明</span>
              </li>
              <li className="flex items-center space-x-3">
                <div className="w-2 h-2 rounded-full bg-red-500"></div>
                <span className="text-slate-300">红色围巾/配饰：金黄落叶中的点睛之笔</span>
              </li>
              <li className="flex items-center space-x-3">
                <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                <span className="text-slate-300">亮色户外装：徒步与峡湾巡游时的活力感</span>
              </li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1494548162494-384bba4ab999?auto=format&fit=crop&q=80&w=400" className="rounded-2xl shadow-lg rotate-3 border border-white/10" alt="Photography Ref" />
            <img src="https://images.unsplash.com/photo-1527668752968-14dc70a27c95?auto=format&fit=crop&q=80&w=400" className="rounded-2xl shadow-lg -rotate-3 border border-white/10" alt="Photography Ref" />
          </div>
        </div>
      </div>
    </div>
  </section>
);

const AdviceSection = () => (
  <section id="tips" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid md:grid-cols-2 gap-16">
        <div>
          <h2 className="text-3xl font-serif font-bold mb-8 flex items-center">
            <DollarSign className="mr-3 text-blue-600" /> 省钱秘籍 (5万内)
          </h2>
          <div className="grid gap-6">
            {SAVING_TIPS.map((tip, idx) => (
              <div key={idx} className="flex space-x-4 p-6 bg-slate-50 rounded-2xl border border-transparent hover:border-blue-100 transition-all">
                <div className="text-blue-600 shrink-0">{tip.icon}</div>
                <div>
                  <h3 className="font-bold mb-1">{tip.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{tip.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-serif font-bold mb-8 flex items-center">
            <Info className="mr-3 text-amber-600" /> 关键行前提醒
          </h2>
          <div className="grid gap-6">
            {REMINDERS.map((rem, idx) => (
              <div key={idx} className="flex space-x-4 p-6 border border-slate-100 rounded-2xl hover:border-amber-200 hover:bg-amber-50/30 transition-all">
                <div className="text-amber-600 shrink-0">{rem.icon}</div>
                <div>
                  <h3 className="font-bold mb-1">{rem.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{rem.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ChatAssistant = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'ai', text: 'Kia Ora! 我是你的新西兰旅行管家。借助最新的 Google Maps 与实时搜索技术，我可以为你推荐具体的餐厅、查询最新路况或天气。想了解哪里？' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMessage = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      let location = null;
      try {
        const position = await new Promise<GeolocationPosition>((res, rej) => 
          navigator.geolocation.getCurrentPosition(res, rej, { timeout: 3000 })
        );
        location = { latitude: position.coords.latitude, longitude: position.coords.longitude };
      } catch (e) {
        console.warn("Geolocation failed or was denied", e);
      }

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: userMessage,
        config: {
          tools: [{ googleMaps: {} }, { googleSearch: {} }],
          toolConfig: location ? {
            retrievalConfig: { latLng: location }
          } : undefined,
          systemInstruction: `
            你是一个专业的新西兰旅游顾问，专门负责解答关于“新西兰南岛12日自驾蜜月攻略”相关的问题。
            你可以使用 Google Maps 查找具体的地点、餐厅或酒店。
            你可以使用 Google Search 查找最新的天气、路况或渡轮信息。
            攻略核心：4月秋季自驾、基督城进出、库克山/皇后镇、2人5万预算。
            重要提醒：驾驶左侧行驶、注意右转交规、NZeTA签证。
            针对上海出发的旅客，如果问到航班，可以推荐纽航或东航。
            保持热情、专业且语气浪漫。
          `
        }
      });
      
      const aiText = response.text || '对不起，我暂时无法处理您的请求。';
      
      const links: ChatMessage['links'] = [];
      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      if (chunks) {
        chunks.forEach((chunk: any) => {
          if (chunk.maps) {
            links.push({ title: chunk.maps.title || '查看地图', uri: chunk.maps.uri, type: 'map' });
          } else if (chunk.web) {
            links.push({ title: chunk.web.title || '查看网页', uri: chunk.web.uri, type: 'search' });
          }
        });
      }

      setMessages(prev => [...prev, { role: 'ai', text: aiText, links: links.length > 0 ? links : undefined }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'ai', text: '抱歉，连接到管家核心系统失败，请稍后再试。' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="ai-assistant" className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col h-[650px] border border-slate-200">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white flex items-center justify-between shadow-md">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-md border border-white/30">
                <Navigation className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg">新西兰智能旅行管家</h3>
                <p className="text-xs text-blue-100 opacity-80 flex items-center">
                  <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
                  集成 Google Maps & Search 支持
                </p>
              </div>
            </div>
          </div>
          
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
                <div className={`max-w-[85%] rounded-2xl px-5 py-3 text-sm leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                  ? 'bg-blue-600 text-white shadow-blue-200/50' 
                  : 'bg-white text-slate-700 border border-slate-200'
                }`}>
                  {msg.text}
                  
                  {msg.links && (
                    <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap gap-2">
                      {msg.links.map((link, idx) => (
                        <a 
                          key={idx} 
                          href={link.uri} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-lg text-[10px] font-medium transition-colors border border-slate-200 group"
                        >
                          {link.type === 'map' ? <MapIcon className="w-3 h-3 text-red-500" /> : <Search className="w-3 h-3 text-blue-500" />}
                          <span className="max-w-[150px] truncate">{link.title}</span>
                          <ExternalLink className="w-2.5 h-2.5 opacity-40 group-hover:opacity-100" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-200 rounded-2xl px-4 py-3 flex space-x-1 shadow-sm">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce delay-100"></div>
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            )}
          </div>
          
          <div className="p-4 bg-white border-t border-slate-100 shadow-[0_-1px_10px_rgba(0,0,0,0.02)]">
            <div className="relative flex items-center">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="搜索库克山天气、上海出发航班信息..."
                className="w-full pl-4 pr-12 py-3.5 bg-slate-100 border border-transparent rounded-2xl text-sm focus:ring-2 focus:ring-blue-500/30 focus:bg-white transition-all outline-none"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="absolute right-2 p-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:bg-slate-300 shadow-md"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 64; 
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(id);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'budget', 'route-map', 'itinerary', 'activities', 'photography', 'tips', 'ai-assistant'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop - 70;
          const bottom = top + element.offsetHeight;
          if (scrollPosition >= top && scrollPosition <= bottom) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen selection:bg-blue-100 selection:text-blue-900 overflow-x-hidden bg-white">
      <Navbar activeSection={activeSection} onNavClick={scrollToSection} />
      
      <main>
        <Hero onActionClick={scrollToSection} />
        <BudgetSection />
        <section id="route-map" className="py-24 bg-white max-w-7xl mx-auto px-4">
          <RouteMap />
        </section>
        <ItinerarySection />
        <ActivitySection />
        <PhotographySection />
        <AdviceSection />
        <ChatAssistant />
      </main>

      <footer className="bg-slate-900 text-slate-400 py-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <Navigation className="text-blue-500 w-6 h-6" />
            <span className="font-serif text-white text-xl font-bold tracking-wider">Pure NZ Odyssey</span>
          </div>
          <p className="text-xs opacity-40 uppercase tracking-[0.2em]">
            Dedicated to Shanghai Travelers · 2024 New Zealand South Island Odyssey
          </p>
        </div>
      </footer>
    </div>
  );
}
