/* dhamma-v2-components.jsx
   Icons · Illustrations · Demo Overlay · Transitions
   Export all to window for use by the main app
*/

/* ── SVG ICONS ── */
const Icons = {
  Home: ({size=24,active=false,accent="#D4760E"}) => {
    const c = active?accent:"#AFA090";
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path d="M3 9.5L12 3L21 9.5V20C21 20.55 20.55 21 20 21H15V15H9V21H4C3.45 21 3 20.55 3 20V9.5Z"
          fill={active?"rgba(212,118,14,0.15)":"none"} stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    );
  },
  List: ({size=24,active=false,accent="#D4760E"}) => {
    const c = active?accent:"#AFA090";
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <rect x="3" y="4" width="18" height="2.5" rx="1.25" fill={c}/>
        <rect x="3" y="10.75" width="18" height="2.5" rx="1.25" fill={c} opacity={active?0.75:0.55}/>
        <rect x="3" y="17.5" width="12" height="2.5" rx="1.25" fill={c} opacity={active?0.45:0.35}/>
      </svg>
    );
  },
  Inbox: ({size=24,active=false,accent="#D4760E"}) => {
    const c = active?accent:"#AFA090";
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path d="M3 8L12 13.5L21 8" stroke={c} strokeWidth="1.8" strokeLinecap="round"/>
        <rect x="3" y="6" width="18" height="13" rx="2" stroke={c} strokeWidth="1.8" fill={active?"rgba(212,118,14,0.12)":"none"}/>
      </svg>
    );
  },
  Person: ({size=24,active=false,accent="#D4760E"}) => {
    const c = active?accent:"#AFA090";
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="8" r="4" stroke={c} strokeWidth="1.8" fill={active?"rgba(212,118,14,0.12)":"none"}/>
        <path d="M4 20C4 16.13 7.58 13 12 13C16.42 13 20 16.13 20 20" stroke={c} strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    );
  },
  Dashboard: ({size=24,active=false,accent="#2A5C8A"}) => {
    const c = active?accent:"#AFA090";
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="8" height="8" rx="2" stroke={c} strokeWidth="1.8" fill={active?"rgba(42,92,138,0.15)":"none"}/>
        <rect x="13" y="3" width="8" height="8" rx="2" stroke={c} strokeWidth="1.8" fill={active?"rgba(42,92,138,0.12)":"none"}/>
        <rect x="3" y="13" width="8" height="8" rx="2" stroke={c} strokeWidth="1.8" fill="none" opacity="0.5"/>
        <rect x="13" y="13" width="8" height="8" rx="2" stroke={c} strokeWidth="1.8" fill="none" opacity="0.35"/>
      </svg>
    );
  },
  Apps: ({size=24,active=false,accent="#2A5C8A"}) => {
    const c = active?accent:"#AFA090";
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path d="M3 8L12 3L21 8V16L12 21L3 16V8Z" stroke={c} strokeWidth="1.8" strokeLinejoin="round" fill={active?"rgba(42,92,138,0.12)":"none"}/>
        <path d="M12 3V21M3 8L21 8" stroke={c} strokeWidth="1.4" opacity="0.5"/>
      </svg>
    );
  },
  People: ({size=24,active=false,accent="#2A5C8A"}) => {
    const c = active?accent:"#AFA090";
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <circle cx="9" cy="7.5" r="3" stroke={c} strokeWidth="1.8"/>
        <path d="M2 20C2 16.68 5.13 14.5 9 14.5C12.87 14.5 16 16.68 16 20" stroke={c} strokeWidth="1.8" strokeLinecap="round"/>
        <circle cx="17" cy="7.5" r="2.5" stroke={c} strokeWidth="1.5" opacity="0.6"/>
        <path d="M19 14.5C20.9 15.2 22 16.8 22 20" stroke={c} strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/>
      </svg>
    );
  },
  Calendar: ({size=24,active=false,accent="#2A5C8A"}) => {
    const c = active?accent:"#AFA090";
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <rect x="3" y="5" width="18" height="16" rx="2" stroke={c} strokeWidth="1.8" fill={active?"rgba(42,92,138,0.1)":"none"}/>
        <path d="M3 10H21" stroke={c} strokeWidth="1.6"/>
        <path d="M8 3V7M16 3V7" stroke={c} strokeWidth="1.8" strokeLinecap="round"/>
        <rect x="7" y="13.5" width="2.5" height="2.5" rx="0.5" fill={c} opacity="0.8"/>
        <rect x="11" y="13.5" width="2.5" height="2.5" rx="0.5" fill={c} opacity="0.5"/>
        <rect x="15" y="13.5" width="2.5" height="2.5" rx="0.5" fill={c} opacity="0.3"/>
      </svg>
    );
  },
  Lightning: ({size=24,active=false,accent="#2A5C8A"}) => {
    const c = active?accent:"#AFA090";
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path d="M13 2L4 14H12L11 22L20 10H12L13 2Z" stroke={c} strokeWidth="1.8"
          strokeLinejoin="round" fill={active?"rgba(42,92,138,0.15)":"none"}/>
      </svg>
    );
  },
  Lotus: ({size=32,color="#D4760E",opacity=1}) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      {[0,45,90,135].map(r => (
        <ellipse key={r} cx="16" cy="16" rx="4.5" ry="11" fill={color} opacity={opacity*0.35}
          transform={`rotate(${r} 16 16)`}/>
      ))}
      {[22.5,67.5,112.5,157.5].map(r => (
        <ellipse key={r} cx="16" cy="16" rx="3" ry="8" fill={color} opacity={opacity*0.6}
          transform={`rotate(${r} 16 16)`}/>
      ))}
      <circle cx="16" cy="16" r="5" fill={color} opacity={opacity}/>
      <circle cx="16" cy="16" r="2.5" fill="rgba(255,255,255,0.35)"/>
    </svg>
  ),
  Back: ({size=24,color="#D4760E"}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M15 18L9 12L15 6" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Check: ({size=20,color="#3D6847"}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M5 13L9 17L19 7" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  X: ({size=20,color="#C0392B"}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M18 6L6 18M6 6L18 18" stroke={color} strokeWidth="2.2" strokeLinecap="round"/>
    </svg>
  ),
  Bell: ({size=24,color="#AFA090"}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M18 8C18 6.4 17.37 4.84 16.24 3.71C15.1 2.57 13.55 2 12 2C10.45 2 8.9 2.57 7.76 3.71C6.63 4.84 6 6.4 6 8C6 15 3 17 3 17H21C21 17 18 15 18 8Z" stroke={color} strokeWidth="1.8"/>
      <path d="M13.73 21C13.56 21.3 13.32 21.55 13.03 21.72C12.74 21.89 12.4 21.98 12.06 21.98C11.72 21.98 11.39 21.89 11.1 21.72C10.81 21.55 10.57 21.3 10.4 21" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
  Search: ({size=24,color="#AFA090"}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="11" cy="11" r="7" stroke={color} strokeWidth="1.8"/>
      <path d="M16.5 16.5L21 21" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
};

/* ── LOTUS HERO ILLUSTRATION ── */
function LotusHero({color="#D4760E", opacity=0.1, size=220, right=-40, bottom=-30}) {
  const cx = size * 0.65;
  const cy = size * 0.65;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}
      style={{position:"absolute",right,bottom,pointerEvents:"none",overflow:"visible"}}>
      {[0,45,90,135].map(r => (
        <ellipse key={r} cx={cx} cy={cy} rx={size*0.18} ry={size*0.48}
          fill={color} opacity={opacity}
          transform={`rotate(${r} ${cx} ${cy})`}/>
      ))}
      {[22.5,67.5,112.5,157.5].map(r => (
        <ellipse key={r} cx={cx} cy={cy} rx={size*0.12} ry={size*0.34}
          fill={color} opacity={opacity*1.4}
          transform={`rotate(${r} ${cx} ${cy})`}/>
      ))}
      <circle cx={cx} cy={cy} r={size*0.18} fill={color} opacity={opacity*1.8}/>
      <circle cx={cx} cy={cy} r={size*0.09} fill="rgba(255,255,255,0.2)"/>
    </svg>
  );
}

