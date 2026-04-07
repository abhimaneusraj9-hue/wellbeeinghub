'use strict';

/* ============================================================
   SERVICE TABS & DATA
   ============================================================ */
const SVC_TABS = [
  { icon: '💆', label: 'Massage Therapy' },
  { icon: '🧘', label: 'Yoga & Pilates' },
  { icon: '🥗', label: 'Nutrition Coaching' },
  { icon: '🧠', label: 'Mental Wellness' },
  { icon: '✨', label: 'Beauty & Skincare' },
  { icon: '🏢', label: 'Corporate Wellness' },
];

const SVC_DATA = [
  { desc: 'Our skilled therapists blend deep tissue, Swedish, and hot stone techniques to release chronic tension, improve circulation, and restore your body\'s natural sense of ease.',
    includes: ['Full consultation & health screening','Choice of massage technique','Premium aromatherapy oils','Heated massage table','Hot towel treatment','Post-session wellness guide'],
    tiers: [
      { name:'Essential', price:'£65',   period:'60-minute session', featured:false, features:['Swedish or deep tissue massage','Aromatherapy oils','Hot towel finish','Wellness aftercare tips'] },
      { name:'Premium',   price:'£95',   period:'90-minute session', featured:true,  features:['Everything in Essential','Extended focus-area treatment','Hot stone therapy','Personalised oil blend','Relaxation lounge access'] },
      { name:'Elite',     price:'£140',  period:'2-hour full body',  featured:false, features:['Everything in Premium','Full body hot stone ritual','Cupping therapy add-on','Wellness consultation','Priority booking & loyalty points'] },
    ],
    reviews:[{text:'My chronic back pain has completely disappeared after just four sessions. The therapists here are truly world-class.',name:'James R.',role:'Monthly Member'},{text:'The hot stone massage was the most relaxing experience of my life. I left feeling like a completely new person.',name:'Sophie L.',role:'First-time Client'}] },

  { desc: 'From energising morning vinyasa to restorative yin yoga, our certified instructors guide sessions that strengthen the body, quiet the mind, and deepen your connection to self.',
    includes: ['Initial movement assessment','Personalised practice plan','Equipment provided (mat, blocks, straps)','Breath & alignment coaching','Post-session cool-down','Online video library access'],
    tiers: [
      { name:'Essential', price:'£40',  period:'per group class',    featured:false, features:['Group class (max 12 people)','Mat & props included','Any class style','Access to online library'] },
      { name:'Premium',   price:'£75',  period:'per private session',featured:true,  features:['Private 1-to-1 session','Tailored practice plan','Progress tracking','WhatsApp support','Lifestyle & nutrition tips'] },
      { name:'Elite',     price:'£200', period:'per month',          featured:false, features:['Unlimited group classes','2 private sessions/month','Dedicated instructor','Wellness journal & app','Priority event access'] },
    ],
    reviews:[{text:'I\'ve tried yoga elsewhere but nothing compares. My posture, flexibility, and mindset have all improved dramatically.',name:'Priya S.',role:'Pilates & Yoga Member'},{text:'The private 1-to-1 sessions are worth every penny. My instructor adapts everything perfectly to my needs.',name:'Tom H.',role:'Private Client'}] },

  { desc: 'Our registered nutritionists take a science-backed, whole-person approach to food and health — creating practical, enjoyable plans that fit your lifestyle with no fads or restrictions.',
    includes: ['Comprehensive health & dietary assessment','Personalised meal plan','Weekly check-in calls','Supplement guidance','Recipe library access','Lab result interpretation'],
    tiers: [
      { name:'Essential', price:'£60',  period:'per session', featured:false, features:['1-hour consultation','Personalised meal plan','Food diary review','Supplementation advice'] },
      { name:'Premium',   price:'£180', period:'per month',   featured:true,  features:['Everything in Essential','Weekly 30-min check-in','Lab result review','Grocery & meal-prep guide','Supplement protocol'] },
      { name:'Elite',     price:'£450', period:'per month',   featured:false, features:['Everything in Premium','Unlimited messaging support','Monthly blood panel review','Personalised supplement stack','Quarterly body composition scan'] },
    ],
    reviews:[{text:'I lost 12 kg without feeling deprived once. My nutritionist made healthy eating feel completely natural.',name:'Amara D.',role:'Weight Management Client'},{text:'My energy levels have tripled since working with the nutrition team. I wish I had done this years ago.',name:'Callum J.',role:'Performance Client'}] },

  { desc: 'Our qualified psychotherapists and counsellors provide a safe, non-judgmental space to explore your thoughts, develop resilience, and build the tools you need to truly flourish.',
    includes: ['Initial wellbeing assessment','Evidence-based therapeutic approach','Tailored coping strategies','Between-session resources','Crisis support pathway','Progress & goal review'],
    tiers: [
      { name:'Essential', price:'£80',  period:'per session', featured:false, features:['50-minute therapy session','CBT & mindfulness tools','Session notes & resources','Secure messaging portal'] },
      { name:'Premium',   price:'£220', period:'per month',   featured:true,  features:['Everything in Essential','4 sessions per month','Between-session check-ins','Personalised wellness plan','Priority scheduling'] },
      { name:'Elite',     price:'£380', period:'per month',   featured:false, features:['Everything in Premium','Unlimited sessions','24/7 crisis line access','Partner/family session included','Holistic wellbeing coordination'] },
    ],
    reviews:[{text:'For the first time in years I feel in control of my anxiety. The CBT techniques I learned here have been life-changing.',name:'Rachel M.',role:'Anxiety & Stress Client'},{text:'My therapist is the most empathetic and insightful person I have ever worked with. Truly transformed my life.',name:'Daniel K.',role:'Long-term Client'}] },

  { desc: 'Our expert beauticians combine the latest dermatological science with luxury treatment rituals to give you glowing, healthy skin and a renewed sense of confidence from the inside out.',
    includes: ['Full skin analysis & consultation','Personalised treatment plan','Premium product application','LED light therapy option','Post-treatment skincare guide','Tailored product recommendations'],
    tiers: [
      { name:'Essential', price:'£55',  period:'per session', featured:false, features:['Signature facial (60 min)','Skin analysis','Deep cleanse & tone','Personalised masque treatment'] },
      { name:'Premium',   price:'£95',  period:'per session', featured:true,  features:['Everything in Essential','LED light therapy','Microdermabrasion','Collagen infusion','Take-home sample kit'] },
      { name:'Elite',     price:'£250', period:'per month',   featured:false, features:['Everything in Premium','2 treatments per month','Monthly skin progress photos','20% product discount','Quarterly expert skin review'] },
    ],
    reviews:[{text:'My skin has never looked better. The team identified issues I had struggled with for years and fixed them in weeks.',name:'Layla F.',role:'Premium Skincare Client'},{text:'The LED facial is absolutely incredible. I leave every session glowing and receive compliments for days afterwards.',name:'Natasha B.',role:'Regular Client'}] },

  { desc: 'We partner with businesses of all sizes to deliver tailored wellness programmes that reduce burnout, boost productivity, and build a culture where every employee genuinely thrives.',
    includes: ['Workplace wellness audit','Bespoke programme design','On-site & virtual delivery','Employee wellbeing workshops','Manager training sessions','Quarterly impact reporting'],
    tiers: [
      { name:'Essential', price:'£500',   period:'per month', featured:false, features:['Monthly wellness workshop','Stress management toolkit','Employee resource hub','Monthly impact report'] },
      { name:'Premium',   price:'£1,200', period:'per month', featured:true,  features:['Everything in Essential','Weekly on-site group sessions','Manager wellbeing coaching','Ergonomic assessment','1-to-1 employee sessions'] },
      { name:'Elite',     price:'£2,500', period:'per month', featured:false, features:['Everything in Premium','Dedicated wellness consultant','Unlimited on-site sessions','Annual wellness retreat','Full culture transformation'] },
    ],
    reviews:[{text:'Sick days dropped by 30% in the first six months. The ROI is undeniable — best investment we\'ve made in our team.',name:'Claire T.',role:'HR Director, FinTech Startup'},{text:'Our team\'s engagement scores hit an all-time high after launching the programme. Outstanding partners.',name:'Mark S.',role:'CEO, Creative Agency'}] },
];

