import React, { useState, useEffect } from 'react';
import { 
  BookOpen, Brain, Target, Network, Layers, AlertTriangle, 
  LineChart, Palette, ArrowRight, Activity, MousePointer2, Sparkles, ChevronRight, SlidersHorizontal, Focus , Layout, DivideCircle, PlusCircle, CheckCircle2, Monitor, Tablet , Smartphone, XCircle , Zap,Eye  , ImageIcon , PlaySquare ,ListChecks ,Database , ArrowDown ,ShieldCheck ,Settings ,Cpu ,Code ,Wrench ,GraduationCap ,
} from 'lucide-react';

const CustomStyles = () => (
  <style>
    {`
      @keyframes drawPath {
        0% { stroke-dashoffset: 1000; }
        100% { stroke-dashoffset: 0; }
      }
        @keyframes flowData {
        0% { stroke-dashoffset: 20; }
        100% { stroke-dashoffset: 0; }
      }
      .animate-draw {
        stroke-dasharray: 1000;
        animation: drawPath 3s ease-in-out infinite alternate;
      }
        .animate-flow {
        stroke-dasharray: 10;
        animation: flowData 1s linear infinite;
      }
      .math-grid {
        background-image: 
          linear-gradient(to right, #f1f5f9 1px, transparent 1px),
          linear-gradient(to bottom, #f1f5f9 1px, transparent 1px);
        background-size: 20px 20px;
      }
    `}
  </style>
);

// --- VISUAL COMPONENTS ---

const VisualCover = () => (
  <div className="relative w-full h-64 bg-slate-900 rounded-xl overflow-hidden flex items-center justify-center shadow-inner">
    <div className="absolute inset-0 opacity-20">
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
    <div className="relative z-10 flex flex-col items-center animate-pulse">
      <div className="flex items-center space-x-6 mb-4">
        <Brain className="w-16 h-16 text-blue-400" />
        <span className="text-3xl text-slate-300 font-light">+</span>
        <BookOpen className="w-16 h-16 text-emerald-400" />
        <span className="text-3xl text-slate-300 font-light">+</span>
        <LineChart className="w-16 h-16 text-purple-400" />
      </div>
      <div className="text-center mt-6">
        <div className="inline-flex items-center space-x-2 bg-slate-800/80 px-4 py-2 rounded-full border border-slate-700">
          <Sparkles className="w-5 h-5 text-yellow-400" />
          <span className="text-slate-200 font-medium tracking-wide">Síntesis Cognitiva Activada</span>
        </div>
      </div>
    </div>
  </div>
);

const VisualRadial = () => (
  <div className="w-full h-72 bg-white rounded-xl flex items-center justify-center p-4 border border-slate-200 shadow-sm relative">
    <svg className="w-full h-full" viewBox="0 0 400 300">
      {/* Lines */}
      <line x1="200" y1="150" x2="100" y2="70" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 4" />
      <line x1="200" y1="150" x2="300" y2="70" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 4" />
      <line x1="200" y1="150" x2="60" y2="180" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 4" />
      <line x1="200" y1="150" x2="340" y2="180" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 4" />
      <line x1="200" y1="150" x2="200" y2="250" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 4" />
      
      {/* Central Node */}
      <circle cx="200" cy="150" r="45" fill="#3b82f6" className="animate-pulse" />
      <text x="200" y="145" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">PROMPT</text>
      <text x="200" y="160" textAnchor="middle" fill="white" fontSize="10">CENTRAL</text>

      {/* Output Nodes */}
      <g transform="translate(100, 70)">
        <circle cx="0" cy="0" r="35" fill="#10b981" opacity="0.9" />
        <text x="0" y="0" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold" dy="4">Simuladores</text>
      </g>
      <g transform="translate(300, 70)">
        <circle cx="0" cy="0" r="35" fill="#8b5cf6" opacity="0.9" />
        <text x="0" y="0" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold" dy="4">Gráficas</text>
      </g>
      <g transform="translate(60, 180)">
        <circle cx="0" cy="0" r="35" fill="#f59e0b" opacity="0.9" />
        <text x="0" y="0" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold" dy="4">Apps</text>
      </g>
      <g transform="translate(340, 180)">
        <circle cx="0" cy="0" r="35" fill="#ec4899" opacity="0.9" />
        <text x="0" y="0" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold" dy="4">Videos</text>
      </g>
      <g transform="translate(200, 250)">
        <circle cx="0" cy="0" r="35" fill="#06b6d4" opacity="0.9" />
        <text x="0" y="-4" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">Exp.</text>
        <text x="0" y="8" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">Interactivas</text>
      </g>
    </svg>
  </div>
);

const VisualSplit = () => (
  <div className="flex flex-col md:flex-row w-full h-80 rounded-xl overflow-hidden shadow-md">
    {/* Bad / Saturated */}
    <div className="flex-1 bg-red-50 p-6 flex flex-col justify-center border-r border-red-200">
      <h4 className="text-red-700 font-bold mb-4 text-center">Enfoque Tradicional (Saturado)</h4>
      <div className="font-serif text-lg text-slate-800 text-center leading-loose opacity-80 blur-[1px]">
        f(x) = ∫[a,b] (x³ - 2x² + 5x - 7)dx<br/>
        lim(x→∞) [ (1 + 1/x)^x ] = e<br/>
        ∑(n=1 to ∞) (1/n²) = π²/6<br/>
        d/dx [u(x)v(x)] = u'(x)v(x) + u(x)v'(x)
      </div>
      <div className="mt-4 flex justify-center">
        <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded">Alta Carga Cognitiva</span>
      </div>
    </div>
    {/* Good / Visual */}
    <div className="flex-1 bg-emerald-50 p-6 flex flex-col justify-center items-center">
      <h4 className="text-emerald-700 font-bold mb-4 text-center">Enfoque Visual (Intuitivo)</h4>
      <svg width="150" height="100" viewBox="0 0 150 100" className="overflow-visible">
        <path d="M 10 90 Q 50 10 100 50 T 140 20" fill="none" stroke="#10b981" strokeWidth="4" className="path-draw" />
        <line x1="10" y1="10" x2="10" y2="90" stroke="#94a3b8" strokeWidth="2" />
        <line x1="10" y1="90" x2="140" y2="90" stroke="#94a3b8" strokeWidth="2" />
        {/* Area simulation */}
        <path d="M 10 90 Q 50 10 100 50 L 100 90 L 10 90 Z" fill="#34d399" opacity="0.3" />
      </svg>
      <div className="mt-6 flex justify-center">
        <span className="bg-emerald-100 text-emerald-800 text-xs px-2 py-1 rounded">Estructura Perceptible</span>
      </div>
    </div>
  </div>
);