/* ── MOUNTAIN SILHOUETTE ── */
function MountainSilhouette({color="rgba(255,255,255,0.09)"}) {
  return (
    <svg width="390" height="90" viewBox="0 0 390 90" preserveAspectRatio="none"
      style={{position:"absolute",bottom:0,left:0,right:0,pointerEvents:"none"}}>
      <polygon points="0,90 55,32 110,60 165,18 225,52 285,24 340,48 390,33 390,90" fill={color} opacity="0.5"/>
      <polygon points="0,90 35,52 90,72 150,38 215,68 270,42 330,58 390,44 390,90" fill={color} opacity="0.7"/>
      {/* Snow caps */}
      <polygon points="160,18 165,6 170,18" fill="rgba(255,255,255,0.75)"/>
      <polygon points="280,24 285,12 290,24" fill="rgba(255,255,255,0.8)"/>
      <polygon points="50,32 55,20 60,32" fill="rgba(255,255,255,0.65)"/>
    </svg>
  );
}

/* ── MEDITATION FIGURE ── */
function MeditationFigure({size=130, color="rgba(255,255,255,0.13)"}) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100"
      style={{position:"absolute",right:-10,bottom:-10,pointerEvents:"none"}}>
      {/* Halo */}
      <circle cx="50" cy="22" r="19" fill="none" stroke={color} strokeWidth="1.5" opacity="0.6"/>
      {/* Head */}
      <circle cx="50" cy="22" r="12" fill={color}/>
      {/* Body */}
      <path d="M35 46 C35 38 42 34 50 34 C58 34 65 38 65 46" fill={color}/>
      {/* Legs */}
      <path d="M24 68 C27 52 38 48 50 48 C62 48 73 52 76 68 L76 74 C72 70 62 67 50 67 C38 67 28 70 24 74 Z" fill={color}/>
      {/* Arms */}
      <path d="M36 51 C28 56 25 63 27 68" stroke={color} strokeWidth="3.5" strokeLinecap="round" fill="none"/>
      <path d="M64 51 C72 56 75 63 73 68" stroke={color} strokeWidth="3.5" strokeLinecap="round" fill="none"/>
    </svg>
  );
}