const STEPS = [
  { num:'01', title:'Discover',  desc:'Browse our services and find the treatment that resonates with your health and wellbeing goals.' },
  { num:'02', title:'Consult',   desc:'Meet your practitioner for a personalised, no-obligation initial assessment at a time that suits you.' },
  { num:'03', title:'Begin',     desc:'Start your bespoke wellness programme at your own pace, on your schedule, in our beautiful space.' },
  { num:'04', title:'Thrive',    desc:'Track your progress, celebrate milestones, and sustain the lasting transformation you deserve.' },
];

const TEAM = [
  { emoji:'👩', first:'Sarah',  name:'Sarah Mitchell',  role:'Lead Massage Therapist',          creds:'ITEC Level 5 · 12 years experience · Hot Stone Certified' },
  { emoji:'🧑', first:'James',  name:'James Chen',      role:'Senior Yoga & Pilates Instructor', creds:'RYT 500 · Pilates Matwork Certified · 9 years experience' },
  { emoji:'👩', first:'Amara',  name:'Dr. Amara Osei',  role:'Registered Nutritionist',          creds:'MSc Nutrition · ANutr · 8 years clinical experience' },
  { emoji:'👩', first:'Elena',  name:'Dr. Elena Rossi', role:'Psychotherapist & CBT Specialist', creds:'DClinPsy · BABCP Accredited · 14 years experience' },
  { emoji:'👩', first:'Layla',  name:'Layla Hassan',    role:'Beauty & Skincare Specialist',     creds:'CIDESCO Certified · LED Therapy Specialist · 7 years experience' },
  { emoji:'🧑', first:'Marcus', name:'Marcus Webb',     role:'Corporate Wellness Consultant',    creds:'MSc Occupational Psychology · CIPD · 11 years experience' },
];

/* ============================================================
   BOOKING SERVICE DATA
   ============================================================ */
const BOOK_SERVICES = [
  { icon:'💆', name:'Massage Therapy',    from:'£65',  price:65  },
  { icon:'🧘', name:'Yoga & Pilates',     from:'£40',  price:40  },
  { icon:'🥗', name:'Nutrition Coaching', from:'£60',  price:60  },
  { icon:'🧠', name:'Mental Wellness',    from:'£80',  price:80  },
  { icon:'✨', name:'Beauty & Skincare',  from:'£55',  price:55  },
  { icon:'🏢', name:'Corporate Wellness', from:'£500', price:500 },
];

const BOOK_TIME_SLOTS = [
  '9:00 AM','9:30 AM','10:00 AM','10:30 AM','11:00 AM','11:30 AM',
  '1:00 PM','1:30 PM','2:00 PM','2:30 PM','3:00 PM','3:30 PM',
  '4:00 PM','4:30 PM','5:00 PM',
];

/* Booking wizard state (persists across step re-renders) */
let bookState = {
  step: 1, service: null, price: 0,
  date: null, time: null, practitioner: null,
  name: '', email: '', phone: '', notes: '',
  busySlots: [], calYear: null, calMonth: null,
};

/* ============================================================
   STATIC DATA
   ============================================================ */
const EVENTS = [
  { day:'15', month:'Apr', title:'Morning Mindfulness Circle',      desc:'Guided group meditation and breathwork in our serene studio.',              time:'8:00 AM',  location:'Studio A',        type:'Free',     spots:'12 spots left' },
  { day:'18', month:'Apr', title:'Plant-Based Nutrition Workshop',  desc:'Live cooking demo — learn to fuel your body with whole foods.',             time:'2:00 PM',  location:'Wellness Kitchen', type:'Ticketed', spots:'8 spots left'  },
  { day:'22', month:'Apr', title:'Outdoor Yoga Retreat',            desc:'A rejuvenating outdoor yoga experience at the local park.',                 time:'10:00 AM', location:'Riverside Park',   type:'Free',     spots:'20 spots left' },
  { day:'25', month:'Apr', title:'Stress-Free Living Seminar',      desc:'Expert panel on practical tools for managing modern life stress.',          time:'6:00 PM',  location:'Main Hall',        type:'Ticketed', spots:'30 spots left' },
  { day:'29', month:'Apr', title:'Sound Healing Journey',           desc:'Immersive sound bath using Tibetan bowls, gongs, and guided relaxation.',   time:'7:00 PM',  location:'Studio B',         type:'Ticketed', spots:'15 spots left' },
  { day:'03', month:'May', title:'Breathwork & Cold Exposure',      desc:'Wim Hof inspired breathing followed by guided cold exposure experience.',   time:'9:00 AM',  location:'Therapy Suite',    type:'Ticketed', spots:'6 spots left'  },
];

