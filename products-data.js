/* ==================================================================
   بيانات المنتجات — عدّل هنا أي اسم/سعر/لون/صورة وهيتحدّث في الموقع كله
   image: لينك الصورة الحقيقية. لو مش موجود، بيترسم شكل توضيحي بالكود بدالها
   ================================================================== */
const PRODUCTS = [
  { id:1,  name:"قميص أبيض كلاسيك",  price:450, category:"قمصان",         type:"shirt",  group:"top",    color:"#FFFFFF", image:"https://i.ibb.co/TMdqN31B/image.png", desc:"قميص قطن أبيض بقصة كلاسيك، مناسب للشغل والمناسبات الرسمية." },
  { id:2,  name:"قميص أسود",        price:470, category:"قمصان",         type:"shirt",  group:"top",    color:"#23262B", image:"https://i.ibb.co/b5PvfDwD/image.png", desc:"قميص أسود أنيق، اختيار آمن لأي سهرة أو مقابلة شغل." },
  { id:3,  name:"قميص كحلي",         price:460, category:"قمصان",         type:"shirt",  group:"top",    color:"#33414F", image:"https://i.ibb.co/TQwsdKs/image.png", desc:"قميص كحلي هادئ بقصة مريحة، مثالي للإطلالة اليومية." },
  { id:4,  name:"جينز أزرق غامق",    price:560, category:"بناطيل جينز",   type:"jeans",  group:"bottom", color:"#24425F", image:"https://i.ibb.co/VWKrLjJx/image.png", desc:"جينز أزرق غامق بقصة مستقيمة وخامة متينة تعيش معاك سنين." },
  { id:5,  name:"جينز أسود",        price:540, category:"بناطيل جينز",   type:"jeans",  group:"bottom", color:"#23262B", image:"https://i.ibb.co/QFLyGVJ3/image.png", desc:"جينز أسود بلمسة كاجوال يريحك في أي مناسبة." },
  { id:6,  name:"تيشيرت أبيض بيسك",  price:280, category:"تيشيرتات",      type:"tshirt", group:"top",    color:"#FFFFFF", image:"https://i.ibb.co/KpRVGXb5/image.png", desc:"تيشيرت قطن أبيض أساسي — القطعة اللي هتتلبس ألف مرة." },
  { id:7,  name:"تيشيرت أسود بيسك",  price:280, category:"تيشيرتات",      type:"tshirt", group:"top",    color:"#23262B", image:"https://i.ibb.co/Nd8g10yN/image.png", desc:"تيشيرت أسود بيسك، لوحده أو تحت الجاكيت." },
  { id:8,  name:"بنطلون كلاسيك رمادي", price:540, category:"بناطيل كلاسيك", type:"pants",  group:"bottom", color:"#7D838A", image:"https://i.ibb.co/7xf1TW74/image.png", desc:"بنطلون كلاسيك رمادي بقصة مستقيمة يناسب الشغل." },
  { id:9,  name:"بنطلون كلاسيك كحلي", price:560, category:"بناطيل كلاسيك", type:"pants",  group:"bottom", color:"#16324A", image:"https://i.ibb.co/7xf1TW74/image.png", desc:"بنطلون كلاسيك كحلي أنيق يناسب أي مناسبة." },
  { id:10, name:"جاكيت كحلي",        price:820, category:"جواكت",         type:"jacket", group:"top",    color:"#123A5C", desc:"جاكيت كحلي يدّيك طبقة أنيقة فوق أي إطلالة." },
];

/* ==================================================================
   مولّد الرسمة (Fashion Flat Sketch) — بيتستخدم بس للمنتجات اللي مفيهاش صورة حقيقية (image)
   ================================================================== */
const INK = "#16222E";
const NEUTRAL = "#c9cfd6";
const NEUTRAL_STROKE = "#8b929a";

function contrastLine(hex){
  let c = hex.replace('#','');
  if(c.length === 3) c = c.split('').map(ch => ch+ch).join('');
  const r = parseInt(c.substr(0,2),16), g = parseInt(c.substr(2,2),16), b = parseInt(c.substr(4,2),16);
  const lum = (0.299*r + 0.587*g + 0.114*b) / 255;
  return lum > 0.6 ? 'rgba(22,34,46,.35)' : 'rgba(255,255,255,.45)';
}