/* ── DEMO FLOWS DATA ── */
const DEMO_FLOWS = [
  {
    id:"teacher_apply", emoji:"👨‍🏫", color:"#D4760E",
    name:"Teacher: Browse & Apply",
    nameNp:"शिक्षक: खोज र आवेदन",
    initialScreen:"home", initialParam:null,
    steps:[
      { x:195, y:490, navScreen:null,
        caption:"Matched courses appear here, ranked by how well they fit your profile & availability.",
        captionNp:"तपाईंको प्रोफाइलसँग मिलेका पाठ्यक्रमहरू यहाँ देखिन्छन्।",
        action:"Tap a course card to see details →" },
      { x:195, y:715, navScreen:"courseDetail", navParam:"first",
        caption:"Review course details, location, dates, language, and your 5-point eligibility check.",
        captionNp:"पाठ्यक्रमको विवरण, मिति, भाषा र योग्यता जाँच गर्नुहोस्।",
        action:"Tap 'Apply to Serve' →" },
      { x:195, y:450, navScreen:null,
        caption:"Application submitted! The center admin will review and notify you by email. 🙏 Sadhu!",
        captionNp:"आवेदन पेश भयो! व्यवस्थापकले समीक्षा गरी सूचित गर्नेछन्। 🙏",
        action:null },
    ]
  },
  {
    id:"admin_approve", emoji:"✅", color:"#2A5C8A",
    name:"Admin: Review & Approve",
    nameNp:"व्यवस्थापक: समीक्षा र स्वीकृति",
    initialScreen:"adminInbox", initialParam:null,
    steps:[
      { x:195, y:310, navScreen:null,
        caption:"All pending teacher applications arrive here. Cards show match score and languages.",
        captionNp:"सबै विचाराधीन आवेदनहरू यहाँ आउँछन्।",
        action:"Tap an application to review →" },
      { x:195, y:380, navScreen:"adminReview", navParam:"first",
        caption:"Full teacher profile: eligibility checks, match score, teaching history, admin notes.",
        captionNp:"पूर्ण शिक्षक प्रोफाइल: योग्यता, इतिहास र टिप्पणी।",
        action:"Scroll down to action buttons →" },
      { x:130, y:710, navScreen:null,
        caption:"Approve to confirm this AT, or Reject with a written reason sent to the teacher.",
        captionNp:"स्वीकृत गर्न Approve थिच्नुहोस् वा कारण सहित अस्वीकार गर्नुहोस्।",
        action:"Tap ✓ Approve Application" },
      { x:195, y:500, navScreen:null,
        caption:"Done! Teacher notified by email. Course is now scheduled. Sadhu! 🙏",
        captionNp:"सम्पन्न! शिक्षकलाई इमेलमा सूचित गरियो। साधु! 🙏",
        action:null },
    ]
  },
  {
    id:"auto_schedule", emoji:"⚡", color:"#3D6847",
    name:"Admin: Run Auto-Schedule",
    nameNp:"स्वत: तालिका चलाउनुहोस्",
    initialScreen:"adminAutoSchedule", initialParam:null,
    steps:[
      { x:195, y:200, navScreen:null,
        caption:"AI matches all open courses to available teachers — by language, location, availability, festival blocks, and rest gaps.",
        captionNp:"AI ले भाषा, स्थान, उपलब्धता र उत्सव ब्लकका आधारमा मिलान गर्छ।",
        action:"See criteria chips ↓" },
      { x:195, y:490, navScreen:null,
        caption:"Each assignment shows ✓ High confidence, ⚠ Review needed, or ✗ Unassigned with reason.",
        captionNp:"प्रत्येक असाइनमेन्टको विश्वास स्तर देखाउँछ।",
        action:"Scroll to review all →" },
      { x:280, y:720, navScreen:null,
        caption:"Finalize the draft to send email + calendar invites to all assigned teachers in one tap.",
        captionNp:"मस्यौदा अन्तिम गरी सबै शिक्षकहरूलाई एकै थिचाइमा इमेल पठाउनुहोस्।",
        action:"Tap ✓ Finalize & Notify" },
    ]
  },
  {
    id:"nepal_ui", emoji:"🇳🇵", color:"#8B1E3F",
    name:"Switch to Nepali UI",
    nameNp:"नेपाली UI मा स्विच गर्नुहोस्",
    initialScreen:"home", initialParam:null,
    steps:[
      { x:342, y:148, navScreen:null,
        caption:"Tap the 🌐 language toggle in the top-right to switch the entire app to Nepali script.",
        captionNp:"सम्पूर्ण एप नेपाली लिपिमा बदल्न माथि-दायाँको 🌐 बटन थिच्नुहोस्।",
        action:"Tap 🌐 नेपाली" },
      { x:195, y:380, navScreen:null,
        caption:"All nav labels, headings, buttons and status text are now in Nepali (नेपाली) 🇳🇵",
        captionNp:"सबै नेभिगेसन, शीर्षक र बटनहरू अब नेपालीमा छन् 🇳🇵",
        action:"Explore the full Nepali UI →" },
      { x:200, y:225, navScreen:"courses",
        caption:"Filter by Nepal 🇳🇵 to see courses at Dhamma Shringa, Kathmandu Valley specifically.",
        captionNp:"नेपाल 🇳🇵 फिल्टर थिचेर धम्म श्रृंगका पाठ्यक्रमहरू हेर्नुहोस्।",
        action:"Tap Nepal 🇳🇵 filter chip" },
    ]
  },
  {
    id:"server_apply", emoji:"🌿", color:"#9B6B14",
    name:"Server: Apply to Serve",
    nameNp:"सेवक: सेवाका लागि आवेदन",
    initialScreen:"serverDash", initialParam:null,
    steps:[
      { x:195, y:380, navScreen:null,
        caption:"Open Opportunities show every course where servers are still needed. Tap any card to see full details.",
        captionNp:"सेवक चाहिने सबै पाठ्यक्रमहरू यहाँ देखिन्छन्। विवरण हेर्न कार्डमा थिच्नुहोस्।",
        action:"Tap a course card →" },
      { x:195, y:680, navScreen:"serverCourseDetail", navParam:"first",
        caption:"Course detail shows daily schedule, available service areas, and what to expect as a server.",
        captionNp:"पाठ्यक्रमको दैनिक तालिका, उपलब्ध सेवा क्षेत्र र अपेक्षाहरू देखिन्छन्।",
        action:"Tap Apply to Serve →" },
      { x:195, y:380, navScreen:"serverApply", navParam:"first",
        caption:"Pick one or more service areas — Kitchen, Dhamma Hall, Compound, etc — and choose Full or Partial duration.",
        captionNp:"सेवा क्षेत्र छान्नुहोस् र पूरा वा आंशिक अवधि तय गर्नुहोस्।",
        action:"Submit Application 🙏" },
      { x:195, y:500, navScreen:null,
        caption:"Done! The center coordinator will review and notify you. Track status in My Service.",
        captionNp:"सम्पन्न! केन्द्र समन्वयकले समीक्षा गरी सूचित गर्नेछन्।",
        action:null },
    ]
  },
  {
    id:"server_arrival", emoji:"🎒", color:"#3D6847",
    name:"Server: Approval & Arrival",
    nameNp:"सेवक: स्वीकृति र आगमन",
    initialScreen:"serverNotifs", initialParam:null,
    steps:[
      { x:195, y:300, navScreen:null,
        caption:"Approval, reminder, and update notifications all arrive here from the centers you applied to.",
        captionNp:"स्वीकृति, स्मरण र अद्यावधिक सूचनाहरू यहाँ आउँछन्।",
        action:"Tap the approval notice →" },
      { x:195, y:500, navScreen:"serverApps", navParam:null,
        caption:"My Service lists every application with its status. Tap a confirmed one to see arrival details.",
        captionNp:"मेरो सेवामा सबै आवेदन र तिनको स्थिति देखिन्छ।",
        action:"Tap a confirmed application →" },
      { x:195, y:600, navScreen:"serverAppDetail", navParam:"first",
        caption:"Confirmed applications show arrival date, coordinator contact, and a What to Bring checklist.",
        captionNp:"पुष्टि भएका आवेदनमा आगमन मिति, समन्वयक सम्पर्क र चेकलिस्ट देखिन्छ।",
        action:"Review checklist 🎒" },
    ]
  },
  {
    id:"admin_server_review", emoji:"📨", color:"#2A5C8A",
    name:"Admin: Review Servers",
    nameNp:"व्यवस्थापक: सेवक समीक्षा",
    initialScreen:"adminServerInbox", initialParam:null,
    steps:[
      { x:195, y:280, navScreen:null,
        caption:"All pending server applications across courses arrive here. Filter by course to focus on one batch.",
        captionNp:"सबै विचाराधीन सेवक आवेदनहरू यहाँ आउँछन्।",
        action:"Try a quick action ↓" },
      { x:330, y:540, navScreen:null,
        caption:"Quick approve or reject right from the card. Or tap View Applicant for the full profile and history.",
        captionNp:"कार्डबाटै छिटो स्वीकृत वा अस्वीकार गर्नुहोस्।",
        action:"Tap ✓ Approve or ✗ Reject" },
      { x:195, y:500, navScreen:null,
        caption:"Approved servers receive an automatic confirmation email with arrival instructions. Sadhu! 🙏",
        captionNp:"स्वीकृत सेवकलाई आगमन निर्देशन सहित स्वत: इमेल जान्छ।",
        action:null },
    ]
  },
  {
    id:"end_to_end", emoji:"🔄", color:"#5C2A8A",
    name:"Full Flow: Apply → Approve",
    nameNp:"पूर्ण प्रवाह: आवेदन → स्वीकृति",
    initialScreen:"home", initialParam:null,
    steps:[
      { x:195, y:490, navScreen:null,
        caption:"[Teacher side] A matched course appears on the home feed — 97% match with Dhamma Shringa.",
        captionNp:"[शिक्षक पक्ष] ९७% मिलान — धम्म श्रृंगको पाठ्यक्रम देखिन्छ।",
        action:"Tap the course card →" },
      { x:195, y:715, navScreen:"courseDetail", navParam:"first",
        caption:"All 5 eligibility criteria pass ✓ — language, location, rest, authorization, availability.",
        captionNp:"सबै ५ योग्यता मानदण्ड पास ✓",
        action:"Tap Apply →" },
      { x:195, y:310, navScreen:"adminInbox",
        caption:"[Admin side] The application arrives immediately in the inbox with 97% match score.",
        captionNp:"[व्यवस्थापक पक्ष] आवेदन ९७% स्कोरका साथ इनबक्समा आयो।",
        action:"Tap to review →" },
      { x:130, y:710, navScreen:"adminReview", navParam:"first",
        caption:"Admin sees full profile, history, and match criteria. One tap to approve.",
        captionNp:"व्यवस्थापकले प्रोफाइल र इतिहास देख्छन्। एक थिचाइमा स्वीकृति।",
        action:"Tap ✓ Approve →" },
      { x:195, y:500, navScreen:null,
        caption:"✅ Complete! Teacher confirmed, email sent, course scheduled. The whole flow in 2 minutes.",
        captionNp:"✅ सम्पन्न! शिक्षक पुष्टि, इमेल पठाइयो, पाठ्यक्रम तालिकाबद्ध भयो।",
        action:null },
    ]
  },
];