const NEWS = [
  { emoji:'🧠', bg:'hsla(152,40%,40%,0.1)', tag:'Mental Health', title:'The Science Behind Daily Meditation',        excerpt:'Just 10 minutes of daily meditation can reduce anxiety by up to 40%.', date:'Apr 5, 2026', read:'4 min' },
  { emoji:'🌱', bg:'hsla(40,87%,50%,0.1)',  tag:'Nutrition',     title:"Adaptogens: Nature's Stress Shield",         excerpt:'From ashwagandha to rhodiola — the most effective adaptogens explained.', date:'Apr 3, 2026', read:'6 min' },
  { emoji:'🏃', bg:'hsla(30,80%,50%,0.1)', tag:'Fitness',       title:'Zone 2 Training: Secret to Longevity',       excerpt:'Why low-intensity cardio is the most powerful thing you can do for health.', date:'Apr 1, 2026', read:'5 min' },
  { emoji:'😴', bg:'hsla(280,50%,60%,0.1)',tag:'Sleep',         title:'Optimising Your Sleep for Recovery',         excerpt:'Temperature, light, sound — the complete guide to perfect sleep.', date:'Mar 28, 2026', read:'7 min' },
  { emoji:'💧', bg:'hsla(200,80%,50%,0.1)',tag:'Hydration',     title:'Are You Actually Hydrating Correctly?',      excerpt:"Drinking water isn't enough. Learn the mineral balance your body needs.", date:'Mar 25, 2026', read:'4 min' },
  { emoji:'🫁', bg:'hsla(152,50%,40%,0.1)',tag:'Breathwork',    title:'Box Breathing: The Military Calm Technique', excerpt:'How Navy SEALs use this pattern to stay focused under extreme pressure.', date:'Mar 22, 2026', read:'3 min' },
];

const TESTIMONIALS = [
  { quote:'"WellBeing Hub has completely transformed my relationship with stress. The mindfulness sessions are world-class and the atmosphere is unlike anywhere else."',   name:'Isabelle Thornton', role:'Mindfulness Member' },
  { quote:'"After months of back pain, the therapy and fitness coaching here has been life-changing. I wish I had come sooner."',                                           name:'David Mitchell',    role:'Fitness & Therapy Client' },
  { quote:'"My nutritionist helped me understand my body without restrictive dieting. I have never felt more energised or balanced."',                                      name:'Priya Sharma',      role:'Nutrition Client' },
  { quote:'"The outdoor yoga retreat was pure magic. The instructors create such a warm, inclusive space for everyone."',                                                   name:'Rachel Thompson',   role:'Yoga Member' },
];

/* ============================================================
   UTILITIES
   ============================================================ */
function todayISO() { return new Date().toISOString().split('T')[0]; }

function showToast(msg, isErr = false) {
  const t = document.getElementById('toast');
  t.textContent = (isErr ? '✕  ' : '✓  ') + msg;
  t.className   = 'toast show' + (isErr ? ' err' : '');
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove('show'), 3500);
}

function setBtnLoading(btn, on, label = 'Please wait…') {
  if (!btn) return;
  if (on) { btn.dataset.orig = btn.innerHTML; btn.innerHTML = label; btn.classList.add('loading'); btn.disabled = true; }
  else    { btn.innerHTML = btn.dataset.orig || btn.innerHTML; btn.classList.remove('loading'); btn.disabled = false; }
}

function fmtDate(iso) {
  return new Date(iso + 'T12:00:00').toLocaleDateString('en-GB', { weekday:'long', year:'numeric', month:'long', day:'numeric' });
}

function fmtDateShort(iso) {
  return new Date(iso + 'T12:00:00').toLocaleDateString('en-GB', { day:'numeric', month:'long', year:'numeric' });
}

function buildRefNum() {
  return 'WB-' + Math.random().toString(36).slice(2, 8).toUpperCase();
}

/* ============================================================
   NAVBAR
   ============================================================ */
function initNavbar() {
  const nav    = document.getElementById('navbar');
  const toggle = document.getElementById('navToggle');
  const links  = document.getElementById('navLinks');
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 40), { passive: true });
  toggle?.addEventListener('click', () => links.classList.toggle('open'));
  document.querySelectorAll('.nav-link').forEach(a => {
    a.addEventListener('click', e => { e.preventDefault(); navigate(a.dataset.page); });
  });
}

/* ============================================================
   FOOTER
   ============================================================ */
function renderFooter() {
  return `
  <footer class="site-footer">
    <div class="footer-grid">
      <div class="footer-col">
        <div class="footer-brand-name">WellBeing<span>Hub</span></div>
        <p class="footer-tagline">Nurture your mind, body &amp; soul. Your journey to holistic wellness begins here.</p>
        <div class="footer-socials">
          <a class="footer-social" href="#" aria-label="Instagram">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
          </a>
          <a class="footer-social" href="#" aria-label="Facebook">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
          </a>
          <a class="footer-social" href="#" aria-label="YouTube">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon fill="#fff" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></svg>
          </a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Explore</h4>
        <ul class="footer-links">
          <li><a onclick="navigate('services')" style="cursor:pointer">Our Services</a></li>
          <li><a onclick="navigate('events')"   style="cursor:pointer">Events &amp; Retreats</a></li>
          <li><a onclick="navigate('booking')"  style="cursor:pointer">Book a Session</a></li>
          <li><a onclick="navigate('news')"     style="cursor:pointer">Wellness Journal</a></li>
          <li><a onclick="navigate('contact')"  style="cursor:pointer">Get in Touch</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Contact</h4>
        <div class="footer-contact-list">
          <div class="footer-contact-item">
            <div class="footer-contact-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg></div>
            <span>14 Wellness Lane, London W1A 1AA</span>
          </div>
          <div class="footer-contact-item">
            <div class="footer-contact-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.13.96.35 1.9.68 2.81a2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6.08 6.08l1.09-1.09a2 2 0 0 1 2.11-.45c.91.33 1.85.55 2.81.68a2 2 0 0 1 1.72 2z"/></svg></div>
            <span>+44 20 7946 0958</span>
          </div>
          <div class="footer-contact-item">
            <div class="footer-contact-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></div>
            <span>hello@wellbeinghub.co.uk</span>
          </div>
        </div>
      </div>
      <div class="footer-col footer-newsletter">
        <h4>Stay Connected</h4>
        <p>Join our hive for wellness tips, exclusive offers, and event updates.</p>
        <form class="newsletter-form" onsubmit="handleNewsletterSignup(event)">
          <input type="email" placeholder="Your email" required />
          <button type="submit">Join</button>
        </form>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 WellBeing Hub. All rights reserved.</span>
      <span class="footer-bottom-links">
        <a onclick="navigate('contact')" style="cursor:pointer">Privacy Policy</a>
        <a onclick="navigate('contact')" style="cursor:pointer">Terms of Service</a>
        <a onclick="navigate('contact')" style="cursor:pointer">Cookies</a>
      </span>
    </div>
  </footer>`;
}

function handleNewsletterSignup(e) {
  e.preventDefault();
  showToast("You're subscribed! Welcome to the WellBeing Hub community.");
  e.target.reset();
}

/* ============================================================
   PAGE: HOME
   ============================================================ */