function shirtShape(color){
  const line = contrastLine(color);
  return `
    <path d="M135,58 L150,76 L120,75 Z" fill="${color}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M165,58 L150,76 L180,75 Z" fill="${color}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M120,74 L120,320 L180,320 L180,74 Z" fill="${color}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M120,80 L70,112 L82,258 L120,232 Z" fill="${color}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M180,80 L230,112 L218,258 L180,232 Z" fill="${color}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <line x1="150" y1="90" x2="150" y2="308" stroke="${line}" stroke-width="2" stroke-dasharray="2 6"/>
  `;
}
function tshirtShape(color){
  return `<path d="M120,74 L120,58 Q150,40 180,58 L180,74 L225,96 L210,146 L180,126 L180,320 L120,320 L120,126 L90,146 L75,96 Z"
          fill="${color}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
}
function jacketShape(color){
  const line = contrastLine(color);
  return `
    <path d="M108,54 L150,82 L98,112 Z" fill="${color}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M192,54 L150,82 L202,112 Z" fill="${color}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M100,76 L100,330 L146,330 L146,76 Z" fill="${color}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M154,76 L154,330 L200,330 L200,76 Z" fill="${color}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M100,82 L58,118 L72,268 L112,238 Z" fill="${color}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M200,82 L242,118 L228,268 L188,238 Z" fill="${color}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <line x1="146" y1="90" x2="146" y2="320" stroke="${line}" stroke-width="2"/>
    <line x1="154" y1="90" x2="154" y2="320" stroke="${line}" stroke-width="2"/>
  `;
}
function jeansShape(color){
  const line = contrastLine(color);
  return `
    <rect x="108" y="108" width="84" height="24" rx="4" fill="${color}" stroke="${INK}" stroke-width="3"/>
    <path d="M110,132 L108,430 L146,430 L150,182 Z" fill="${color}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M190,132 L192,430 L154,430 L150,182 Z" fill="${color}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M118,140 L114,420" stroke="${line}" stroke-width="2"/>
    <path d="M182,140 L186,420" stroke="${line}" stroke-width="2"/>
    <path d="M120,150 q10,14 22,4" fill="none" stroke="${line}" stroke-width="2"/>
    <path d="M180,150 q-10,14 -22,4" fill="none" stroke="${line}" stroke-width="2"/>
  `;
}
function classicPantsShape(color){
  const line = contrastLine(color);
  return `
    <rect x="108" y="108" width="84" height="24" rx="4" fill="${color}" stroke="${INK}" stroke-width="3"/>
    <path d="M110,132 L108,430 L146,430 L150,182 Z" fill="${color}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M190,132 L192,430 L154,430 L150,182 Z" fill="${color}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <line x1="128" y1="140" x2="123" y2="425" stroke="${line}" stroke-width="1.5"/>
    <line x1="172" y1="140" x2="177" y2="425" stroke="${line}" stroke-width="1.5"/>
  `;
}
function garmentMarkup(type, color){
  if(type === 'shirt') return shirtShape(color);
  if(type === 'tshirt') return tshirtShape(color);
  if(type === 'jacket') return jacketShape(color);
  if(type === 'jeans') return jeansShape(color);
  if(type === 'pants') return classicPantsShape(color);
  return '';
}
function headNeck(){
  return `
    <circle cx="150" cy="36" r="22" fill="${NEUTRAL}" stroke="${NEUTRAL_STROKE}" stroke-width="3"/>
    <rect x="139" y="55" width="22" height="20" fill="${NEUTRAL}" stroke="${NEUTRAL_STROKE}" stroke-width="3"/>
  `;
}
function neutralTee(){
  return `<path d="M120,74 L120,58 Q150,42 180,58 L180,74 L215,92 L204,112 L180,100 L180,112 L120,112 L120,100 L96,112 L85,92 Z"
          fill="${NEUTRAL}" stroke="${NEUTRAL_STROKE}" stroke-width="3" stroke-linejoin="round"/>`;
}
function neutralPants(){
  return `
    <path d="M124,320 L120,430 L152,430 L150,320 Z" fill="${NEUTRAL}" stroke="${NEUTRAL_STROKE}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M176,320 L180,430 L148,430 L150,320 Z" fill="${NEUTRAL}" stroke="${NEUTRAL_STROKE}" stroke-width="3" stroke-linejoin="round"/>
  `;
}
function shoesMarkup(){
  return `
    <rect x="104" y="428" width="50" height="18" rx="9" fill="${INK}"/>
    <rect x="146" y="428" width="50" height="18" rx="9" fill="${INK}"/>
  `;
}

/**
 * بيرجع كود SVG كامل للمنتج (يُستخدم بس لو المنتج مفيهوش صورة حقيقية).
 * worn = false -> القطعة لوحدها (تستخدم في صفحة المتجر)
 * worn = true  -> القطعة على موديل (تستخدم في صفحة التفاصيل)
 */
function productSVG(p, worn){
  let extras = '';
  if(worn){
    extras += headNeck();
    extras += (p.group === 'top') ? neutralPants() : neutralTee();
    extras += shoesMarkup();
  }
  return `<svg viewBox="0 0 300 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${p.name}">
    ${extras}
    ${garmentMarkup(p.type, p.color)}
  </svg>`;
}

/**
 * بيرجع HTML الصورة المناسبة للمنتج: صورة حقيقية لو موجودة (image)، وإلا الرسمة بالكود.
 */
function productMedia(p, worn){
  if(p.image){
    return `<img src="${p.image}" alt="${p.name}" style="width:100%; height:100%; object-fit:cover;">`;
  }
  return productSVG(p, worn);
}