/* ── DEMO OVERLAY ── */
function DemoOverlay({flow, stepIdx, onNext, onPrev, onStop, lang="en"}) {
  const step = flow.steps[stepIdx];
  const total = flow.steps.length;
  const isLast = stepIdx >= total - 1;

  return (
    <div style={{position:"absolute",inset:0,zIndex:500,overflow:"hidden",borderRadius:38,pointerEvents:"all"}}>
      {/* Dim layer */}
      <div style={{position:"absolute",inset:0,background:"rgba(0,0,0,0.52)"}}/>
      {/* Outer pulse ring */}
      <div style={{
        position:"absolute",
        left:step.x-36,top:step.y-36,width:72,height:72,
        borderRadius:"50%",border:"2.5px solid rgba(255,255,255,0.9)",
        animation:"demoRingOuter 1.8s ease-out infinite",pointerEvents:"none"
      }}/>
      {/* Inner ring */}
      <div style={{
        position:"absolute",
        left:step.x-20,top:step.y-20,width:40,height:40,
        borderRadius:"50%",border:"2px solid white",
        background:"rgba(255,255,255,0.15)",pointerEvents:"none"
      }}/>
      {/* Dot */}
      <div style={{
        position:"absolute",
        left:step.x-6,top:step.y-6,width:12,height:12,
        borderRadius:"50%",background:"white",pointerEvents:"none"
      }}/>
      {/* Caption panel */}
      <div style={{
        position:"absolute",bottom:0,left:0,right:0,
        background:"rgba(20,13,5,0.97)",
        borderRadius:"20px 20px 38px 38px",
        padding:"16px 18px 28px",
      }}>
        {/* Header */}
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <div style={{width:28,height:28,borderRadius:8,background:flow.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14}}>
              {flow.emoji}
            </div>
            <div>
              <div style={{fontSize:10,fontWeight:700,color:flow.color,textTransform:"uppercase",letterSpacing:".06em"}}>Demo</div>
              <div style={{fontSize:11,color:"rgba(255,255,255,0.65)",marginTop:-1}}>{lang==="np"?flow.nameNp:flow.name}</div>
            </div>
          </div>
          <div onClick={onStop} style={{padding:"5px 12px",borderRadius:20,border:"1px solid rgba(255,255,255,0.15)",color:"rgba(255,255,255,0.6)",fontSize:12,cursor:"pointer"}}>
            ✕ Exit
          </div>
        </div>
        {/* Progress bar */}
        <div style={{display:"flex",gap:4,marginBottom:14}}>
          {flow.steps.map((_,i)=>(
            <div key={i} style={{height:3,flex:1,borderRadius:2,
              background:i<stepIdx?"rgba(255,255,255,0.4)":i===stepIdx?"white":"rgba(255,255,255,0.15)",
              transition:"background 0.3s"}}/>
          ))}
        </div>
        {/* Caption */}
        <div style={{fontSize:14,lineHeight:1.55,color:"rgba(255,255,255,0.92)",marginBottom:step.action?8:12,
          fontFamily:"'Noto Sans Devanagari','Plus Jakarta Sans',sans-serif"}}>
          {lang==="np"?step.captionNp:step.caption}
        </div>
        {step.action && (
          <div style={{fontSize:12,color:"rgba(255,255,255,0.45)",marginBottom:12,display:"flex",alignItems:"center",gap:5}}>
            <span style={{fontSize:14}}>👆</span>{step.action}
          </div>
        )}
        {/* Step count */}
        <div style={{fontSize:10,color:"rgba(255,255,255,0.3)",textAlign:"center",marginBottom:10}}>
          Step {stepIdx+1} of {total}
        </div>
        {/* Buttons */}
        <div style={{display:"flex",gap:8}}>
          {stepIdx>0 && (
            <button onClick={onPrev} style={{
              flex:1,padding:"11px 0",borderRadius:12,cursor:"pointer",
              background:"rgba(255,255,255,0.1)",border:"1px solid rgba(255,255,255,0.18)",
              color:"white",fontSize:13,fontWeight:600,fontFamily:"'Plus Jakarta Sans',sans-serif"
            }}>← Back</button>
          )}
          <button onClick={onNext} style={{
            flex:2,padding:"11px 0",borderRadius:12,cursor:"pointer",border:"none",
            background:isLast?"#3D6847":flow.color,
            color:"white",fontSize:13,fontWeight:700,fontFamily:"'Plus Jakarta Sans',sans-serif",
            boxShadow:`0 4px 14px ${isLast?"rgba(61,104,71,0.5)":`${flow.color}55`}`
          }}>
            {isLast?"✓ Done":"Next →"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── DEMO LAUNCHER ── */
function DemoLauncher({onStart, lang="en"}) {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <button onClick={()=>setOpen(o=>!o)} style={{
        position:"absolute",top:58,right:14,zIndex:200,
        background:"rgba(20,13,5,0.82)",color:"rgba(255,255,255,0.9)",border:"none",
        borderRadius:20,padding:"6px 13px",fontSize:11,fontWeight:700,cursor:"pointer",
        backdropFilter:"blur(12px)",fontFamily:"'Plus Jakarta Sans',sans-serif",
        display:"flex",alignItems:"center",gap:5,
        boxShadow:"0 2px 12px rgba(0,0,0,0.25)"
      }}>
        <span style={{fontSize:12}}>▶</span> Demo
      </button>
      {open && (
        <div style={{position:"absolute",inset:0,zIndex:450,borderRadius:38,display:"flex",flexDirection:"column",justifyContent:"flex-end"}}>
          <div style={{position:"absolute",inset:0,background:"rgba(0,0,0,0.6)"}} onClick={()=>setOpen(false)}/>
          <div style={{
            position:"relative",background:"#1C1410",
            borderRadius:"24px 24px 38px 38px",padding:"20px 18px 30px",
            boxShadow:"0 -8px 40px rgba(0,0,0,0.5)"
          }}>
            <div style={{fontSize:17,fontWeight:800,color:"white",marginBottom:3}}>▶ Demo Flows</div>
            <div style={{fontSize:12,color:"rgba(255,255,255,0.5)",marginBottom:16}}>
              {lang==="np"?"एउटा निर्देशित प्रदर्शनी छान्नुहोस्":"Choose a guided walkthrough"}
            </div>
            {DEMO_FLOWS.map(f=>(
              <div key={f.id} onClick={()=>{setOpen(false);onStart(f);}}
                style={{display:"flex",alignItems:"center",gap:12,padding:"11px 13px",
                  borderRadius:14,marginBottom:7,cursor:"pointer",
                  background:"rgba(255,255,255,0.05)",
                  border:`1.5px solid ${f.color}33`,
                  transition:"background 0.15s"}}>
                <div style={{width:36,height:36,borderRadius:10,background:f.color+"22",border:`1.5px solid ${f.color}55`,
                  display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>
                  {f.emoji}
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:13,fontWeight:700,color:"rgba(255,255,255,0.92)"}}>{lang==="np"?f.nameNp:f.name}</div>
                  <div style={{fontSize:11,color:"rgba(255,255,255,0.4)",marginTop:1}}>{f.steps.length} steps</div>
                </div>
                <span style={{color:f.color,fontSize:18,opacity:0.8}}>›</span>
              </div>
            ))}
            <button onClick={()=>setOpen(false)} style={{
              width:"100%",padding:"12px",borderRadius:14,marginTop:4,
              background:"rgba(255,255,255,0.07)",border:"1px solid rgba(255,255,255,0.1)",
              color:"rgba(255,255,255,0.6)",fontSize:13,fontWeight:600,cursor:"pointer",
              fontFamily:"'Plus Jakarta Sans',sans-serif"
            }}>
              {lang==="np"?"रद्द गर्नुहोस्":"Cancel"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

// Export everything to window
Object.assign(window, {
  Icons, LotusHero, MountainSilhouette, MeditationFigure,
  DEMO_FLOWS, DemoOverlay, DemoLauncher
});