function renderHome() {
  const features = [
    { icon:'🧘', title:'Mindfulness & Meditation', text:'Evidence-based practices to quiet the mind and restore deep balance.' },
    { icon:'🌿', title:'Holistic Therapies',        text:"From yoga to sound healing — restore your body's natural harmony." },
    { icon:'🥗', title:'Nutrition & Lifestyle',     text:'Personalised dietary plans and lifestyle coaching for lasting change.' },
    { icon:'💬', title:'Mental Health Support',     text:'Safe, confidential sessions with qualified therapists.' },
    { icon:'📅', title:'Events & Workshops',        text:'Regular wellness events, retreats, and community seminars.' },
    { icon:'📰', title:'Wellness Journal',          text:'Expert articles on health, mindfulness, and holistic living.' },
  ];
  return `
  <div class="page" id="page-home">
    <div class="hero">
      <div class="hero-left">
        <div class="hero-eyebrow">Premium Wellness · London</div>
        <h1 class="hero-heading">Find your<br><em>calm.</em></h1>
        <p class="hero-sub">A safe, expert-led space to improve your mental wellbeing, restore your body, and balance every area of your life.</p>
        <div class="hero-actions">
          <button class="btn btn-primary btn-lg" onclick="navigate('booking')">Book a Session</button>
          <button class="btn btn-outline btn-lg" onclick="navigate('services')">Explore Services</button>
        </div>
        <div class="hero-proof">
          <div class="hero-proof-avatars">
            <div class="hero-proof-avatar">🧘</div><div class="hero-proof-avatar">🌿</div>
            <div class="hero-proof-avatar">💬</div><div class="hero-proof-avatar">🏋️</div>
          </div>
          <div class="hero-proof-text">
            <div class="stars">★★★★★</div>
            <div><strong>2,400+ clients</strong> living better</div>
          </div>
        </div>
      </div>
      <div class="hero-right">
        <img class="hero-img" src="images/art.jpg" alt="Wellness practitioner" />
        <div class="hero-float">
          <div class="hero-float-label">This month's sessions</div>
          <div class="hero-float-stat">340+</div>
          <div class="hero-float-sub">✓ All fully accredited practitioners</div>
        </div>
      </div>
    </div>
    <div class="stats-strip">
      <div class="stat-cell"><span class="stat-n" data-target="2400">0</span><span class="stat-l">Happy Clients</span></div>
      <div class="stat-cell"><span class="stat-n" data-target="15">0</span><span class="stat-l">Expert Practitioners</span></div>
      <div class="stat-cell"><span class="stat-n" data-target="98">0</span><span class="stat-l">% Satisfaction Rate</span></div>
      <div class="stat-cell"><span class="stat-n" data-target="6">0</span><span class="stat-l">Wellness Services</span></div>
    </div>
    <section class="section">
      <div class="section-header">
        <p class="eyebrow">What We Offer</p>
        <h2 class="headline">Everything you need <em>to thrive.</em></h2>
        <p class="sub">A complete ecosystem of expert-led wellbeing services, all in one place.</p>
      </div>
      <div class="g3">
        ${features.map(f => `<div class="card card-dark"><div class="card-icon">${f.icon}</div><div class="card-title">${f.title}</div><div class="card-body">${f.text}</div></div>`).join('')}
      </div>
    </section>
    <div class="testimonials-wrap">
      <div style="max-width:1120px;margin:0 auto;padding:0 32px">
        <div class="section-header">
          <p class="eyebrow">Voices from Our Community</p>
          <h2 class="headline">What our clients <em>say.</em></h2>
        </div>
        <div class="testimonial-stage">
          ${TESTIMONIALS.map((t,i) => `<div class="t-slide" style="${i?'display:none':''}"><p class="testimonial-quote">${t.quote}</p><div class="testimonial-author">${t.name}</div><div class="testimonial-role">${t.role}</div></div>`).join('')}
          <div class="testimonial-dots">${TESTIMONIALS.map((_,i)=>`<button class="tdot${i?'':' active'}" data-dot="${i}" aria-label="Slide ${i+1}"></button>`).join('')}</div>
        </div>
      </div>
    </div>
    <section class="section" style="padding-top:0">
      <div class="cta-band">
        <h2>Ready to begin your journey?</h2>
        <p>Book your first session today and take the first step towards a healthier, more balanced life.</p>
        <button class="btn btn-primary btn-lg" onclick="navigate('booking')">Book Now — It's Easy</button>
      </div>
    </section>
    ${renderFooter()}
  </div>`;
}

/* ============================================================
   PAGE: SERVICES
   ============================================================ */
function renderSvcDetail(idx) {
  const s = SVC_DATA[idx];
  return `
    <div class="svc-detail-inner">
      <p class="svc-desc">${s.desc}</p>
      <div class="included-card">
        <h3>What's Included</h3>
        <div class="included-grid">${s.includes.map(item=>`<div class="check-item">${item}</div>`).join('')}</div>
      </div>
      <h3 style="font-family:'Playfair Display',serif;font-size:1.8rem;font-weight:700;color:var(--forest-dark);text-align:center;margin-bottom:32px;">Choose Your Plan</h3>
      <div class="pricing-grid">
        ${s.tiers.map(t=>`
          <div class="pricing-card ${t.featured?'featured':''}">
            ${t.featured?'<div class="pricing-badge">Most Popular</div>':''}
            <div class="pricing-tier">${t.name}</div>
            <div class="pricing-price">${t.price}</div>
            <div style="font-size:0.8rem;color:var(--t3);margin-bottom:20px;">${t.period}</div>
            <ul class="pricing-features">${t.features.map(f=>`<li>${f}</li>`).join('')}</ul>
            <button class="btn ${t.featured?'btn-primary':'btn-outline'}" onclick="navigate('booking')" style="width:100%;justify-content:center;margin-top:auto;">Book Now</button>
          </div>`).join('')}
      </div>
      <h3 class="reviews-heading">Client Reviews</h3>
      <div class="reviews-grid">
        ${s.reviews.map(r=>`<div class="review-card"><div class="review-stars">★★★★★</div><p class="review-text">"${r.text}"</p><div class="review-name">${r.name}</div><div style="font-size:0.78rem;color:var(--t3);margin-top:2px;">${r.role}</div></div>`).join('')}
      </div>
    </div>`;
}