const VisualConceptMap = () => (
  <div className="w-full bg-slate-50 rounded-xl p-6 border border-slate-200">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
      <div className="col-span-1 flex justify-center">
        <Brain className="w-32 h-32 text-indigo-500" />
      </div>
      <div className="col-span-2 space-y-3">
        {[
          { text: "Pensamiento Visual", desc: "Identificación de patrones" },
          { text: "Aprendizaje Multimedia", desc: "Texto + Imagen integrados" },
          { text: "Dual Coding Theory", desc: "Procesamiento simultáneo verbal/visual" },
          { text: "Carga Cognitiva", desc: "Optimización de recursos mentales" }
        ].map((item, idx) => (
          <div key={idx} className="flex items-center space-x-4 bg-white p-3 rounded-lg shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
              {idx + 1}
            </div>
            <div>
              <h5 className="font-semibold text-slate-800">{item.text}</h5>
              <p className="text-sm text-slate-500">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const VisualBrainNetwork = () => (
  <div className="w-full h-64 bg-[#0f172a] rounded-xl flex items-center justify-center relative overflow-hidden">
    <svg className="w-full h-full" viewBox="0 0 500 200">
      {/* Glowing network lines */}
      <path d="M 100 100 Q 150 50 250 100 T 400 100" fill="none" stroke="rgba(56, 189, 248, 0.4)" strokeWidth="2" />
      <path d="M 100 100 Q 200 150 250 100 T 400 100" fill="none" stroke="rgba(167, 139, 250, 0.4)" strokeWidth="2" />
      
      {/* Animated nodes simulating neurons to geometry */}
      <circle cx="100" cy="100" r="8" fill="#38bdf8" className="animate-pulse" />
      <polygon points="250,85 265,110 235,110" fill="#a78bfa" className="animate-bounce" />
      <rect x="390" y="90" width="20" height="20" fill="#fbbf24" className="animate-pulse" />
      
      <text x="100" y="125" fill="#94a3b8" fontSize="12" textAnchor="middle">Estímulo</text>
      <text x="250" y="135" fill="#94a3b8" fontSize="12" textAnchor="middle">Relación Espacial</text>
      <text x="400" y="125" fill="#94a3b8" fontSize="12" textAnchor="middle">Concepto Geométrico</text>
    </svg>
  </div>
);

const VisualFlowchart = () => (
  <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-4 p-8 bg-slate-50 rounded-xl border border-slate-200">
    <div className="bg-blue-600 text-white p-4 rounded-lg shadow-lg w-48 text-center flex flex-col items-center">
      <BookOpen className="w-8 h-8 mb-2 opacity-80" />
      <span className="font-bold">Prompt Educativo</span>
      <span className="text-xs mt-1 text-blue-200">Instrucción Estratégica</span>
    </div>
    
    <div className="flex flex-col items-center">
      <ArrowRight className="text-slate-400 w-8 h-8 hidden md:block" />
      <Activity className="text-slate-400 w-8 h-8 md:hidden animate-pulse" />
    </div>

    <div className="bg-purple-600 text-white p-4 rounded-lg shadow-lg w-48 text-center flex flex-col items-center">
      <Brain className="w-8 h-8 mb-2 opacity-80" />
      <span className="font-bold">Sistema IA</span>
      <span className="text-xs mt-1 text-purple-200">Procesamiento</span>
    </div>

    <div className="flex flex-col items-center">
      <ArrowRight className="text-slate-400 w-8 h-8 hidden md:block" />
      <Activity className="text-slate-400 w-8 h-8 md:hidden animate-pulse" />
    </div>

    <div className="bg-emerald-600 text-white p-4 rounded-lg shadow-lg w-48 text-center flex flex-col items-center border-4 border-emerald-300 border-opacity-50">
      <Network className="w-8 h-8 mb-2 opacity-80" />
      <span className="font-bold">Experiencia Visual</span>
      <span className="text-xs mt-1 text-emerald-200">Aprendizaje Activo</span>
    </div>
  </div>
);

const VisualModular = () => (
  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 bg-slate-100 p-6 rounded-xl border border-slate-200">
    {[
      { title: "Rol", color: "bg-blue-500", icon: <Target className="w-5 h-5"/> },
      { title: "Objetivo", color: "bg-emerald-500", icon: <Target className="w-5 h-5"/> },
      { title: "Contexto", color: "bg-purple-500", icon: <Layers className="w-5 h-5"/> },
      { title: "Restricciones", color: "bg-red-500", icon: <AlertTriangle className="w-5 h-5"/> },
      { title: "Formato", color: "bg-orange-500", icon: <Layers className="w-5 h-5"/> },
      { title: "Criterios Pedagógicos", color: "bg-indigo-500", icon: <BookOpen className="w-5 h-5"/> },
    ].map((block, idx) => (
      <div key={idx} className={`${block.color} text-white p-4 rounded-lg shadow-md flex flex-col items-center justify-center transform hover:-translate-y-1 transition-transform cursor-pointer`}>
        {block.icon}
        <span className="mt-2 font-semibold text-center text-sm">{block.title}</span>
      </div>
    ))}
  </div>
);


const VisualDecorationVsFunction = () => {
  const [showDecoration, setShowDecoration] = useState(true);
  
  return (
    <div className="w-full flex flex-col items-center p-6 bg-slate-50 rounded-xl border border-slate-200">
      <div className="flex space-x-4 mb-6 bg-slate-200 p-1 rounded-lg">
        <button 
          onClick={() => setShowDecoration(true)}
          className={`px-4 py-2 rounded-md font-medium text-sm transition-colors ${showDecoration ? 'bg-white shadow text-red-600' : 'text-slate-600 hover:bg-slate-300'}`}
        >
          ❌ Decoración Superficial
        </button>
        <button 
          onClick={() => setShowDecoration(false)}
          className={`px-4 py-2 rounded-md font-medium text-sm transition-colors ${!showDecoration ? 'bg-white shadow text-emerald-600' : 'text-slate-600 hover:bg-slate-300'}`}
        >
          ✅ Función Pedagógica
        </button>
      </div>
      
      <div className="w-full h-64 bg-white rounded-xl shadow-inner border border-slate-200 flex items-center justify-center relative overflow-hidden transition-all duration-500">
        {showDecoration ? (
          // Decoration: Lots of useless noise, gradients, random shapes
          <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-tr from-pink-200 via-purple-200 to-indigo-200">
            <div className="absolute top-4 left-4 text-4xl opacity-50">✨</div>
            <div className="absolute bottom-4 right-4 text-4xl opacity-50">🌟</div>
            <div className="w-32 h-32 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 blur-xl absolute opacity-60"></div>
            <div className="z-10 bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-2xl border border-white">
              <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                La Derivada
              </h3>
              <p className="text-xs text-slate-500 mt-2 text-center">¡Qué bonita se ve!</p>
            </div>
          </div>
        ) : (
          // Function: Clear graph showing relationship
          <div className="w-full h-full flex items-center justify-center relative p-8">
            <svg width="100%" height="100%" viewBox="0 0 300 150">
              {/* Axes */}
              <line x1="20" y1="130" x2="280" y2="130" stroke="#94a3b8" strokeWidth="2" />
              <line x1="20" y1="20" x2="20" y2="130" stroke="#94a3b8" strokeWidth="2" />
              {/* Curve */}
              <path d="M 20 110 Q 150 110 250 30" fill="none" stroke="#3b82f6" strokeWidth="3" />
              {/* Tangent line */}
              <line x1="65" y1="130" x2="275" y2="30" stroke="#ef4444" strokeWidth="2" strokeDasharray="5 5" />
              <circle cx="170" cy="80" r="5" fill="#ef4444" />
              <text x="175" y="95" fill="#ef4444" fontSize="12" fontWeight="bold">Pendiente (f'x)</text>
            </svg>
          </div>
        )}
      </div>
    </div>
  );
};

const VisualMathGallery = () => (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
    {[
      { title: "Funciones", icon: <LineChart className="w-8 h-8 text-blue-500"/>, desc: "Curvas dinámicas" },
      { title: "Derivadas", icon: <Activity className="w-8 h-8 text-red-500"/>, desc: "Pendientes y tasas" },
      { title: "Integrales", icon: <Layers className="w-8 h-8 text-emerald-500"/>, desc: "Áreas acumuladas" },
      { title: "Vectores", icon: <ArrowRight className="w-8 h-8 text-purple-500"/>, desc: "Magnitudes espaciales" }
    ].map((item, idx) => (
      <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center hover:shadow-md transition-shadow">
        <div className="p-3 bg-slate-50 rounded-full mb-3">
          {item.icon}
        </div>
        <h5 className="font-bold text-slate-800 text-sm mb-1">{item.title}</h5>
        <p className="text-xs text-slate-500">{item.desc}</p>
      </div>
    ))}
  </div>
);

const VisualVariablesInteract = () => {
  const [activeVar, setActiveVar] = useState('color');
  
  const getStyle = () => {
    switch(activeVar) {
      case 'color': return "w-16 h-16 rounded-full bg-blue-500 transition-colors duration-1000";
      case 'posicion': return "w-16 h-16 rounded-full bg-indigo-500 translate-x-32 transition-transform duration-1000";
      case 'tamaño': return "w-32 h-32 rounded-full bg-indigo-500 transition-all duration-1000";
      case 'movimiento': return "w-16 h-16 rounded-full bg-indigo-500 animate-bounce";
      case 'escala': return "w-16 h-32 rounded-full bg-indigo-500 transition-all duration-1000";
      default: return "w-16 h-16 rounded-full bg-indigo-500";
    }
  };

  return (
    <div className="w-full flex flex-col items-center bg-slate-50 p-6 rounded-xl border border-slate-200">
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {['color', 'posicion', 'tamaño', 'movimiento', 'escala'].map(v => (
          <button
            key={v}
            onClick={() => setActiveVar(v)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium capitalize transition-colors ${
              activeVar === v ? 'bg-indigo-600 text-white shadow-md' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
            }`}
          >
            {v}
          </button>
        ))}
      </div>
      <div className="w-full h-72 bg-white rounded-lg border border-slate-200 flex items-center justify-start p-8 overflow-hidden relative shadow-inner">
        <div className="absolute left-1/2 h-full flex flex-col justify-center">
           <div className={getStyle()}></div>
        </div>
        
        {/* Context lines to show position/scale changes clearly */}
        <div className="absolute inset-0 pointer-events-none opacity-10">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid2" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="black" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid2)" />
          </svg>
        </div>
      </div>
    </div>
  );
};


const VisualInteractiveTangent = () => {
  const [xVal, setXVal] = useState(150);

  // Math logic for Parabola and Tangent Line
  // Parabola: y = 150 - 0.005 * (x - 150)^2
  const px = xVal;
  const py = 150 - 0.005 * Math.pow(xVal - 150, 2);
  
  // Derivative (slope m): dy/dx = -0.01 * (x - 150)
  const m = -0.01 * (xVal - 150);
  
  // Tangent line endpoints for SVG (y - y1 = m(x - x1))
  const x1 = 0;
  const y1 = py + m * (x1 - px);
  const x2 = 300;
  const y2 = py + m * (x2 - px);

  return (
    <div className="w-full flex flex-col items-center bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
      <div className="w-full h-64 bg-slate-50 rounded-lg relative overflow-hidden math-grid border border-slate-200 mb-6">
        <svg viewBox="0 0 300 200" className="w-full h-full overflow-visible">
          {/* Parabola Curve */}
          <path 
            d="M 0 37.5 Q 150 262.5 300 37.5" 
            fill="none" 
            stroke="#3b82f6" 
            strokeWidth="3" 
          />
          {/* Tangent Line */}
          <line 
            x1={x1} y1={y1} x2={x2} y2={y2} 
            stroke="#ef4444" 
            strokeWidth="2" 
            strokeDasharray="4 4"
          />
          {/* Tangent Point */}
          <circle cx={px} cy={py} r="6" fill="#ef4444" className="shadow-lg" />
          <text x={px + 10} y={py - 10} fill="#ef4444" fontSize="12" fontWeight="bold">
            m = {m.toFixed(2)}
          </text>
        </svg>
      </div>
      
      <div className="w-full max-w-md flex flex-col items-center space-y-2">
        <div className="flex items-center space-x-3 w-full">
          <SlidersHorizontal className="w-5 h-5 text-slate-400" />
          <input 
            type="range" 
            min="50" max="250" 
            value={xVal} 
            onChange={(e) => setXVal(Number(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
        </div>
        <span className="text-sm font-medium text-slate-500">
          Desliza para explorar el cambio de la pendiente
        </span>
      </div>
    </div>
  );
};
const VisualConceptualAnimation = () => {
  const parabolaPath = `
  M 20 30
  Q 100 180 180 30
`;

  return (
    <div className="flex flex-col md:flex-row w-full h-80 rounded-xl overflow-hidden shadow-md">
      {/* Decorative (Bad) */}
      <div className="flex-1 bg-red-50 p-6 flex flex-col items-center border-r border-red-200 relative overflow-hidden">
        <h4 className="text-red-700 font-bold mb-4 z-10 bg-white/80 px-3 py-1 rounded-full text-sm shadow-sm">
          ❌ Decoración Distractora
        </h4>

        <div className="absolute inset-0 flex items-center justify-center opacity-40">
          <div className="w-24 h-24 bg-pink-400 rounded-lg animate-[spin_3s_linear_infinite] mix-blend-multiply absolute"></div>
          <div className="w-32 h-32 bg-yellow-400 rounded-full animate-pulse mix-blend-multiply absolute left-10"></div>
          <div className="w-20 h-20 bg-purple-400 rotate-45 animate-bounce mix-blend-multiply absolute bottom-10 right-10"></div>
        </div>

        <div className="z-10 mt-auto bg-white p-4 rounded-lg shadow-sm border border-red-100 text-center">
          <span className="text-2xl font-bold text-slate-800">f(x) = x²</span>
          <p className="text-xs text-slate-500 mt-1">
            Animaciones irrelevantes saturan
          </p>
        </div>
      </div>

      {/* Conceptual (Good) */}
      <div className="flex-1 bg-emerald-50 p-6 flex flex-col items-center relative overflow-hidden">
        <h4 className="text-emerald-700 font-bold mb-4 z-10 bg-white/80 px-3 py-1 rounded-full text-sm shadow-sm">
          ✅ Cambio Matemático
        </h4>

        <div className="w-full h-full flex items-center justify-center">
          <svg viewBox="0 0 200 150" className="w-full h-full overflow-visible">
            {/* Axes */}
            <line x1="20" y1="130" x2="180" y2="130" stroke="#94a3b8" strokeWidth="2" />
            <line x1="20" y1="20" x2="20" y2="130" stroke="#94a3b8" strokeWidth="2" />

            {/* Area under parabola */}
            <path
              d={`${parabolaPath} L 180 130 L 20 130 Z`}
              fill="#10b98122"
              className="animate-fadeIn"
            />

            {/* Parabola x² */}
            <path
              d={parabolaPath}
              fill="none"
              stroke="#10b981"
              strokeWidth="4"
              strokeLinecap="round"
              className="animate-draw"
            />

            {/* Moving point following the same path */}
            <circle r="5" fill="#059669">
              <animateMotion
                dur="3s"
                repeatCount="indefinite"
                path={parabolaPath}
              />
            </circle>
          </svg>
        </div>

        <div className="z-10 bg-white px-4 py-2 rounded-lg shadow-sm border border-emerald-100 mt-2">
          <p className="text-xs text-slate-600 font-medium">
            La animación explica el crecimiento cuadrático
          </p>
        </div>
      </div>
    </div>
  );
};

const VisualMayerPrinciples = () => {
  const principles = [
    { name: "Coherencia", desc: "Eliminar material extraño", icon: <Focus className="w-5 h-5 text-blue-500"/> },
    { name: "Señalización", desc: "Destacar ideas clave", icon: <MousePointer2 className="w-5 h-5 text-amber-500"/> },
    { name: "Segmentación", desc: "Dividir en pasos", icon: <Layout className="w-5 h-5 text-emerald-500"/> },
    { name: "Contigüidad", desc: "Texto e imagen juntos espacio y tiempo", icon: <Layers className="w-5 h-5 text-purple-500"/> },
    { name: "Redundancia", desc: "Evitar exceso repetitivo", icon: <DivideCircle className="w-5 h-5 text-red-500"/> },
  ];

  return (
    <div className="w-full bg-slate-50 p-6 rounded-xl border border-slate-200">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {principles.map((p, idx) => (
          <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
            <div className="bg-slate-50 p-3 rounded-full mb-3">
              {p.icon}
            </div>
            <h5 className="font-bold text-slate-800 text-sm">{p.name}</h5>
            <p className="text-xs text-slate-500 mt-1">{p.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const VisualCognitiveScaffolding = () => {
  const [step, setStep] = useState(1);
  const maxSteps = 3;

  return (
    <div className="w-full h-80 flex flex-col items-center bg-white p-6 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden">
      <div className="flex-1 w-full relative flex items-end justify-center pb-8">
        
        {/* Step 1: Base */}
        <div className={`absolute bottom-8 left-1/4 w-32 bg-indigo-100 border-2 border-indigo-400 rounded-t-lg transition-all duration-500 flex flex-col items-center justify-end p-2 ${step >= 1 ? 'h-16 opacity-100' : 'h-0 opacity-0'}`}>
          <span className="text-xs font-bold text-indigo-800">Concepto Visual</span>
        </div>

        {/* Step 2: Intermediate */}
        <div className={`absolute bottom-8 left-1/2 -ml-16 w-32 bg-purple-100 border-2 border-purple-400 rounded-t-lg transition-all duration-700 flex flex-col items-center justify-start pt-2 ${step >= 2 ? 'h-32 opacity-100' : 'h-0 opacity-0'}`}>
          <span className="text-xs font-bold text-purple-800">Relación Simbólica</span>
          {step >= 2 && <ArrowRight className="w-4 h-4 text-purple-400 my-2 transform rotate-90" />}
        </div>

        {/* Step 3: Advanced */}
        <div className={`absolute bottom-8 right-1/4 w-32 bg-emerald-100 border-2 border-emerald-400 rounded-t-lg transition-all duration-1000 flex flex-col items-center justify-start pt-2 ${step >= 3 ? 'h-48 opacity-100' : 'h-0 opacity-0'}`}>
          <span className="text-xs font-bold text-emerald-800 text-center px-1">Aplicación Matemática</span>
          {step >= 3 && <Activity className="w-6 h-6 text-emerald-500 mt-4 animate-pulse" />}
        </div>

        {/* Base Floor */}
        <div className="absolute bottom-6 w-3/4 h-2 bg-slate-300 rounded-full"></div>
      </div>

      <div className="mt-4">
        <button 
          onClick={() => setStep(s => s >= maxSteps ? 1 : s + 1)}
          className="flex items-center space-x-2 bg-slate-800 text-white px-6 py-2 rounded-full hover:bg-slate-700 transition-colors shadow-md"
        >
          <span>{step >= maxSteps ? 'Reiniciar Andamiaje' : 'Añadir Nivel de Complejidad'}</span>
          {step < maxSteps && <PlusCircle className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
};

const VisualPedagogicalTemplate = () => (
  <div className="w-full h-80 bg-slate-50 rounded-xl flex items-center justify-center relative p-4 border border-slate-200">
    <div className="absolute inset-0 opacity-10 math-grid"></div>
    
    <div className="relative w-full max-w-lg h-full">
      {/* Central Profile */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-blue-600 rounded-full shadow-xl flex flex-col items-center justify-center text-white z-20 border-4 border-white">
        <Brain className="w-10 h-10 mb-1" />
        <span className="font-bold text-sm">Estudiante</span>
      </div>

      {/* Connection Lines */}
      <svg className="absolute inset-0 w-full h-full z-10" pointerEvents="none">
        <line x1="50%" y1="50%" x2="20%" y2="25%" stroke="#cbd5e1" strokeWidth="3" strokeDasharray="5 5" />
        <line x1="50%" y1="50%" x2="80%" y2="25%" stroke="#cbd5e1" strokeWidth="3" strokeDasharray="5 5" />
        <line x1="50%" y1="50%" x2="20%" y2="75%" stroke="#cbd5e1" strokeWidth="3" strokeDasharray="5 5" />
        <line x1="50%" y1="50%" x2="80%" y2="75%" stroke="#cbd5e1" strokeWidth="3" strokeDasharray="5 5" />
      </svg>

      {/* Cards */}
      <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-md border-l-4 border-emerald-500 w-40 z-20">
        <span className="text-xs text-slate-400 font-bold uppercase block mb-1">Ya sabe</span>
        <span className="text-sm font-medium text-slate-700">Conceptos Base</span>
      </div>

      <div className="absolute top-4 right-4 bg-white p-3 rounded-lg shadow-md border-l-4 border-indigo-500 w-40 z-20">
        <span className="text-xs text-slate-400 font-bold uppercase block mb-1">Debe comprender</span>
        <span className="text-sm font-medium text-slate-700">Objetivo Cognitivo</span>
      </div>

      <div className="absolute bottom-4 left-4 bg-white p-3 rounded-lg shadow-md border-l-4 border-red-500 w-40 z-20">
        <span className="text-xs text-slate-400 font-bold uppercase block mb-1">Suele confundir</span>
        <span className="text-sm font-medium text-slate-700">Errores Frecuentes</span>
      </div>

      <div className="absolute bottom-4 right-4 bg-white p-3 rounded-lg shadow-md border-l-4 border-amber-500 w-40 z-20">
        <span className="text-xs text-slate-400 font-bold uppercase block mb-1">Necesita visualizar</span>
        <span className="text-sm font-medium text-slate-700">Estrategia Gráfica</span>
      </div>
    </div>
  </div>
);

const VisualAIApps = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-100 p-6 rounded-xl border border-slate-200">
    
    {/* Simulator Mockup */}
    <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden flex flex-col h-48 transform hover:-translate-y-1 transition-transform">
      <div className="bg-slate-800 px-3 py-2 flex items-center space-x-2">
        <div className="w-3 h-3 rounded-full bg-red-400"></div>
        <div className="w-3 h-3 rounded-full bg-amber-400"></div>
        <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
        <span className="text-[10px] text-slate-300 ml-2 font-mono">Simulador.jsx</span>
      </div>
      <div className="flex-1 p-4 flex flex-col items-center justify-center">
        <svg viewBox="0 0 100 50" className="w-full h-20 mb-2">
          <circle cx="20" cy="25" r="10" fill="#3b82f6" />
          <line x1="30" y1="25" x2="70" y2="25" stroke="#94a3b8" strokeWidth="2" />
          <circle cx="80" cy="25" r="15" fill="#ef4444" opacity="0.8" />
        </svg>
        <div className="w-full h-2 bg-slate-200 rounded-full mt-2">
          <div className="w-2/3 h-full bg-blue-500 rounded-full"></div>
        </div>
      </div>
    </div>

    {/* Graphing App Mockup */}
    <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden flex flex-col h-48 transform hover:-translate-y-1 transition-transform">
      <div className="bg-slate-800 px-3 py-2 flex items-center space-x-2">
        <div className="w-3 h-3 rounded-full bg-slate-600"></div>
        <span className="text-[10px] text-slate-300 ml-2 font-mono">Graficadora Dinámica</span>
      </div>
      <div className="flex-1 p-4 flex flex-col items-center justify-center math-grid">
        <svg viewBox="0 0 100 80" className="w-full h-full">
          <path d="M 0 10 Q 50 0 100 80" fill="none" stroke="#10b981" strokeWidth="3" />
          <path d="M 0 20 Q 50 50 100 0" fill="none" stroke="#8b5cf6" strokeWidth="3" />
        </svg>
      </div>
    </div>

    {/* Interactive Exercise Mockup */}
    <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden flex flex-col h-48 transform hover:-translate-y-1 transition-transform">
      <div className="bg-slate-800 px-3 py-2 flex items-center space-x-2">
        <div className="w-3 h-3 rounded-full bg-slate-600"></div>
        <span className="text-[10px] text-slate-300 ml-2 font-mono">Ejercicio Interactivo</span>
      </div>
      <div className="flex-1 p-4 flex flex-col justify-center space-y-3">
        <div className="h-6 bg-slate-100 rounded flex items-center justify-center">
           <span className="text-sm font-bold text-slate-700">2x + 4 = 10</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="h-8 bg-blue-50 border border-blue-200 rounded flex items-center justify-center text-xs text-blue-700 cursor-pointer">x = 2</div>
          <div className="h-8 bg-slate-50 border border-slate-200 rounded flex items-center justify-center text-xs text-slate-500">x = 3</div>
          <div className="h-8 bg-emerald-50 border border-emerald-200 rounded flex items-center justify-center text-xs text-emerald-700 font-bold"><CheckCircle2 className="w-4 h-4 mr-1"/> ¡Correcto!</div>
        </div>
      </div>
    </div>

  </div>
);

const VisualResponsiveConstraints = () => (
  <div className="w-full h-72 flex items-end justify-center bg-slate-50 rounded-xl border border-slate-200 p-6 space-x-4">
    
    {/* Desktop */}
    <div className="w-48 h-40 bg-slate-800 rounded-t-xl border-x-8 border-t-8 border-slate-700 flex flex-col overflow-hidden relative shadow-lg">
      <div className="w-full h-3 bg-slate-900 flex items-center px-1 space-x-1">
        <div className="w-1.5 h-1.5 rounded-full bg-slate-600"></div>
      </div>
      <div className="flex-1 bg-white flex p-2 space-x-2">
         <div className="w-1/3 bg-slate-100 rounded h-full"></div>
         <div className="w-2/3 bg-blue-50 rounded h-full flex flex-col p-1 space-y-1">
           <div className="w-full h-1/2 bg-blue-200 rounded"></div>
           <div className="w-full h-1/2 bg-blue-100 rounded"></div>
         </div>
      </div>
      <div className="absolute bottom-2 right-2"><Monitor className="w-4 h-4 text-slate-400 opacity-50" /></div>
    </div>

    {/* Tablet */}
    <div className="w-28 h-36 bg-slate-800 rounded-xl border-8 border-slate-700 flex flex-col overflow-hidden relative shadow-lg z-10">
      <div className="flex-1 bg-white flex flex-col p-2 space-y-2">
         <div className="w-full h-1/3 bg-slate-100 rounded"></div>
         <div className="w-full flex-1 bg-blue-50 rounded flex flex-col p-1">
           <div className="w-full h-full bg-blue-200 rounded"></div>
         </div>
      </div>
      <div className="absolute bottom-1 right-1"><Tablet className="w-3 h-3 text-slate-400 opacity-50" /></div>
    </div>

    {/* Mobile */}
    <div className="w-16 h-28 bg-slate-800 rounded-xl border-4 border-slate-700 flex flex-col overflow-hidden relative shadow-xl z-20 -ml-8">
      <div className="flex-1 bg-white p-1 space-y-1 flex flex-col">
         <div className="w-full h-1/4 bg-slate-100 rounded"></div>
         <div className="w-full flex-1 bg-blue-100 rounded"></div>
      </div>
      <div className="absolute bottom-0.5 right-0.5"><Smartphone className="w-2 h-2 text-slate-400 opacity-50" /></div>
    </div>

  </div>
);

const VisualEducationalUX = () => {
  const [status, setStatus] = useState('idle'); // idle, wrong, correct

  return (
    <div className="w-full flex flex-col items-center p-8 bg-slate-100 rounded-xl border border-slate-200">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
        {/* Header */}
        <div className="bg-slate-800 px-6 py-4 flex justify-between items-center text-white">
          <span className="font-medium">Nivel 4: Fracciones</span>
          <div className="flex space-x-1">
             <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
             <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
             <div className="w-2 h-2 rounded-full bg-slate-600"></div>
          </div>
        </div>
        
        {/* Content */}
        <div className="p-6 flex flex-col items-center">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wide mb-4">¿Cuál es el equivalente?</h3>
          <div className="text-4xl font-extrabold text-slate-800 mb-8 font-serif">1/2</div>
          
          <div className="grid grid-cols-2 gap-4 w-full mb-6">
            <button 
              onClick={() => setStatus('wrong')}
              className={`py-3 rounded-xl border-2 font-bold transition-all ${status === 'wrong' ? 'bg-red-50 border-red-500 text-red-600' : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-400'}`}
            >
              2/3
            </button>
            <button 
              onClick={() => setStatus('correct')}
              className={`py-3 rounded-xl border-2 font-bold transition-all ${status === 'correct' ? 'bg-emerald-50 border-emerald-500 text-emerald-600 shadow-md' : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-400'}`}
            >
              2/4
            </button>
          </div>

          {/* Feedback Area */}
          <div className="h-12 w-full flex items-center justify-center">
            {status === 'correct' && (
              <div className="flex items-center text-emerald-600 font-medium animate-bounce">
                <CheckCircle2 className="w-5 h-5 mr-2" /> ¡Correcto! Excelente trabajo.
              </div>
            )}
            {status === 'wrong' && (
              <div className="flex items-center text-red-500 font-medium">
                <XCircle className="w-5 h-5 mr-2" /> Intenta de nuevo.
              </div>
            )}
            {status === 'idle' && (
              <span className="text-slate-400 text-sm">Selecciona una opción</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const VisualMathDesign = () => (
  <div className="w-full h-80 bg-[#0f172a] rounded-xl flex items-center justify-center relative overflow-hidden border border-slate-800">
    <div className="absolute inset-0 opacity-20 math-grid"></div>
    <svg className="w-full h-full absolute inset-0 z-10" viewBox="0 0 500 300">
      {/* Relational Lines */}
      <line x1="250" y1="150" x2="100" y2="100" stroke="rgba(56, 189, 248, 0.4)" strokeWidth="3" />
      <line x1="250" y1="150" x2="400" y2="100" stroke="rgba(56, 189, 248, 0.4)" strokeWidth="3" />
      <line x1="250" y1="150" x2="250" y2="250" stroke="rgba(56, 189, 248, 0.4)" strokeWidth="3" strokeDasharray="5 5" />
      
      {/* Variable Nodes */}
      <circle cx="100" cy="100" r="25" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" className="animate-pulse" />
      <text x="100" y="105" fill="#38bdf8" fontSize="16" fontWeight="bold" textAnchor="middle">d</text>
      
      <circle cx="400" cy="100" r="25" fill="#1e293b" stroke="#a78bfa" strokeWidth="2" />
      <text x="400" y="105" fill="#a78bfa" fontSize="16" fontWeight="bold" textAnchor="middle">t</text>
      
      {/* Central Outcome */}
      <circle cx="250" cy="150" r="35" fill="#38bdf8" className="shadow-[0_0_15px_rgba(56,189,248,0.5)]" />
      <text x="250" y="156" fill="#0f172a" fontSize="22" fontWeight="bold" textAnchor="middle">V</text>

      {/* Abstract representations */}
      <path d="M 230 250 L 270 250 L 250 220 Z" fill="#f43f5e" opacity="0.8" />
    </svg>
    <div className="absolute bottom-4 z-20 bg-slate-800/80 px-4 py-2 rounded-full border border-slate-700 backdrop-blur-sm">
      <span className="text-slate-200 text-sm font-medium">Las líneas revelan la relación: Velocidad = Distancia / Tiempo</span>
    </div>
  </div>
);

const VisualCognitiveMinimalism = () => {
  const [isMinimal, setIsMinimal] = useState(false);

  return (
    <div className="w-full flex flex-col items-center bg-slate-50 p-6 rounded-xl border border-slate-200">
      <div className="flex space-x-4 mb-6 bg-slate-200 p-1 rounded-lg">
        <button 
          onClick={() => setIsMinimal(false)}
          className={`px-4 py-2 rounded-md font-medium text-sm transition-colors flex items-center ${!isMinimal ? 'bg-white shadow text-red-600' : 'text-slate-600 hover:bg-slate-300'}`}
        >
          <Zap className="w-4 h-4 mr-2" /> Saturado
        </button>
        <button 
          onClick={() => setIsMinimal(true)}
          className={`px-4 py-2 rounded-md font-medium text-sm transition-colors flex items-center ${isMinimal ? 'bg-white shadow text-emerald-600' : 'text-slate-600 hover:bg-slate-300'}`}
        >
          <Eye className="w-4 h-4 mr-2" /> Minimalista
        </button>
      </div>

      <div className={`w-full max-w-lg h-64 rounded-xl shadow-lg border relative overflow-hidden transition-all duration-700 ${isMinimal ? 'bg-white border-slate-200' : 'bg-gradient-to-br from-yellow-100 via-pink-100 to-purple-200 border-purple-300'}`}>
        
        {!isMinimal && (
          // Saturated UI Noise
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 w-full h-8 bg-red-500 text-white text-[10px] flex items-center px-2">EXCELENTES NOTICIAS! AHORA 10 EJERCIOS NUEVOS</div>
            <div className="absolute right-0 top-8 bottom-0 w-16 bg-blue-100 border-l border-blue-200 flex flex-col items-center py-2 space-y-2">
               <div className="w-8 h-8 bg-blue-300 rounded-full animate-bounce"></div>
               <div className="w-8 h-8 bg-green-300 rounded shadow"></div>
               <div className="w-8 h-8 bg-yellow-300 rounded-full"></div>
            </div>
            <div className="absolute bottom-4 left-4 bg-purple-600 text-white text-xs px-3 py-1 rounded shadow-xl">Notificación (3)</div>
            <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="red" strokeWidth="5" strokeDasharray="5 5"/></svg>
          </div>
        )}

        {/* Core Math Content */}
        <div className={`w-full h-full flex flex-col items-center justify-center transition-all ${!isMinimal ? 'pt-8 pr-16 scale-75' : 'scale-100'}`}>
          <div className="text-2xl font-serif text-slate-800 mb-4 border-b-2 border-slate-300 pb-2">
            A = π r²
          </div>
          <svg width="100" height="100" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" fill={isMinimal ? "#eff6ff" : "#fbcfe8"} stroke={isMinimal ? "#3b82f6" : "#ec4899"} strokeWidth="3" />
            <line x1="50" y1="50" x2="90" y2="50" stroke={isMinimal ? "#1e293b" : "#9d174d"} strokeWidth="2" />
            <text x="65" y="45" fill={isMinimal ? "#1e293b" : "#9d174d"} fontSize="14" fontWeight="bold">r</text>
            <circle cx="50" cy="50" r="3" fill="#1e293b" />
          </svg>
        </div>

      </div>
    </div>
  );
};

const VisualMultimodalContent = () => (
  <div className="w-full h-80 bg-slate-50 rounded-xl p-6 flex flex-col justify-center items-center relative border border-slate-200">
    <div className="absolute inset-0 math-grid opacity-30"></div>
    
    <div className="relative z-10 w-full max-w-lg">
      {/* Central Concept */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-indigo-600 text-white w-24 h-24 rounded-full flex items-center justify-center font-serif text-2xl font-bold shadow-lg z-20 border-4 border-white">
        ƒ(x)
      </div>

      {/* Connecting Lines */}
      <svg className="absolute inset-0 w-full h-full" style={{ height: '240px' }}>
        <path d="M 50 50 Q 250 120 250 120" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5 5" fill="none" />
        <path d="M 450 50 Q 250 120 250 120" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5 5" fill="none" />
        <path d="M 50 190 Q 250 120 250 120" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5 5" fill="none" />
        <path d="M 450 190 Q 250 120 250 120" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5 5" fill="none" />
      </svg>

      {/* Formats Grid */}
      <div className="grid grid-cols-2 gap-32 h-[240px] relative z-20">
        <div className="bg-white p-3 rounded-lg shadow border-t-4 border-pink-500 flex items-center space-x-3 transform hover:-translate-y-1 transition-transform">
          <div className="bg-pink-100 p-2 rounded"><ImageIcon className="text-pink-600 w-5 h-5"/></div>
          <span className="text-sm font-bold text-slate-700">Infografía</span>
        </div>
        <div className="bg-white p-3 rounded-lg shadow border-t-4 border-emerald-500 flex items-center space-x-3 transform hover:-translate-y-1 transition-transform">
          <div className="bg-emerald-100 p-2 rounded"><Network className="text-emerald-600 w-5 h-5"/></div>
          <span className="text-sm font-bold text-slate-700">Diagrama</span>
        </div>
        <div className="bg-white p-3 rounded-lg shadow border-t-4 border-amber-500 flex items-center space-x-3 transform hover:-translate-y-1 transition-transform mt-auto">
          <div className="bg-amber-100 p-2 rounded"><PlaySquare className="text-amber-600 w-5 h-5"/></div>
          <span className="text-sm font-bold text-slate-700">Animación</span>
        </div>
        <div className="bg-white p-3 rounded-lg shadow border-t-4 border-blue-500 flex items-center space-x-3 transform hover:-translate-y-1 transition-transform mt-auto">
          <div className="bg-blue-100 p-2 rounded"><ListChecks className="text-blue-600 w-5 h-5"/></div>
          <span className="text-sm font-bold text-slate-700">Evaluación</span>
        </div>
      </div>
    </div>
  </div>
);

const VisualMultimodalTransformation = () => (
  <div className="w-full flex items-center justify-center p-8 bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl border border-slate-200">
    <div className="flex flex-col md:flex-row items-center w-full max-w-3xl">
      
      {/* Input */}
      <div className="bg-slate-800 text-white p-6 rounded-xl shadow-xl flex flex-col items-center z-10">
        <Database className="w-8 h-8 mb-2 text-indigo-400" />
        <span className="font-bold text-center text-sm">Concepto<br/>Matemático Base</span>
      </div>

      {/* Flow Lines */}
      <div className="flexflex-col items-center justify-center px-4 w-32 relative">
       
      </div>
      <div className="flex items-center justify-center py-4 text-slate-300"></div>

      {/* Outputs */}
      <div className="flex flex-col space-y-4 w-full md:w-auto z-10">
        <div className="bg-white border border-indigo-200 p-3 rounded-lg shadow-sm flex items-center space-x-4">
          <Layout className="text-indigo-500 w-6 h-6" />
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Transformación 1</p>
            <p className="text-sm font-medium text-slate-700">App Interactiva</p>
          </div>
        </div>
        <div className="bg-white border border-purple-200 p-3 rounded-lg shadow-sm flex items-center space-x-4">
          <PlaySquare className="text-purple-500 w-6 h-6" />
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Transformación 2</p>
            <p className="text-sm font-medium text-slate-700">Animación Narrada</p>
          </div>
        </div>
        <div className="bg-white border border-emerald-200 p-3 rounded-lg shadow-sm flex items-center space-x-4">
          <CheckCircle2 className="text-emerald-500 w-6 h-6" />
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Transformación 3</p>
            <p className="text-sm font-medium text-slate-700">Evaluación Diagnóstica</p>
          </div>
        </div>
      </div>

    </div>
  </div>
);

const VisualPromptEvaluation = () => {
  const criteria = [
    { name: "Claridad Conceptual", score: 3 },
    { name: "Precisión Matemática", score: 3 },
    { name: "Interactividad", score: 2 },
    { name: "Carga Cognitiva", score: 1 },
  ];

  return (
    <div className="w-full bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
      <div className="grid grid-cols-4 gap-4 mb-4 pb-2 border-b-2 border-slate-100">
        <div className="col-span-1 text-xs font-bold text-slate-400 uppercase">Criterio</div>
        <div className="text-center text-xs font-bold text-slate-400 uppercase">Bajo</div>
        <div className="text-center text-xs font-bold text-slate-400 uppercase">Medio</div>
        <div className="text-center text-xs font-bold text-slate-400 uppercase">Alto</div>
      </div>
      
      <div className="space-y-3">
        {criteria.map((c, idx) => (
          <div key={idx} className="grid grid-cols-4 gap-4 items-center bg-slate-50 p-2 rounded-lg">
            <div className="col-span-1 text-sm font-medium text-slate-700 flex items-center">
              <ShieldCheck className="w-4 h-4 mr-2 text-slate-400" /> {c.name}
            </div>
            <div className="flex justify-center">
              <div className={`w-4 h-4 rounded-full ${c.score === 1 ? 'bg-red-500 shadow-lg scale-125 ring-2 ring-red-200' : 'bg-slate-200'}`}></div>
            </div>
            <div className="flex justify-center">
              <div className={`w-4 h-4 rounded-full ${c.score === 2 ? 'bg-amber-500 shadow-lg scale-125 ring-2 ring-amber-200' : 'bg-slate-200'}`}></div>
            </div>
            <div className="flex justify-center">
              <div className={`w-4 h-4 rounded-full ${c.score === 3 ? 'bg-emerald-500 shadow-lg scale-125 ring-2 ring-emerald-200' : 'bg-slate-200'}`}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const VisualRepresentationalConnection = () => {
  const [radius, setRadius] = useState(3);
  const area = Math.PI * Math.pow(radius, 2);

  return (
    <div className="w-full bg-slate-900 rounded-xl p-6 flex flex-col md:flex-row gap-6 border border-slate-800 text-white">
      {/* Control & Text */}
      <div className="flex-1 flex flex-col space-y-6">
        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
          <h4 className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-2">1. Interacción</h4>
          <input 
            type="range" 
            min="1" max="5" 
            value={radius} 
            onChange={(e) => setRadius(Number(e.target.value))}
            className="w-full accent-blue-500"
          />
        </div>
        
        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
          <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2">2. Lenguaje</h4>
          <p className="text-sm text-slate-300">
            A medida que el radio aumenta de forma lineal, el área del círculo crece de forma <span className="font-bold text-white bg-slate-700 px-1 rounded">cuadrática</span>.
          </p>
        </div>
      </div>

      {/* Visual & Formula */}
      <div className="flex-1 bg-slate-800 rounded-lg p-4 border border-slate-700 flex flex-col items-center justify-between relative overflow-hidden">
        <h4 className="text-xs font-bold text-purple-400 uppercase tracking-wider w-full text-left z-10 mb-2">3. Fórmulas y 4. Gráfico</h4>
        
        <div className="text-center font-serif text-2xl mb-4 z-10">
          A = π · <span className="text-blue-400">{radius}</span>² = <span className="text-emerald-400 font-bold">{area.toFixed(1)}</span>
        </div>

        <div className="flex-1 w-full flex items-center justify-center relative">
          <svg viewBox="0 0 100 100" className="w-full h-full max-h-32">
            <circle cx="50" cy="50" r={radius * 8} fill="rgba(16, 185, 129, 0.2)" stroke="#10b981" strokeWidth="2" className="transition-all duration-300" />
            <line x1="50" y1="50" x2={50 + radius * 8} y2="50" stroke="#60a5fa" strokeWidth="2" className="transition-all duration-300" />
            <circle cx="50" cy="50" r="1.5" fill="white" />
            <text x={50 + (radius*4)} y="45" fill="#60a5fa" fontSize="6" fontWeight="bold" textAnchor="middle">r={radius}</text>
          </svg>
        </div>
      </div>
    </div>
  );
};

const VisualPromptAutomation = () => (
  <div className="w-full h-64 bg-slate-50 rounded-xl flex items-center justify-center relative border border-slate-200 overflow-hidden">
    <div className="absolute inset-0 math-grid opacity-20"></div>
    
    <div className="flex items-center space-x-2 md:space-x-8 z-10">
      
      {/* Node 1 */}
      <div className="bg-white w-24 h-24 rounded-2xl shadow-md border-2 border-slate-200 flex flex-col items-center justify-center relative">
        <div className="absolute -top-3 bg-blue-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">1</div>
        <Settings className="w-6 h-6 text-blue-500 mb-2" />
        <span className="text-xs font-bold text-slate-700 text-center">Prompt<br/>Maestro</span>
      </div>

      {/* Arrow */}
      <div className="w-8 md:w-16 h-1 bg-slate-300 relative rounded-full overflow-hidden">
         <div className="h-full w-full bg-blue-400 opacity-50 absolute inset-0 animate-[flowData_1s_linear_infinite]" style={{strokeDasharray:'4 4'}}></div>
         <ChevronRight className="absolute right-0 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
      </div>

      {/* Node 2 */}
      <div className="bg-white w-24 h-24 rounded-2xl shadow-md border-2 border-purple-200 flex flex-col items-center justify-center relative">
        <div className="absolute -top-3 bg-purple-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">2</div>
        <Layers className="w-6 h-6 text-purple-500 mb-2 animate-pulse" />
        <span className="text-xs font-bold text-slate-700 text-center">Módulo<br/>Interactivo</span>
      </div>

      {/* Arrow */}
      <div className="w-8 md:w-16 h-1 bg-slate-300 relative rounded-full overflow-hidden">
         <div className="h-full w-full bg-purple-400 opacity-50 absolute inset-0 animate-[flowData_1s_linear_infinite]" style={{strokeDasharray:'4 4'}}></div>
         <ChevronRight className="absolute right-0 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
      </div>

      {/* Node 3 */}
      <div className="bg-slate-800 w-24 h-24 rounded-2xl shadow-xl border-2 border-emerald-500 flex flex-col items-center justify-center relative transform hover:scale-105 transition-transform">
        <div className="absolute -top-3 bg-emerald-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">3</div>
        <Monitor className="w-6 h-6 text-emerald-400 mb-2" />
        <span className="text-xs font-bold text-white text-center">App<br/>Generada</span>
      </div>

    </div>
  </div>
);

const VisualPromptLibrary = () => {
  const folders = [
    { name: "Álgebra Lineal", count: 12, color: "bg-blue-100 text-blue-700 border-blue-200" },
    { name: "Geometría", count: 8, color: "bg-emerald-100 text-emerald-700 border-emerald-200" },
    { name: "Cálculo Visual", count: 15, color: "bg-purple-100 text-purple-700 border-purple-200" },
    { name: "Probabilidad", count: 6, color: "bg-amber-100 text-amber-700 border-amber-200" }
  ];

  return (
    <div className="w-full bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-2">
          <BookOpen className="w-5 h-5 text-slate-600" />
          <h3 className="font-bold text-slate-800">Repositorio Pedagógico</h3>
        </div>
        
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        {folders.map((f, i) => (
          <div key={i} className={`p-4 rounded-xl border flex flex-col justify-between cursor-pointer hover:shadow-md transition-shadow ${f.color}`}>
            <div className="flex justify-between items-start mb-2">
              <Database className="w-6 h-6 opacity-80" />
              <span className="text-[10px] font-bold bg-white/50 px-2 py-0.5 rounded-full">{f.count} prompts</span>
            </div>
            <span className="font-bold text-sm">{f.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const VisualFinalProject = () => (
  <div className="w-full bg-slate-900 rounded-xl p-6 flex flex-col items-center justify-center min-h-[320px] relative border border-slate-800">
    {/* Background Lines */}
    <svg className="absolute inset-0 w-full h-full opacity-20">
      <circle cx="50%" cy="50%" r="100" fill="none" stroke="#3b82f6" strokeWidth="1" strokeDasharray="4 4" className="animate-[spin_20s_linear_infinite]" style={{transformOrigin: '50% 50%'}} />
      <circle cx="50%" cy="50%" r="140" fill="none" stroke="#10b981" strokeWidth="1" strokeDasharray="8 8" className="animate-[spin_30s_linear_infinite_reverse]" style={{transformOrigin: '50% 50%'}} />
    </svg>

    {/* Central Hub */}
    <div className="z-10 flex flex-col items-center justify-center bg-indigo-600 w-24 h-24 rounded-full border-4 border-indigo-300 shadow-[0_0_30px_rgba(79,70,229,0.5)] mb-8">
      <Brain className="w-10 h-10 text-white" />
    </div>

    {/* Ecosystem Cards */}
    <div className="grid grid-cols-3 gap-4 w-full z-10 max-w-lg">
      <div className="bg-slate-800 border border-slate-700 p-4 rounded-xl flex flex-col items-center text-center">
        <Layout className="w-6 h-6 text-blue-400 mb-2" />
        <span className="text-white text-xs font-bold">App Funcional</span>
      </div>
      <div className="bg-slate-800 border border-slate-700 p-4 rounded-xl flex flex-col items-center text-center transform -translate-y-4">
        <Eye className="w-6 h-6 text-emerald-400 mb-2" />
        <span className="text-white text-xs font-bold">Visualización Interactiva</span>
      </div>
      <div className="bg-slate-800 border border-slate-700 p-4 rounded-xl flex flex-col items-center text-center">
        <ListChecks className="w-6 h-6 text-amber-400 mb-2" />
        <span className="text-white text-xs font-bold">Evaluación Conceptual</span>
      </div>
    </div>
  </div>
);

const VisualCourseTools = () => (
  <div className="w-full flex flex-col md:flex-row items-center justify-center gap-8 bg-slate-50 p-8 rounded-xl border border-slate-200">
    
    {/* Gen AI Cluster */}
    <div className="bg-white p-5 rounded-2xl shadow border border-slate-200 flex flex-col items-center w-48 relative">
      <div className="absolute -top-4 bg-indigo-100 text-indigo-800 text-xs font-bold px-3 py-1 rounded-full border border-indigo-200">
        Inteligencia Artificial
      </div>
      <Cpu className="w-10 h-10 text-indigo-500 mb-4 mt-2" />
      <div className="flex flex-col w-full space-y-2">
        <div className="bg-slate-50 text-center py-1 rounded text-sm text-slate-600 border border-slate-100">LLMs</div>
        <div className="bg-slate-50 text-center py-1 rounded text-sm text-slate-600 border border-slate-100">Generación de Código</div>
        <div className="bg-slate-50 text-center py-1 rounded text-sm text-slate-600 border border-slate-100">Diseño Lógico</div>
      </div>
    </div>

    {/* Connection */}
    <div className="flex items-center justify-center">
      <Network className="w-8 h-8 text-slate-400" />
    </div>

    {/* Visual Tools Cluster */}
    <div className="bg-white p-5 rounded-2xl shadow border border-slate-200 flex flex-col items-center w-48 relative">
      <div className="absolute -top-4 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200">
        Visualización Matemática
      </div>
      <Code className="w-10 h-10 text-emerald-500 mb-4 mt-2" />
      <div className="flex flex-col w-full space-y-2">
        <div className="bg-slate-50 text-center py-1 rounded text-sm text-slate-600 border border-slate-100">HTML / CSS / JS</div>
        <div className="bg-slate-50 text-center py-1 rounded text-sm text-slate-600 border border-slate-100">SVG / Canvas</div>
        <div className="bg-slate-50 text-center py-1 rounded text-sm text-slate-600 border border-slate-100">React / Bibliotecas</div>
      </div>
    </div>

  </div>
);

const VisualCompetencies = () => (
  <div className="w-full flex items-center justify-center bg-white p-8 rounded-xl border border-slate-200">
    <div className="relative w-full max-w-md h-48 flex items-center justify-center">
      
      {/* Circle 1: Tech */}
      <div className="absolute right-3/4 w-40 h-40 rounded-full bg-blue-100/80 border-2 border-blue-400 flex flex-col items-center justify-center mix-blend-multiply">
        <Wrench className="w-6 h-6 text-blue-600 mb-1" />
        <span className="text-xs font-bold text-blue-800 text-center w-24">Competencias Técnicas</span>
      </div>

      {/* Circle 2: Pedagogy */}
      <div className="absolute left-3/4 w-40 h-40 rounded-full bg-pink-100/80 border-2 border-pink-400 flex flex-col items-center justify-center mix-blend-multiply">
        <GraduationCap className="w-6 h-6 text-pink-600 mb-1" />
        <span className="text-xs font-bold text-pink-800 text-center w-24">Competencias Pedagógicas</span>
      </div>

      {/* Intersection Content */}
      <div className="z-10 bg-white/90 backdrop-blur border border-purple-200 p-2 rounded-xl shadow-lg flex flex-col items-center transform scale-110">
        <Target className="w-6 h-6 text-purple-600 mb-1" />
        <span className="text-xs font-bold text-purple-800 text-center leading-tight">Experiencias<br/>Educativas Efectivas</span>
      </div>

    </div>
  </div>
);

const VisualCourseClosing = () => (
  <div className="w-full h-80 bg-slate-900 rounded-xl relative overflow-hidden flex items-center justify-center border border-slate-800">
    <div className="absolute inset-0 math-grid opacity-10"></div>
    
    <div className="relative w-64 h-64">
      {/* Visualización */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-32 bg-emerald-500/40 rounded-full blur-md animate-pulse"></div>
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 text-emerald-400 font-bold text-xs uppercase tracking-wider z-10 flex flex-col items-center">
         <Eye className="w-5 h-5 mb-1" /> Visualización
      </div>
      
      {/* Pedagogía */}
      <div className="absolute bottom-0 right-2/3 w-32 h-32 bg-pink-500/40 rounded-full blur-md animate-pulse" style={{animationDelay: '1s'}}></div>
      <div className="absolute bottom-8 right-3/4 text-pink-400 font-bold text-xs uppercase tracking-wider z-10 flex flex-col items-center">
         <BookOpen className="w-5 h-5 mb-1" /> Pedagogía
      </div>

      {/* Interacción */}
      <div className="absolute bottom-0 left-2/3 w-32 h-32 bg-blue-500/40 rounded-full blur-md animate-pulse" style={{animationDelay: '2s'}}></div>
      <div className="absolute bottom-8 left-3/4 text-blue-400 font-bold text-xs uppercase tracking-wider z-10 flex flex-col items-center">
         <MousePointer2 className="w-5 h-5 mb-1" /> Interacción
      </div>

      {/* Core Convergence */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
        <div className="bg-white px-4 py-3 rounded-xl shadow-[0_0_40px_rgba(255,255,255,0.2)] border border-slate-200 text-center flex flex-col items-center">
          <Brain className="w-6 h-6 text-slate-800 mb-1" />
          <span className="font-extrabold text-sm text-slate-900 leading-tight">Aprendizaje<br/>Matemático</span>
        </div>
      </div>
    </div>
  </div>
);

const COURSE_DATA = [
  {
    id: 1,
    title: "Ingeniería de Prompts para la Creación de Experiencias Visuales",
    subtitle: "IA + pedagogía + visualización matemática",
    explanation: <p>La <strong>ingeniería de prompts</strong> aplicada a la <strong>educación matemática</strong> consiste en diseñar <strong>instrucciones precisas</strong> para sistemas de <strong>inteligencia artificial</strong> con el fin de generar <strong>experiencias visuales</strong> que faciliten la <strong>comprensión conceptual</strong>. <br />La combinación entre <strong>IA</strong>, <strong>pedagogía</strong> y <strong>visualización</strong> permite transformar contenidos abstractos en representaciones comprensibles e interactivas.</p>,
    VisualComponent: VisualCover
  },
  {
    id: 2,
    title: "Propósito del Curso",
    subtitle: "Diseñar prompts capaces de generar soluciones múltiples",
    explanation: <p>El <strong>propósito central</strong> del curso es aprender a construir <strong>prompts</strong> que permitan producir <strong>recursos educativos visuales</strong> mediante IA. <br />Estos prompts no solo generan contenido gráfico, sino <strong>experiencias de aprendizaje estructuradas</strong> para facilitar <strong>exploración</strong>, <strong>interacción</strong> y <strong>comprensión matemática</strong>.</p>,
    VisualComponent: VisualRadial
  },
  {
    id: 3,
    title: "El Problema Educativo",
    subtitle: "Visualizar mejora la comprensión conceptual",
    explanation: <p>Muchos estudiantes experimentan dificultades porque las matemáticas suelen presentarse únicamente mediante <strong>símbolos</strong> y <strong>procedimientos</strong>. <br />La ausencia de <strong>representaciones visuales</strong> incrementa la <strong>carga cognitiva</strong> y dificulta la construcción de <strong>modelos mentales</strong> claros. <br /> Las <strong>visualizaciones</strong> permiten relacionar conceptos abstractos con estructuras perceptibles.</p>,
    VisualComponent: VisualSplit
  },
  {
    id: 4,
    title: "Fundamentos Cognitivos",
    subtitle: "Bases del aprendizaje visual estructurado",
    explanation: <p>Las <strong>experiencias visuales de aprendizaje</strong> se sustentan en <strong>teorías cognitivas</strong> que explican cómo las personas procesan información. <br /> El <strong>pensamiento visual</strong> favorece la identificación de patrones; la <strong>teoría de codificación dual</strong> plantea que el cerebro procesa información verbal y visual simultáneamente, evitando la <strong>saturación mental</strong>.</p>,
    VisualComponent: VisualConceptMap
  },
  {
    id: 5,
    title: "Cómo Aprende el Cerebro Matemáticas",
    subtitle: "Patrones, espacio, movimiento e interacción",
    explanation: <p>El <strong>aprendizaje matemático</strong> mejora cuando los conceptos se presentan como <strong>relaciones dinámicas</strong> y no solo como símbolos estáticos. <br /> El cerebro detecta <strong>regularidades</strong>, interpreta <strong>posiciones espaciales</strong> y comprende <strong>transformaciones</strong> mediante movimiento e interacción. <br /> Por ello, las <strong>visualizaciones interactivas</strong> facilitan el <strong>razonamiento profundo</strong>.</p>,
    VisualComponent: VisualBrainNetwork
  },
  {
    id: 6,
    title: "¿Qué es un Prompt Educativo?",
    subtitle: "Instrucción diseñada estratégicamente",
    explanation: <p>Un <strong>prompt educativo</strong> es una <strong>instrucción diseñada estratégicamente</strong> para guiar a la <strong>inteligencia artificial</strong> hacia la producción de <strong>experiencias pedagógicas</strong> específicas. <br /> No solo define contenido, sino también <strong>objetivos de aprendizaje</strong>, <strong>estructura visual</strong> y <strong>comportamiento didáctico</strong>.</p>,
    VisualComponent: VisualFlowchart
  },
  {
    id: 7,
    title: "Componentes de un Prompt Profesional",
    subtitle: "Arquitectura estructurada para calidad",
    explanation: <p>Los <strong>prompts profesionales</strong> incluyen componentes que permiten controlar la <strong>calidad</strong> y <strong>precisión</strong> de la respuesta generada.  <br />El <strong>rol</strong> define la identidad; <br />el <strong>objetivo</strong> establece la meta; <br />el <strong>contexto</strong> delimita el contenido; <br />las <strong>restricciones</strong> controlan límites; <br />el <strong>formato</strong> organiza la salida; <br />y los <strong>criterios</strong> aseguran la utilidad didáctica.</p>,
    VisualComponent: VisualModular
  },
  {
    id: 8,
    title: "El Error Más Común",
    subtitle: "Explicar relaciones vs. Decorar contenido",
    explanation: <p>Uno de los errores más frecuentes consiste en usar elementos visuales únicamente como <strong>decoración</strong>. <br />La <strong>visualización educativa</strong> debe representar <strong>relaciones</strong>, <strong>transformaciones</strong> y <strong>estructuras matemáticas</strong> relevantes para el aprendizaje. <br />El objetivo no es embellecer contenido, sino hacerlo <strong>cognitivamente comprensible</strong>.</p>,
    VisualComponent: VisualDecorationVsFunction
  },
  {
    id: 9,
    title: "Visualización Matemática",
    subtitle: "Hacer visibles estructuras abstractas",
    explanation: <p>La <strong>visualización matemática</strong> transforma <strong>conceptos abstractos</strong> en <strong>representaciones perceptibles</strong>. <br />Las funciones pueden verse como <strong>curvas dinámicas</strong>, las derivadas como <strong>pendientes</strong>, las integrales como <strong>áreas acumuladas</strong> y los vectores como <strong>magnitudes espaciales</strong>. <br />Esto facilita <strong>comprensión conceptual</strong> y <strong>razonamiento intuitivo</strong>.</p>,
    VisualComponent: VisualMathGallery
  },
  {
    id: 10,
    title: "Variables Visuales",
    subtitle: "Recursos gráficos para la intuición matemática",
    explanation: <p>Las <strong>variables visuales</strong> son <strong>recursos gráficos</strong> que permiten comunicar información matemática de manera intuitiva. <br />El <strong>color</strong> puede diferenciar categorías; <br />la <strong>posición</strong> representa relaciones espaciales; <br />el <strong>tamaño</strong> expresa magnitud; <br />el <strong>movimiento</strong> muestra transformación; <br />y la <strong>escala</strong> ayuda a interpretar proporciones.</p>,
    VisualComponent: VisualVariablesInteract
  },{
  id: 11,
  title: "Interactividad Significativa",
  subtitle: "Manipular para revelar patrones",
  explanation: <p>La <strong>interactividad educativa</strong> tiene valor cuando permite al estudiante descubrir <strong>relaciones matemáticas</strong> mediante <strong>exploración activa</strong>. <br />
  Manipular <strong>elementos visuales</strong> ayuda a observar cambios, identificar patrones y construir <strong>intuiciones matemáticas</strong>. <br />Un <strong>control deslizante</strong> aplicado a una tangente, por ejemplo, permite comprender dinámicamente cómo cambia la <strong>pendiente</strong> en distintos puntos de una función.</p>,
  VisualComponent: VisualInteractiveTangent
},
{
  id: 12,
  title: "Animación Conceptual",
  subtitle: "Animar para explicar, no para decorar",
  explanation: <p>La <strong>animación educativa</strong> debe utilizarse para representar <strong>transformaciones</strong>, <strong>variaciones</strong> o <strong>procesos matemáticos</strong>. <br /> Cuando la animación solo cumple una función decorativa, aumenta la <strong>distracción</strong> y la <strong>carga cognitiva</strong> (efecto de distracción). <br /> En cambio, animar <strong>cambios matemáticos reales</strong> facilita la <strong>comprensión temporal y causal</strong> de los conceptos.</p>,
  VisualComponent: VisualConceptualAnimation
},
{
  id: 13,
  title: "Principios de Mayer",
  subtitle: "Diseño multimedia basado en evidencia",
  explanation: <p>Los <strong>principios de Richard Mayer</strong> orientan el diseño de <strong>materiales multimedia efectivos</strong>. <br />La <strong>coherencia</strong> elimina información innecesaria; <br />la <strong>señalización</strong> destaca elementos importantes; <br />la <strong>segmentación</strong> divide el contenido en partes manejables; <br />la <strong>contigüidad</strong> acerca texto e imagen relacionados; <br />y la <strong>redundancia</strong> evita repetir la misma información de manera excesiva.</p>,
  VisualComponent: VisualMayerPrinciples
},
{
  id: 14,
  title: "Plantilla Pedagógica",
  subtitle: "Adaptando la IA al aprendiz",
  explanation: <p>Una <strong>plantilla pedagógica</strong> permite adaptar los prompts al <strong>nivel cognitivo</strong> del estudiante. <br /> Identificar explícitamente qué <strong>conocimientos previos</strong> posee, qué <strong>objetivos conceptuales</strong> debe alcanzar, cuáles son sus <strong>errores frecuentes</strong> y qué <strong>necesidades visuales</strong> tiene, mejora drásticamente la calidad educativa de las experiencias generadas por la IA.</p>,
  VisualComponent: VisualPedagogicalTemplate
},
{
  id: 15,
  title: "Apps Matemáticas con IA",
  subtitle: "De la imagen estática a la herramienta interactiva",
  explanation: <p>La <strong>IA</strong> (especialmente modelos con <strong>capacidad de codificación web</strong>) puede generar <strong>aplicaciones matemáticas educativas</strong> capaces de representar conceptos de manera interactiva. <br /> Estas herramientas permiten experimentar con <strong>funciones</strong>, <strong>geometría</strong>, <strong>probabilidad</strong> y <strong>modelos matemáticos</strong> mediante <strong>exploración visual</strong> y <strong>manipulación directa</strong> en el navegador.</p>,
  VisualComponent: VisualAIApps
},
{
  id: 16,
  title: "UX Educativa",
  subtitle: "Diseñando la experiencia de aprendizaje",
  explanation: <p>La <strong>Experiencia de Usuario (UX) educativa</strong> busca reducir la <strong>fricción cognitiva</strong> durante el aprendizaje. <br /> Interfaces <strong>simples y claras</strong> permiten al estudiante concentrarse en los <strong>conceptos matemáticos</strong> en lugar de descifrar cómo usar la aplicación. <br /> La <strong>navegación intuitiva</strong> y la <strong>retroalimentación inmediata (feedback)</strong> facilitan la exploración, corrección de errores y el descubrimiento conceptual.</p>,
  VisualComponent: VisualEducationalUX
},
{
  id: 17,
  title: "Minimalismo Cognitivo",
  subtitle: "Menos ruido, mayor comprensión",
  explanation: <p>El <strong>minimalismo cognitivo</strong> busca reducir drásticamente la <strong>información irrelevante</strong> para facilitar el <strong>procesamiento mental profundo</strong>. <br /> En la educación matemática, eliminar <strong>elementos visuales innecesarios</strong>, <strong>menús complejos</strong> o <strong>decoraciones superfluas</strong> permite al cerebro enfocar toda su capacidad de atención en las <strong>relaciones</strong>, <strong>patrones</strong> y <strong>estructuras matemáticas fundamentales</strong>.</p>,
  VisualComponent: VisualCognitiveMinimalism
},
   {
  id: 18,
  title: "Contenido Multimodal",
  subtitle: "Representar un concepto de múltiples formas",
  explanation: <p>El <strong>contenido multimodal</strong> combina distintos <strong>formatos de representación</strong> para facilitar el <strong>aprendizaje matemático</strong>. <br /> Cada medio aporta ventajas específicas: <br /> las <strong>infografías</strong> sintetizan información clave, <br /> los <strong>diagramas</strong> muestran relaciones lógicas, <br /> las <strong>animaciones</strong> representan el cambio dinámico <br /> y las <strong>evaluaciones visuales</strong> permiten verificar la <strong>comprensión conceptual</strong> de forma interactiva.</p>,
  VisualComponent: VisualMultimodalContent
},
{
  id: 19,
  title: "Conexión Representacional",
  subtitle: "Integrando lenguajes matemáticos",
  explanation: <p>La <strong>comprensión matemática profunda</strong> mejora cuando distintas <strong>representaciones</strong> se conectan entre sí simultáneamente. <br /> Al relacionar una <strong>fórmula algebraica</strong> con un <strong>gráfico dinámico</strong>, <strong>explicaciones verbales</strong> y <strong>manipulación interactiva</strong>, el estudiante logra construir <strong>modelos mentales</strong> del problema mucho más sólidos y flexibles.</p>,
  VisualComponent: VisualRepresentationalConnection
},
{
  id: 20,
  title: "Herramientas para la Visualización",
  subtitle: "El entorno tecnológico moderno",
  explanation: <p>Este enfoque utiliza <strong>ecosistemas tecnológicos convergentes</strong> para construir <strong>experiencias matemáticas interactivas</strong>. <br /> Por un lado, las <strong>plataformas de IA</strong> (como modelos <strong>LLM avanzados</strong>) se encargan de generar la lógica y el código. <br /> Por otro lado, las <strong>tecnologías web estándar</strong> (HTML/JS/React, SVG) permiten renderizar y hacer interactivos los conceptos directamente en el navegador.</p>,
  VisualComponent: VisualCourseTools
},
{
  id: 21,
  title: "Automatización de Prompts",
  subtitle: "Sistemas eficientes y encadenados",
  explanation: <p>La <strong>automatización de prompts</strong> permite crear <strong>sistemas metodológicos reutilizables</strong> para producir <strong>contenido educativo</strong> de forma eficiente. <br /> Usando <strong>prompts modulares</strong> se pueden separar funciones específicas (ej: uno diseña el código, otro el texto), y los <strong>prompts encadenados</strong> permiten lograr procesos complejos de generación educativa progresiva.</p>,
  VisualComponent: VisualPromptAutomation
},
{
  id: 22,
  title: "Biblioteca de Prompts",
  subtitle: "Organización y escalabilidad",
  explanation: <p>Una <strong>biblioteca de prompts</strong> organiza las <strong>instrucciones pedagógicas maestras</strong> para que sean reutilizables en distintos contextos educativos. <br /> Esto facilita mantener la <strong>consistencia didáctica</strong>, escalar la producción de materiales y aumentar drásticamente la rapidez en la creación de <strong>experiencias matemáticas impulsadas por IA</strong>.</p>,
  VisualComponent: VisualPromptLibrary
},
{
  id: 23,
  title: "Competencias Desarrolladas",
  subtitle: "El perfil del educador tecnológico",
  explanation: <p>La creación de estas aplicaciones requiere una <strong>combinación interdisciplinaria</strong>. <br /> Se desarrollan <br /> <strong>competencias técnicas</strong> (prompt engineering,  visualización matemática,  nociones de desarrollo web) <br /> junto con <br /> <strong>competencias pedagógicas fundamentales</strong> (diseño instruccional, principios de aprendizaje multimedia,  evaluación). <br /> La magia ocurre en la <strong>intersección</strong>.</p>,
  VisualComponent: VisualCompetencies
},
{
  id: 24,
  title: "Cierre",
  subtitle: "Convergencia para el aprendizaje",
  explanation: <p>La <strong>Inteligencia Artificial</strong> es una herramienta extraordinariamente poderosa para generar y estructurar <strong>código</strong> o <strong>contenido</strong>. <br /> Sin embargo, el <strong>aprendizaje profundo</strong> del alumno no ocurre por el simple uso de IA; <br />
   ocurre cuando el <strong>diseño visual</strong>, la <strong>estrategia pedagógica</strong> y la <strong>interactividad significativa</strong> se orquestan para trabajar juntos de forma intencionada.</p>,
  VisualComponent: VisualCourseClosing
}
];


export default function App() {
  const [activeSlide, setActiveSlide] = useState(20);

  // Auto-scroll to top when active slide changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSlide]);

  const currentSlide = COURSE_DATA.find(s => s.id === activeSlide);
  const VisualComponent = currentSlide.VisualComponent;

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans text-slate-800">
      


      {/* MAIN CONTENT AREA */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 flex flex-col lg:flex-row gap-6 mt-4">
      

        {/* MOBILE NAVIGATION DROPDOWN (visible on small screens) */}
        <div className="lg:hidden w-full bg-white rounded-xl shadow-sm border border-slate-200 p-2">
           <select 
            className="w-full p-2 bg-transparent border-none text-slate-700 font-medium focus:ring-0 outline-none"
            value={activeSlide}
            onChange={(e) => setActiveSlide(Number(e.target.value))}
           >
             {COURSE_DATA.map(slide => (
               <option key={slide.id} value={slide.id}>
                 {slide.id}. {slide.title}
               </option>
             ))}
           </select>
        </div>

        {/* CONTENT DISPLAY */}
        <section className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
          
          {/* Top visual area */}
         
          {/* Academic Text Area */}
          <div className="p-2 md:pt-12 pl-12 pr-12 flex-1">
            <h2 className="text-xl md:text-4xl font-extrabold text-slate-900  leading-tight">
              {currentSlide.title}
            </h2>
            <h3 className="text-lg md:text-3xl text-slate-500 font-light pb-4 border-b border-slate-100">
              {currentSlide.subtitle}
            </h3>
            
            <div className="prose prose-slate prose-2xl text-2xl max-w-none text-justify text-slate-700 leading-relaxed mt-2">
              
                {currentSlide.explanation}
              
            </div>
          </div>
           <div className="p-6 bg-slate-50 border-b border-slate-100">
            
             <VisualComponent />
          </div>


        

        </section>
        
      </main>
        {/* Footer Navigation */}
          <div className="p-6 bg-slate-50 border-t border-slate-200 flex justify-between items-center">
            <button
              onClick={() => setActiveSlide(prev => Math.max(1, prev - 1))}
              disabled={activeSlide === 1}
              className="px-6 py-2.5 rounded-lg font-medium text-slate-600 bg-white border border-slate-300 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Anterior
            </button>
            <button
              onClick={() => setActiveSlide(prev => Math.min(COURSE_DATA.length, prev + 1))}
              disabled={activeSlide === COURSE_DATA.length}
              className="px-6 py-2.5 rounded-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm flex items-center space-x-2"
            >
              <span>Siguiente</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

      
    </div>
  );
}