function renderServices() {
  return `
  <div class="page" id="page-services">
    <div class="svc-hero">
      <p class="eyebrow" style="color:var(--honey-light)">Our Services</p>
      <h1>Expert Care for <em>Every Dimension</em><br>of Wellbeing</h1>
      <p class="svc-hero-sub">Discover our comprehensive range of therapeutic, wellness, and lifestyle services — each delivered by fully accredited practitioners.</p>
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:28px;">
        <button class="btn btn-primary btn-lg" onclick="navigate('booking')">Book a Session</button>
        <button class="btn btn-outline btn-lg" onclick="navigate('contact')" style="border-color:rgba(255,255,255,0.4);color:#fff;">Get in Touch</button>
      </div>
    </div>
    <div class="svc-tabs-wrap" id="svcTabsWrap">
      <div class="svc-tabs" id="svcTabs">
        ${SVC_TABS.map((t,i)=>`<button class="svc-tab${i===0?' active':''}" data-idx="${i}"><span>${t.icon}</span>${t.label}</button>`).join('')}
      </div>
    </div>
    <div class="svc-detail" id="svcDetailWrap">${renderSvcDetail(0)}</div>
    <div class="steps-wrap">
      <div class="steps-inner">
        <div class="section-header">
          <p class="eyebrow">Your Journey</p>
          <h2 class="headline">How It <em>Works</em></h2>
          <p class="sub">From your first visit to lasting transformation — here's what to expect.</p>
        </div>
        <div class="steps-grid">
          ${STEPS.map(s=>`<div class="step-card"><div class="step-num">${s.num}</div><div class="step-title">${s.title}</div><p class="step-desc">${s.desc}</p></div>`).join('')}
        </div>
      </div>
    </div>
    <section class="section">
      <div class="section-header">
        <p class="eyebrow">Our Practitioners</p>
        <h2 class="headline">Meet the <em>Team</em></h2>
        <p class="sub">Every practitioner is fully accredited, deeply experienced, and genuinely passionate about your wellbeing.</p>
      </div>
      <div class="team-grid">
        ${TEAM.map(m=>`<div class="team-card"><div class="team-avatar">${m.emoji}</div><h3 class="team-name">${m.name}</h3><div class="team-role">${m.role}</div><p class="team-creds">${m.creds}</p><a class="team-book" onclick="navigate('booking')">Book with ${m.first} →</a></div>`).join('')}
      </div>
    </section>
    ${renderFooter()}
  </div>`;
}

function initServices() {
  const tabs       = document.querySelectorAll('.svc-tab');
  const detailWrap = document.getElementById('svcDetailWrap');
  const tabsWrap   = document.getElementById('svcTabsWrap');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      detailWrap.innerHTML = renderSvcDetail(+tab.dataset.idx);
      const offset = (tabsWrap?.offsetHeight ?? 0) + (document.getElementById('navbar')?.offsetHeight ?? 0);
      window.scrollTo({ top: detailWrap.getBoundingClientRect().top + window.scrollY - offset - 16, behavior: 'smooth' });
    });
  });
}

/* ============================================================
   PAGE: EVENTS
   ============================================================ */
function renderEvents() {
  return `
  <div class="page" id="page-events">
    <section class="section">
      <div class="section-header">
        <p class="eyebrow">Upcoming Events</p>
        <h2 class="headline">Gather, grow, <em>glow.</em></h2>
        <p class="sub">Workshops, retreats, and group sessions designed to inspire and connect.</p>
      </div>
      <div class="events-list">
        ${EVENTS.map(e=>`
          <div class="event-row">
            <div class="event-date-box"><span class="event-day">${e.day}</span><span class="event-month">${e.month}</span></div>
            <div class="event-body">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px;flex-wrap:wrap;">
                <h3>${e.title}</h3><span class="chip ${e.type==='Free'?'chip-green':'chip-amber'}">${e.type}</span>
              </div>
              <p>${e.desc}</p>
              <div class="event-meta"><span>🕐 ${e.time}</span><span>📍 ${e.location}</span><span>👥 ${e.spots}</span></div>
            </div>
            <button class="btn btn-forest btn-sm" onclick="navigate('booking')">Register</button>
          </div>`).join('')}
      </div>
    </section>
    ${renderFooter()}
  </div>`;
}

/* ============================================================
   PAGE: NEWS
   ============================================================ */
function renderNews() {
  return `
  <div class="page" id="page-news">
    <section class="section">
      <div class="section-header">
        <p class="eyebrow">Wellness Journal</p>
        <h2 class="headline">Knowledge is <em>wellbeing.</em></h2>
        <p class="sub">Expert-written articles to guide and inspire your wellness journey.</p>
      </div>
      <div class="news-grid">
        ${NEWS.map(n=>`
          <div class="news-card">
            <div class="news-thumb" style="background:${n.bg}">${n.emoji}</div>
            <div class="news-content"><span class="news-tag">${n.tag}</span><h3>${n.title}</h3><p>${n.excerpt}</p></div>
            <div class="news-footer"><span>${n.date}</span><span>${n.read} read</span></div>
          </div>`).join('')}
      </div>
    </section>
    ${renderFooter()}
  </div>`;
}

/* ============================================================
   PAGE: BOOKING — Multi-step wizard
   ============================================================ */
function renderBookProgress() {
  const STEP_LABELS = ['Service', 'Date & Time', 'Details', 'Confirmed'];
  const step = bookState.step;
  return `
  <div class="book-steps">
    ${STEP_LABELS.map((lbl, i) => {
      const n = i + 1;
      const done   = n < step;
      const active = n === step;
      const line   = i < STEP_LABELS.length - 1 ? `<div class="bstep-line${done?' bline-done':''}"></div>` : '';
      return `
        <div class="bstep ${active?'bstep-active':''} ${done?'bstep-done':''}">
          <div class="bstep-circle">
            ${done
              ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`
              : n}
          </div>
          <span class="bstep-label">${lbl}</span>
        </div>${line}`;
    }).join('')}
  </div>`;
}

function renderCalendar() {
  const today = new Date(); today.setHours(0,0,0,0);
  const year  = bookState.calYear;
  const month = bookState.calMonth;
  const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const firstDow    = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  let cells = '';
  for (let i = 0; i < firstDow; i++) cells += '<div class="cal-cell cal-empty"></div>';
  for (let d = 1; d <= daysInMonth; d++) {
    const date    = new Date(year, month, d);
    const iso     = `${year}-${String(month+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    const isPast  = date < today;
    const isToday = date.getTime() === today.getTime();
    const isSel   = bookState.date === iso;
    let cls = 'cal-cell' + (isPast?' cal-past':'') + (isToday?' cal-today':'') + (isSel?' cal-selected':'');
    cells += `<div class="${cls}" ${isPast?'':'data-date="'+iso+'"'}>${d}</div>`;
  }
  return `
  <div class="cal-card">
    <div class="cal-header">
      <button class="cal-nav" id="calPrev">&#8249;</button>
      <span class="cal-title">${MONTHS[month]} ${year}</span>
      <button class="cal-nav" id="calNext">&#8250;</button>
    </div>
    <div class="cal-dow"><span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span></div>
    <div class="cal-grid">${cells}</div>
  </div>`;
}

function renderTimePanel() {
  return `
  <div class="time-panel">
    <h4 class="time-panel-heading">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
      Select Time
    </h4>
    ${bookState.date ? `
    <div class="time-grid">
      ${BOOK_TIME_SLOTS.map(t => {
        const taken = bookState.busySlots.includes(t);
        const sel   = bookState.time === t;
        return `<button class="tslot${taken?' tslot-taken':''}${sel?' tslot-sel':''}" data-time="${t}" ${taken?'disabled':''}>${t}</button>`;
      }).join('')}
    </div>` : `<p class="time-hint">Select a date to see available times.</p>`}
    <h4 class="time-panel-heading" style="margin-top:24px;">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
      Practitioner <span style="font-weight:400;font-size:0.78rem;color:var(--t3)">(optional)</span>
    </h4>
    <div class="pr-list">
      ${TEAM.slice(0, 3).map(p => `
        <div class="pr-item ${bookState.practitioner===p.name?'pr-selected':''}" data-name="${p.name}">
          <div class="pr-avatar">${p.emoji}</div>
          <div><div class="pr-name">${p.name}</div><div class="pr-role">${p.role}</div></div>
        </div>`).join('')}
    </div>
  </div>`;
}

function renderBookStep1() {
  return `
  <div class="page" id="page-booking">
    <div class="book-wrap">
      <p class="eyebrow" style="text-align:center;margin-bottom:8px;">Book a Session</p>
      <h1 class="book-title">Your Wellness, <em>Your Way</em></h1>
      ${renderBookProgress()}
      <div class="svc-pick-grid">
        ${BOOK_SERVICES.map(s => `
          <div class="svc-pick-card ${bookState.service===s.name?'svc-pick-sel':''}" data-name="${s.name}" data-price="${s.price}">
            <div class="svc-pick-icon">${s.icon}</div>
            <div class="svc-pick-name">${s.name}</div>
            <div class="svc-pick-price">from ${s.from}</div>
          </div>`).join('')}
      </div>
      <div class="book-nav">
        <div></div>
        <button class="book-btn-next${!bookState.service?' book-btn-dim':''}" id="bookNext" ${!bookState.service?'disabled':''}>Continue &rsaquo;</button>
      </div>
    </div>
    ${renderFooter()}
  </div>`;
}

function renderBookStep2() {
  const hasDateTime = bookState.date && bookState.time;
  return `
  <div class="page" id="page-booking">
    <div class="book-wrap">
      <p class="eyebrow" style="text-align:center;margin-bottom:8px;">Book a Session</p>
      <h1 class="book-title">Your Wellness, <em>Your Way</em></h1>
      ${renderBookProgress()}
      <div class="book-dt-grid">
        ${renderCalendar()}
        ${renderTimePanel()}
      </div>
      <div class="book-nav">
        <button class="book-btn-back" id="bookBack">&lsaquo; Back</button>
        <button class="book-btn-next${!hasDateTime?' book-btn-dim':''}" id="bookNext" ${!hasDateTime?'disabled':''}>Continue &rsaquo;</button>
      </div>
    </div>
    ${renderFooter()}
  </div>`;
}

function renderBookStep3() {
  const svc = BOOK_SERVICES.find(s => s.name === bookState.service);
  const displayDate = bookState.date ? new Date(bookState.date + 'T12:00:00').toLocaleDateString('en-GB', { day:'numeric', month:'long' }) : '—';
  return `
  <div class="page" id="page-booking">
    <div class="book-wrap">
      <p class="eyebrow" style="text-align:center;margin-bottom:8px;">Book a Session</p>
      <h1 class="book-title">Your Wellness, <em>Your Way</em></h1>
      ${renderBookProgress()}
      <div class="book-details-grid">
        <div class="book-details-form">
          <input class="book-input" type="text"  id="bName"  placeholder="Full Name"     value="${bookState.name}" />
          <input class="book-input" type="email" id="bEmail" placeholder="Email Address" value="${bookState.email}" />
          <input class="book-input" type="tel"   id="bPhone" placeholder="Phone Number"  value="${bookState.phone}" />
          <textarea class="book-input book-textarea" id="bNotes" placeholder="Any special requirements or notes…">${bookState.notes}</textarea>
        </div>
        <div class="book-summary-card">
          <h3>Booking Summary</h3>
          <div class="sum-row"><span>Service</span><strong>${bookState.service}</strong></div>
          <div class="sum-row"><span>Date</span><strong>${displayDate}</strong></div>
          <div class="sum-row"><span>Time</span><strong>${bookState.time}</strong></div>
          ${bookState.practitioner ? `<div class="sum-row"><span>Practitioner</span><strong>${bookState.practitioner}</strong></div>` : ''}
          <div class="sum-row sum-total"><span>Total</span><strong class="sum-price">£${svc?.price}</strong></div>
        </div>
      </div>
      <div class="book-nav">
        <button class="book-btn-back" id="bookBack">&lsaquo; Back</button>
        <button class="book-btn-next" id="bookNext">Confirm Booking &rsaquo;</button>
      </div>
    </div>
    ${renderFooter()}
  </div>`;
}

function renderBookStep4(ref) {
  const displayDate = bookState.date ? fmtDateShort(bookState.date) : '—';
  return `
  <div class="page" id="page-booking">
    <div class="book-wrap">
      <h1 class="book-title">Your Wellness, <em>Your Way</em></h1>
      ${renderBookProgress()}
      <div class="book-confirmed">
        <div class="book-confirmed-icon">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <h2 class="book-confirmed-title">Booking Confirmed!</h2>
        <p class="book-confirmed-sub">Your reference number is</p>
        <div class="book-ref">${ref}</div>
        <div class="book-confirmed-card">
          <div>Service: <strong>${bookState.service}</strong></div>
          <div>Date: <strong>${displayDate}</strong></div>
          <div>Time: <strong>${bookState.time}</strong></div>
          <div>Name: <strong>${bookState.name}</strong></div>
          <div>Email: <strong>${bookState.email}</strong></div>
        </div>
        <p class="book-confirmed-note">A confirmation email has been sent. We look forward to welcoming you.</p>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:28px;">
          <button class="btn btn-outline" onclick="navigate('home')">Back to Home</button>
          <button class="btn btn-primary" onclick="navigate('booking')">Book Another</button>
        </div>
      </div>
    </div>
    ${renderFooter()}
  </div>`;
}

function renderBooking() {
  /* Reset state on fresh page navigation */
  Object.assign(bookState, { step:1, service:null, price:0, date:null, time:null, practitioner:null, name:'', email:'', phone:'', notes:'', busySlots:[] });
  const t = new Date();
  bookState.calYear  = t.getFullYear();
  bookState.calMonth = t.getMonth();
  return renderBookStep1();
}

function goBookStep(n) {
  bookState.step = n;
  const renders = { 1:renderBookStep1, 2:renderBookStep2, 3:renderBookStep3 };
  document.getElementById('app').innerHTML = renders[n]();
  initBookStep();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function initBookStep() {
  const step = bookState.step;

  /* ── BACK button ── */
  document.getElementById('bookBack')?.addEventListener('click', () => goBookStep(step - 1));

  if (step === 1) {
    /* Service selection */
    document.querySelectorAll('.svc-pick-card').forEach(card => {
      card.addEventListener('click', () => {
        bookState.service = card.dataset.name;
        bookState.price   = +card.dataset.price;
        document.querySelectorAll('.svc-pick-card').forEach(c => c.classList.remove('svc-pick-sel'));
        card.classList.add('svc-pick-sel');
        const btn = document.getElementById('bookNext');
        btn.disabled = false;
        btn.classList.remove('book-btn-dim');
      });
    });
    document.getElementById('bookNext')?.addEventListener('click', () => {
      if (bookState.service) goBookStep(2);
    });
  }

  if (step === 2) {
    /* Calendar navigation */
    document.getElementById('calPrev')?.addEventListener('click', () => {
      const d = new Date(bookState.calYear, bookState.calMonth - 1, 1);
      const today = new Date(); today.setDate(1); today.setHours(0,0,0,0);
      if (d >= today) { bookState.calYear = d.getFullYear(); bookState.calMonth = d.getMonth(); }
      goBookStep(2);
    });
    document.getElementById('calNext')?.addEventListener('click', () => {
      const d = new Date(bookState.calYear, bookState.calMonth + 1, 1);
      bookState.calYear = d.getFullYear(); bookState.calMonth = d.getMonth();
      goBookStep(2);
    });

    /* Date click */
    document.querySelectorAll('.cal-cell[data-date]').forEach(cell => {
      cell.addEventListener('click', async () => {
        bookState.date = cell.dataset.date;
        bookState.time = null;
        bookState.busySlots = [];
        /* Refresh step 2 immediately to show date selected */
        document.getElementById('app').innerHTML = renderBookStep2();
        await initBookStep();
        /* Load busy slots from Supabase */
        try {
          const { data } = await supabase.from('bookings').select('time').eq('date', bookState.date);
          bookState.busySlots = (data || []).map(b => b.time);
        } catch { bookState.busySlots = []; }
        /* Re-render time panel only */
        document.querySelector('.time-panel').outerHTML;
        document.getElementById('app').innerHTML = renderBookStep2();
        initBookStep();
      });
    });

    /* Time slot click */
    document.addEventListener('click', e => {
      const slot = e.target.closest('.tslot:not(.tslot-taken)');
      if (!slot || !slot.dataset.time) return;
      bookState.time = slot.dataset.time;
      document.querySelectorAll('.tslot').forEach(s => s.classList.remove('tslot-sel'));
      slot.classList.add('tslot-sel');
      const btn = document.getElementById('bookNext');
      if (btn) { btn.disabled = false; btn.classList.remove('book-btn-dim'); }
    }, { once: false });

    /* Practitioner click */
    document.querySelectorAll('.pr-item').forEach(item => {
      item.addEventListener('click', () => {
        if (bookState.practitioner === item.dataset.name) {
          bookState.practitioner = null;
          item.classList.remove('pr-selected');
        } else {
          bookState.practitioner = item.dataset.name;
          document.querySelectorAll('.pr-item').forEach(i => i.classList.remove('pr-selected'));
          item.classList.add('pr-selected');
        }
      });
    });

    document.getElementById('bookNext')?.addEventListener('click', () => {
      if (bookState.date && bookState.time) goBookStep(3);
    });
  }

  if (step === 3) {
    /* Persist field values on input */
    ['bName','bEmail','bPhone','bNotes'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', () => {
        if (id==='bName')  bookState.name  = el.value;
        if (id==='bEmail') bookState.email = el.value;
        if (id==='bPhone') bookState.phone = el.value;
        if (id==='bNotes') bookState.notes = el.value;
      });
    });

    document.getElementById('bookNext')?.addEventListener('click', async () => {
      const name  = document.getElementById('bName').value.trim();
      const email = document.getElementById('bEmail').value.trim();
      if (!name || !email) { showToast('Please enter your name and email.', true); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showToast('Please enter a valid email address.', true); return; }
      bookState.name  = name;
      bookState.email = email;
      bookState.phone = document.getElementById('bPhone').value.trim();
      bookState.notes = document.getElementById('bNotes').value.trim();
      const btn = document.getElementById('bookNext');
      setBtnLoading(btn, true, 'Confirming…');
      try {
        const { error } = await supabase.from('bookings').insert([{
          name: bookState.name, email: bookState.email,
          service: bookState.service, date: bookState.date, time: bookState.time,
          notes: bookState.notes || null
        }]);
        if (error) throw error;
        supabase.functions.invoke('send-booking-email', { body: { name:bookState.name, email:bookState.email, service:bookState.service, date:bookState.date, time:bookState.time } }).catch(()=>{});
      } catch (e) {
        setBtnLoading(btn, false);
        showToast('Booking failed: ' + e.message, true);
        return;
      }
      const ref = buildRefNum();
      bookState.step = 4;
      document.getElementById('app').innerHTML = renderBookStep4(ref);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

function initBooking() { initBookStep(); }

/* ============================================================
   PAGE: CONTACT — full redesign
   ============================================================ */
function renderContact() {
  const infoCards = [
    { icon:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>', title:'Visit Us',       lines:['14 Wellness Lane,','London W1A 1AA'] },
    { icon:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.13.96.35 1.9.68 2.81a2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6.08 6.08l1.09-1.09a2 2 0 0 1 2.11-.45c.91.33 1.85.55 2.81.68a2 2 0 0 1 1.72 2z"/></svg>', title:'Call Us',        lines:['+44 20 7946 0958'] },
    { icon:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>', title:'Email Us',       lines:['hello@wellbeinghub.co.uk'] },
    { icon:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>', title:'Opening Hours', lines:['Mon–Fri: 8:00am – 8:00pm','Sat–Sun: 9:00am – 5:00pm'] },
  ];

  const faqs = [
    { q:'What should I wear to a yoga class?', a:'Comfortable, breathable clothing that allows freedom of movement. We provide yoga mats, blocks, and straps. Please bring a water bottle and arrive 10 minutes early for your first class.' },
    { q:'Do you offer free consultations?',    a:'Yes! We offer a complimentary 20-minute introductory consultation for all new clients to help identify the best services for your goals.' },
    { q:'What is your cancellation policy?',   a:'We require at least 24 hours notice for cancellations. Sessions cancelled with less than 24 hours notice may be charged at 50% of the session fee.' },
    { q:'Can I purchase gift vouchers?',       a:'Absolutely! Gift vouchers are available in any denomination. Contact us to arrange a bespoke gift voucher for someone special.' },
    { q:'Is parking available?',              a:'There is limited on-street parking nearby. We recommend using public transport or the nearest car park which is a 5-minute walk away.' },
    { q:'Do you cater for dietary requirements on retreats?', a:'Yes, we accommodate all dietary requirements including vegan, vegetarian, gluten-free, and allergen-free options. Please let us know your requirements when booking.' },
  ];

  return `
  <div class="page" id="page-contact">

    <!-- Hero -->
    <div class="ct-hero">
      <div class="ct-hex ct-h1"></div><div class="ct-hex ct-h2"></div>
      <div class="ct-hex ct-h3"></div><div class="ct-hex ct-h4"></div>
      <div class="ct-hex ct-h5"></div><div class="ct-hex ct-h6"></div>
      <p class="eyebrow">Get in Touch</p>
      <h1 class="ct-hero-title">We'd Love to <em>Hear from You</em></h1>
      <p class="ct-hero-sub">Whether you have a question about our services, need help booking, or simply want to say hello — our friendly team is here to help.</p>
    </div>

    <!-- 4 info cards -->
    <div class="ct-info-strip">
      ${infoCards.map(c => `
        <div class="ct-info-card">
          <div class="ct-info-icon">${c.icon}</div>
          <h3>${c.title}</h3>
          <p>${c.lines.join('<br>')}</p>
        </div>`).join('')}
    </div>

    <!-- Form + right panel -->
    <div class="ct-split section">
      <div class="ct-form-card" id="contactCard">
        <h2>Send Us a Message</h2>
        <form id="contactForm" novalidate>
          <input class="book-input" type="text"  id="cName"  placeholder="Full Name" />
          <input class="book-input" type="email" id="cEmail" placeholder="Email Address" />
          <input class="book-input" type="tel"   id="cPhone" placeholder="Phone Number" />
          <select class="book-input book-select" id="cSubject">
            <option value="">Select a subject…</option>
            <option>General Enquiry</option><option>Booking</option><option>Services</option>
            <option>Events</option><option>Corporate Wellness</option><option>Feedback</option>
          </select>
          <textarea class="book-input book-textarea" id="cMsg" placeholder="Your message…"></textarea>
          <div class="ct-preferred">
            <span>Preferred contact method</span>
            <div class="ct-method-row">
              <button type="button" class="ct-method active" data-m="email">Email</button>
              <button type="button" class="ct-method" data-m="phone">Phone</button>
            </div>
          </div>
          <button type="submit" class="ct-send-btn" id="contactBtn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            Send Message
          </button>
        </form>
      </div>

      <div class="ct-right">
        <div class="ct-map-card">
          <div class="ct-map-pin">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          </div>
          <h3>Find Us in London</h3>
          <p>14 Wellness Lane, London W1A 1AA</p>
          <p class="ct-map-note">5 min walk from Oxford Circus tube</p>
        </div>
        <div class="ct-social-card">
          <h3>Connect With Us</h3>
          <div class="ct-social-chips">
            <a class="ct-chip" href="#">Instagram</a>
            <a class="ct-chip" href="#">Facebook</a>
            <a class="ct-chip" href="#">YouTube</a>
            <a class="ct-chip" href="#">LinkedIn</a>
          </div>
        </div>
      </div>
    </div>

    <!-- FAQ -->
    <div class="faq-section section">
      <h2 class="faq-title">Frequently Asked Questions</h2>
      <div class="faq-list">
        ${faqs.map((f,i) => `
          <div class="faq-item">
            <button class="faq-q" data-faq="${i}">
              <span>${f.q}</span>
              <svg class="faq-chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
            <div class="faq-a" id="faq-a-${i}" style="display:none"><p>${f.a}</p></div>
          </div>`).join('')}
      </div>
    </div>

    ${renderFooter()}
  </div>`;
}

function initContact() {
  /* FAQ accordion */
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const ans  = document.getElementById('faq-a-' + btn.dataset.faq);
      const chev = btn.querySelector('.faq-chev');
      const isOpen = ans.style.display !== 'none';
      ans.style.display = isOpen ? 'none' : 'block';
      chev.style.transform = isOpen ? '' : 'rotate(180deg)';
    });
  });

  /* Contact method toggle */
  document.querySelectorAll('.ct-method').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.ct-method').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  /* Form submit */
  const form = document.getElementById('contactForm');
  const sbtn = document.getElementById('contactBtn');
  form?.addEventListener('submit', async e => {
    e.preventDefault();
    const name  = document.getElementById('cName').value.trim();
    const email = document.getElementById('cEmail').value.trim();
    const msg   = document.getElementById('cMsg').value.trim();
    if (!name || !email || !msg) { showToast('Please fill in all required fields.', true); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showToast('Please enter a valid email.', true); return; }
    setBtnLoading(sbtn, true, 'Sending…');
    try {
      await supabase.from('contact_messages').insert([{
        name, email,
        subject: document.getElementById('cSubject').value || null,
        message: msg,
      }]);
    } catch {}
    form.reset(); setBtnLoading(sbtn, false);
    showToast("Message sent! We'll be in touch within 24 hours.");
  });
}

/* ============================================================
   HOME EFFECTS
   ============================================================ */
function initHome() {
  const nums = document.querySelectorAll('.stat-n[data-target]');
  if (nums.length) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target, end = parseInt(el.dataset.target, 10), dur = 1800, step = 16;
        let cur = 0;
        const timer = setInterval(() => {
          cur = Math.min(cur + end / (dur / step), end);
          el.textContent = Math.round(cur);
          if (cur >= end) {
            el.textContent = end >= 100 ? end.toLocaleString() + '+' : end + (end === 98 ? '' : '+');
            clearInterval(timer);
          }
        }, step);
        obs.unobserve(el);
      });
    }, { threshold: 0.5 });
    nums.forEach(n => obs.observe(n));
  }

  const slides = document.querySelectorAll('.t-slide');
  const dots   = document.querySelectorAll('.tdot');
  if (!slides.length) return;
  let cur = 0;
  function goTo(idx) {
    slides[cur].style.display = 'none'; dots[cur].classList.remove('active');
    cur = idx;
    slides[cur].style.display = ''; dots[cur].classList.add('active');
  }
  dots.forEach(d => d.addEventListener('click', () => goTo(+d.dataset.dot)));
  setInterval(() => goTo((cur + 1) % slides.length), 5000);
}

/* ============================================================
   ROUTER
   ============================================================ */
const ROUTES = {
  home:     { render: renderHome,     init: initHome },
  services: { render: renderServices, init: initServices },
  events:   { render: renderEvents },
  booking:  { render: renderBooking,  init: initBooking },
  contact:  { render: renderContact,  init: initContact },
  news:     { render: renderNews },
};

function navigate(page) {
  if (!ROUTES[page]) page = 'home';
  if (location.hash !== '#' + page) history.pushState(null, '', '#' + page);
  renderPage(page);
}

function renderPage(page) {
  if (!ROUTES[page]) page = 'home';
  const route = ROUTES[page];
  document.querySelectorAll('.nav-link').forEach(a => a.classList.toggle('active', a.dataset.page === page));
  document.getElementById('navLinks')?.classList.remove('open');
  document.getElementById('app').innerHTML = route.render();
  route.init?.();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function pageFromHash() {
  const h = location.hash.replace('#','').toLowerCase();
  return ROUTES[h] ? h : 'home';
}

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  window.addEventListener('popstate', () => renderPage(pageFromHash()));
  renderPage(pageFromHash());
});
