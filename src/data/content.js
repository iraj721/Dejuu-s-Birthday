// ============================================================================
// KHADEEJA (DEJUU)'S LITTLE UNIVERSE — CENTRAL EDITABLE CONTENT CONFIGURATION
// ============================================================================
// Edit any text, dates, photos, letter paragraphs, wishes, or reasons here.
// To replace or add photos, place them inside `public/images/` and update
// the paths below.
// ============================================================================

import { image } from "framer-motion/client";

export const SITE_CONFIG = {
  recipientName: 'Khadeeja',
  nicknames: [
    'Dejuu',
    'Khadeeja',
    'Meri Jaan',
    'My Favourite Human',
    'My Partner in Crime',
    'My Forever Best Friend',
  ],
  creatorName: 'Iraj',
  dateOfBirth: '8 December 2004',
  celebrationDate: '8 December 2026',
  turningAge: 22,
  firstMetDate: '8 October 2024',
  firstMetISO: '2024-10-08T09:00:00+05:00',
  firstMetPlace: 'University Orientation (LGU)',
  centralMessage:
    'Out of all the random things that happened in my life, meeting you was one of the most beautiful.',
  heroPhoto: '/images/photo-05.jpg',
  heroPhotoAlt: 'Khadeeja smiling while holding a bouquet of red roses and white lilies',
  secondaryHeroPhoto: '/images/photo-10.jpg',
  finalePhoto: '/images/photo-20.jpg',
  optionalAudioPath: '/audio/birthday-melody.mp3',
};

export const UNIVERSE_DESTINATIONS = [
  { id: 'beginning', number: '01', title: 'Our Beginning', subtitle: '8 October 2024 — Where fate got clever' },
  { id: 'memories', number: '02', title: 'Our Memories', subtitle: '7 chapters & 22 moments for 22 years' },
  { id: 'museum', number: '03', title: 'The Khadeeja Museum', subtitle: 'Seven exhibits of who you are' },
  { id: 'inside-jokes', number: '04', title: 'Things Only We Understand', subtitle: 'Classified case files & chaos' },
  { id: 'future', number: '05', title: 'Our Future', subtitle: 'The dream house & the life ahead' },
  { id: 'letter', number: '06', title: 'A Letter For You', subtitle: 'From Iraj’s heart, unfiltered' },
  { id: 'wishes-surprises', number: '07', title: 'Wishes & Little Surprises', subtitle: 'Open-when notes, 100 reasons & wish jar' },
  { id: 'certificate', number: '08', title: 'Your Birthday Certificate', subtitle: 'Officially irreplaceable' },
  { id: 'one-last-thing', number: '09', title: 'One Last Thing', subtitle: 'Promises, gift box & midnight sky' },
];

export const TIMELINE_EVENTS = [
  {
    id: 'oct-2024',
    eraLabel: 'CHAPTER I',
    dateLabel: 'OCTOBER 2024',
    title: 'THE FIRST MEETING',
    quote:
      'Who knew that one orientation day would introduce me to someone who would eventually become one of the most important people in my life?',
    expandedNote:
      '8 October 2024 felt like an ordinary university orientation morning. I had no plans of getting attached to anyone, and I definitely didn’t know I was sitting next to my future comfort person, reality checker, and forever best friend.',
    photo: '/images/photo-17.jpg',
    objectPosition: 'center 25%',
    tag: '8 October 2024 • Orientation',
  },
  {
    id: 'friendship-era',
    eraLabel: 'CHAPTER II',
    dateLabel: 'THE FRIENDSHIP ERA',
    title: 'FROM STRANGERS TO SAFE PLACE',
    quote:
      'Somewhere between random conversations, university days and countless laughs, you became my favourite person.',
    expandedNote:
      'It didn’t happen with one dramatic moment — it happened in corridor mirror selfies, shared looks during boring lectures, sitting on campus steps, and realizing I waited for you to arrive before my day even started.',
    photo: '/images/photo-03.jpg',
    objectPosition: 'center 22%',
    tag: 'University Days',
  },
  {
    id: 'partner-in-crime',
    eraLabel: 'CHAPTER III',
    dateLabel: 'THE PARTNER-IN-CRIME ERA',
    title: 'ZERO CHILL, 100% LOYALTY',
    quote:
      'Our stalking sessions, our random plans, our gym adventures and all the nonsense that only we understand.',
    expandedNote:
      'Twinning outfits without even trying, turning campus breaks into full detective briefings, the Cockroach & Khurram archives, and communicating entire paragraphs with a single look.',
    photo: '/images/photo-07.jpg',
    objectPosition: 'center 20%',
    tag: 'Partner in Crime',
  },
  {
    id: 'dreaming-future',
    eraLabel: 'CHAPTER IV',
    dateLabel: 'THE DREAMING-ABOUT-OUR-FUTURE ERA',
    title: 'BUILDING A WORLD IN OUR HEADS',
    quote:
      'Somewhere along the way, our conversations stopped being only about today. We started imagining an entire future together.',
    expandedNote:
      'From our university break trip to Systems Software House to planning foreign higher studies, careers, businesses, and our own future home — you became the person I picture in every version of tomorrow.',
    photo: '/images/photo-08.jpg',
    objectPosition: 'center 20%',
    tag: 'Future Dreamers',
  },
  {
    id: 'dec-2026',
    eraLabel: 'CHAPTER V',
    dateLabel: 'DECEMBER 2026',
    title: 'STILL MY FAVOURITE PERSON',
    quote:
      'More than two years later, I still wouldn’t change a single thing about meeting you.',
    expandedNote:
      'Two+ years of secrets kept, delusions shattered with love, wrong turns prevented, and endless memories made. Happy 22nd birthday, Khadeeja. Thank you for existing.',
    photo: '/images/photo-06.jpg',
    objectPosition: 'center 22%',
    tag: '8 December 2026 • 22 Years of Dejuu',
  },
];

// 7 Personal Memories for the Scrapbook Museum
export const MEMORIES = [
  {
    id: 'mem-01',
    number: 'MEMORY 01',
    title: 'SCOOTY RIDES',
    caption:
      'We didn’t need a special destination. Sometimes the journey itself was the best part because I had you with me.',
    tag: 'Wind & Laughter',
    rotation: '-1.8deg',
    tapeColor: 'gold',
    photo: '/images/photo-27.jpeg',
    illustrationType: 'scooty',
    slotLabel: 'Scooty Ride Snapshot Slot (Upload or add in /public/images/)',
  },
  {
    id: 'mem-02',
    number: 'MEMORY 02',
    title: 'SYSTEMS SOFTWARE HOUSE',
    caption:
      'That university break when we went to Systems Software House and spent so much time daydreaming about our future. We really have a whole universe inside our heads.',
    tag: 'Future Headquarters',
    rotation: '1.6deg',
    tapeColor: 'rose',
    photo: '/images/photo-23.jpeg',
    illustrationType: 'software-house',
    slotLabel: 'Systems Software House Break Slot',
  },
  {
    id: 'mem-03',
    number: 'MEMORY 03',
    title: 'UNIVERSITY GYM DAYS',
    caption:
      'Working out, noticing people, sharing observations and finding a hundred other reasons to get distracted.',
    tag: 'Cardio & Commentary',
    rotation: '-1.4deg',
    tapeColor: 'lavender',
    photo: '/images/photo-25.jpeg',
    illustrationType: 'gym',
    slotLabel: 'University Gym Selfie Slot',
  },
  {
    id: 'mem-04',
    number: 'MEMORY 04',
    title: 'OUR STALKING SESSIONS',
    caption: 'Two detectives. Zero official training. Unlimited curiosity.',
    tag: 'Undercover Besties',
    rotation: '1.8deg',
    tapeColor: 'gold',
    photo: '/images/photo-14.jpg',
    objectPosition: 'center 25%',
  },
  {
    id: 'mem-05',
    number: 'MEMORY 05',
    title: 'THE COCKROACH AND COCKROACHNI CHAPTER',
    caption:
      'Some people had absolutely no idea they had become characters in our investigations.',
    tag: 'Top Secret Lore',
    rotation: '-1.6deg',
    tapeColor: 'rose',
    photo: '/images/photo-26.jpeg',
    illustrationType: 'cockroach',
    slotLabel: 'Evidence Folder • Strictly Confidential',
  },
  {
    id: 'mem-06',
    number: 'MEMORY 06',
    title: 'THE KHURRAM CHAPTER',
    caption:
      'Khurram deserves a separate chapter in our university history. We hope you’re doing well wherever you are!',
    tag: 'University History',
    rotation: '1.3deg',
    tapeColor: 'lavender',
    photo: '/images/photo-24.jpeg',
    illustrationType: 'khurram',
    slotLabel: 'Archive Case #KH-01',
  },
  {
    id: 'mem-07',
    number: 'MEMORY 07',
    title: 'OUR UNIVERSITY LIFE',
    caption:
      'Classes, breaks, people, gossip, memories and a friendship I never want to forget.',
    tag: 'LGU Core Memories',
    rotation: '-1.2deg',
    tapeColor: 'gold',
    photo: '/images/photo-09.jpg',
    objectPosition: 'center 20%',
  },
];

// All 22 real photographs showcased in the "22 Moments for 22 Years" gallery
export const GALLERY_PHOTOS = [
  { src: '/images/photo-05.jpg', caption: 'Flowers for someone who deserves every single rose', pos: 'center 18%' },
  { src: '/images/photo-10.jpg', caption: 'Ivory & gold twinning — straight out of a dream', pos: 'center 18%' },
  { src: '/images/photo-20.jpg', caption: 'Making a heart in front of LGU where it all began', pos: 'center 35%' },
  { src: '/images/photo-06.jpg', caption: 'My favourite comfort hug in the mirror', pos: 'center 20%' },
  { src: '/images/photo-18.jpg', caption: 'The exact look that says everything without a word', pos: 'center 22%' },
  { src: '/images/photo-02.jpg', caption: 'Crimson matching energy', pos: 'center 20%' },
  { src: '/images/photo-09.jpg', caption: 'Winter campus days & warm jackets', pos: 'center 18%' },
  { src: '/images/photo-11.jpg', caption: 'Main character energy, effortlessly', pos: 'center 18%' },
  { src: '/images/photo-07.jpg', caption: 'Back-to-back partners in crime', pos: 'center 20%' },
  { src: '/images/photo-08.jpg', caption: 'Royal blue & boutique daydreaming', pos: 'center 20%' },
  { src: '/images/photo-15.jpg', caption: 'Just talking by the Gate 6 tree like time stopped', pos: 'center 28%' },
  { src: '/images/photo-17.jpg', caption: 'Steps of LGU Book Club — our usual spot', pos: 'center 22%' },
  { src: '/images/photo-03.jpg', caption: 'Corridor mirror check before classes', pos: 'center 22%' },
  { src: '/images/photo-13.jpg', caption: 'Golden hour sunlight on campus', pos: 'center 20%' },
  { src: '/images/photo-19.jpg', caption: 'Elegance by the brick arches', pos: 'center 20%' },
  { src: '/images/photo-22.jpg', caption: 'Marigolds & quiet grace', pos: 'center 25%' },
  { src: '/images/photo-16.jpg', caption: 'Floral gajras & festive campus memories', pos: 'center 28%' },
  { src: '/images/photo-14.jpg', caption: 'Mid-break debriefing session', pos: 'center 20%' },
  { src: '/images/photo-01.jpg', caption: 'Smiling between random lectures', pos: 'center 20%' },
  { src: '/images/photo-12.jpg', caption: 'Saturday 1:19 PM mirror memories', pos: 'center 18%' },
  { src: '/images/photo-04.jpg', caption: 'Even giant teddy bears are small next to your aura', pos: 'center 30%' },
  { src: '/images/photo-21.jpg', caption: 'Sitting on the university lawn with nowhere to rush', pos: 'center 25%' },
];

export const MUSEUM_EXHIBITS = [
  {
    code: 'EXHIBIT A',
    title: 'THE BEAUTY',
    curatorNote: 'Gallery Wing I • Radiant Presence',
    description:
      'Honestly, sometimes I just want to keep looking at you. I don’t know why, but to me, you’re genuinely one of the most beautiful girls in the world.',
    photo: '/images/photo-05.jpg',
    objectPosition: 'center 18%',
    accent: '#F3D8E3',
  },
  {
    code: 'EXHIBIT B',
    title: 'THE BRAIN',
    curatorNote: 'Gallery Wing II • Sharp Mind',
    description:
      'Your intelligence, your observations, your sharp mind and the way you understand things. Sometimes I wonder how one person can be this smart.',
    photo: '/images/photo-19.jpg',
    objectPosition: 'center 20%',
    accent: '#D9C8EF',
  },
  {
    code: 'EXHIBIT C',
    title: 'THE INDEPENDENT WOMAN',
    curatorNote: 'Gallery Wing III • Unshakable Aura',
    description:
      'That don’t-care mindset. That move-with-the-flow attitude. The girl who wants to build her own life and never depend on someone else for her identity.',
    photo: '/images/photo-11.jpg',
    objectPosition: 'center 18%',
    accent: '#D8B77A',
  },
  {
    code: 'EXHIBIT D',
    title: 'THE REALITY CHECKER',
    curatorNote: 'Gallery Wing IV • Honest Love',
    description:
      'You never let me live in delusions. You tell me the truth even when I don’t want to hear it.',
    photo: '/images/photo-22.jpg',
    objectPosition: 'center 25%',
    accent: '#C77F9B',
  },
  {
    code: 'EXHIBIT E',
    title: 'THE SECRET KEEPER',
    curatorNote: 'Gallery Wing V • Sacred Trust',
    description:
      'I have shared parts of myself with you that I don’t share with everyone. You have always protected my trust.',
    photo: '/images/photo-06.jpg',
    objectPosition: 'center 20%',
    accent: '#F3D8E3',
  },
  {
    code: 'EXHIBIT F',
    title: 'THE UNDERSTANDING SOUL',
    curatorNote: 'Gallery Wing VI • Silent Connection',
    description:
      'Sometimes you understand what I am trying to say before I even finish explaining.',
    photo: '/images/photo-13.jpg',
    objectPosition: 'center 22%',
    accent: '#D9C8EF',
  },
  {
    code: 'EXHIBIT G',
    title: 'THE FUTURE DREAMER',
    curatorNote: 'Gallery Wing VII • Horizon & Beyond',
    description:
      'The person with whom I have imagined an entire future, from foreign universities to our dream home.',
    photo: '/images/photo-04.jpg',
    objectPosition: 'center 30%',
    accent: '#D8B77A',
  },
];

export const INVESTIGATION_FILES = [
  {
    id: 'case-01',
    caseNumber: 'FILE #01-CC',
    department: 'The Cockroach Investigation Department',
    stamp: 'TOP SECRET',
    stampColor: '#C77F9B',
    summary:
      'Dedicated to tracking every specimen of the Cockroach & Cockroachni species without them ever realizing they are under 24/7 academic surveillance.',
    evidence:
      'Yaar, becharon ko aaj tak nahi pata ke humne unki poori biography aur character arc likh rakha hai. Zero official authority, 100% investigation accuracy.',
    verdict: 'Status: Active. Subjects still clueless.',
  },
  {
    id: 'case-02',
    caseNumber: 'FILE #02-KH',
    department: 'The Khurram Case Files',
    stamp: 'ARCHIVED LORE',
    stampColor: '#D8B77A',
    summary:
      'A standalone chapter in LGU history. Whenever the plot needed chaos or comic relief, somehow Khurram entered the storyline.',
    evidence:
      'Honestly, university history incomplete hoti agar yeh chapter na hota. Wherever you are, Khurram, may you stay blessed — and thank you for the content.',
    verdict: 'Status: Legendary Campus Lore.',
  },
  {
    id: 'case-03',
    caseNumber: 'FILE #03-HB',
    department: 'The Handsome Boys Research Institute',
    stamp: 'PEER REVIEWED',
    stampColor: '#D9C8EF',
    summary:
      'Joint research facility proving that two best friends can share literally the exact same braincell and aesthetic standards.',
    evidence:
      'Pata hai kya ajeeb baat hai? Humein hamesha same log pasand aate hain. Ek hi second mein eye contact hota hai aur dono ko pata hota hai kya conclusion hai.',
    verdict: 'Status: 99.8% Taste Synchronization.',
  },
  {
    id: 'case-04',
    caseNumber: 'FILE #04-JD',
    department: 'The University Judging Committee',
    stamp: 'SILENT MODE',
    stampColor: '#F3D8E3',
    summary:
      'Operating purely through telepathic glances, micro-expressions, and zero spoken words across crowded corridors.',
    evidence:
      'Ek side-eye. Ek micro-smile. Aur poora 20-minute ka review bina ek lafz bole complete. Normal logon ko lagta hai hum chup baithi hain, jabke full conference chal rahi hoti hai.',
    verdict: 'Status: Telepathy Confirmed.',
  },
  {
    id: 'case-05',
    caseNumber: 'FILE #05-GYM',
    department: 'The Gym Observation Department',
    stamp: 'CARDIO + TEA',
    stampColor: '#D8B77A',
    summary:
      'Officially registered for fitness; unofficially running live commentary, people-watching, and getting distracted every 4 minutes.',
    evidence:
      'Workout kam, observations zyada. Treadmill pe chalte chalte poori duniya ka analysis ho jata tha — aur phir hum kehti thin "aaj bohot mehnat ho gayi".',
    verdict: 'Status: Calories Burned Laughing.',
  },
  {
    id: 'case-06',
    caseNumber: 'FILE #06-FP',
    department: 'The Future Planning Corporation',
    stamp: 'HIGH PRIORITY',
    stampColor: '#D9C8EF',
    summary:
      'Incorporated during a university break at Systems Software House. Quarterly goals include visas, degrees, businesses, and interior decor.',
    evidence:
      'Foreign scholarships se le kar humare apne ghar ke sofa colors tak sab discuss ho chuka hai. Bas ab real life mein execute karna baqi hai.',
    verdict: 'Status: In Progress (2026–Forever).',
  },
];

export const FUTURE_DREAMS = [
  {
    id: 'dream-01',
    number: 'DREAM 01',
    title: 'FOREIGN HIGHER STUDIES',
    description:
      'We want to leave together, pursue higher education, explore a new country and build a better future.',
  },
  {
    id: 'dream-02',
    number: 'DREAM 02',
    title: 'TWO INDEPENDENT WOMEN',
    description:
      'We want to become financially independent, confident, successful women who build their own identities.',
  },
  {
    id: 'dream-03',
    number: 'DREAM 03',
    title: 'OUR DREAM HOUSE',
    description:
      'Imagine us finally having our own house. Our own little world. Our own rules. Our routines, late-night conversations, random arguments, endless laughter and all the ordinary moments.',
  },
  {
    id: 'dream-04',
    number: 'DREAM 04',
    title: 'OUR BUSINESSES',
    description:
      'All those crazy business ideas we keep discussing. One day, I hope we actually turn them into something real.',
  },
  {
    id: 'dream-05',
    number: 'DREAM 05',
    title: 'OUR TRAVELS',
    description:
      'New countries, new experiences, beautiful places and memories that we will talk about for years.',
  },
  {
    id: 'dream-06',
    number: 'DREAM 06',
    title: 'OUR SUCCESS',
    description:
      'I want to see you winning. I want to see us winning. I want to celebrate all the dreams we once thought were far away.',
  },
];

export const DREAM_HOUSE_ROOMS = [
  {
    id: 'living-room',
    name: 'Our Living Room',
    subtitle: '2:00 AM Chaotic Debriefs & Warm Lamps',
    message:
      'Soft throws, warm golden lamps, and the two of us curled up on the couch dissecting everything that happened that week — laughing until our stomachs hurt over things nobody else on earth would understand.',
  },
  {
    id: 'workspace',
    name: 'Our Dream Workspace',
    subtitle: 'Two Laptops, Big Goals, Zero Limits',
    message:
      'Late nights with iced coffee, scholarship applications, degree thesis edits, and quiet focus — looking across the desk and knowing my best friend is building her empire right beside me.',
  },
  {
    id: 'kitchen',
    name: 'Our Kitchen',
    subtitle: 'Midnight Chai & Questionable Recipes',
    message:
      'Making midnight chai after long workdays, arguing playfully over whose turn it is to wash the cups, and celebrating tiny ordinary wins with our favourite comfort food.',
  },
  {
    id: 'balcony',
    name: 'Our Balcony',
    subtitle: 'City Lights in a New Country',
    message:
      'Standing outside in cool evening air somewhere abroad, looking out at city lights, remembering that break at Systems Software House when all of this was just two girls daydreaming out loud.',
  },
  {
    id: 'office',
    name: 'Our Future Office',
    subtitle: 'Where Those Crazy Business Ideas Turn Real',
    message:
      'Whiteboards full of plans, prototypes, meetings, and the proud moment we look at something we built ourselves with zero dependence on anyone — just our brains, grit, and Allah’s barakah.',
  },
];

export const HEART_LETTER = {
  greeting: 'Meri pyaari Khadeeja — Meri Dejuu,',
  dateStamp: '8 December 2026',
  paragraphs: [
    'Pata hai, jab maine yeh sab likhna shuru kiya na, mujhe samajh nahi aa raha tha kahan se start karun. Because how do you fit more than two years of a friendship like ours into one page? Tum mere liye sirf ek birthday wish wali friend nahi ho, yaar. You are genuinely one of the biggest blessings of my entire life.',
    '8 October 2024 ko jab university orientation thi, mujhe bilkul idea nahi tha ke us din Allah mujhe meri life ki sabse important insaan se milwane wala hai. Honestly, main kabhi plan kar ke nahi aayi thi ke kisi se itna attach ho jaungi. Main hamesha thoda distance rakhti thi, apni hi duniya mein rehti thi. Lekin Khadeeja, tum pata nahi kaise bina kisi koshish ke meri exception ban gayi.',
    'Aahista aahista tum sirf meri university friend nahi rahi — tum meri favourite person ban gayi, meri comfort ban gayi, mera safe space ban gayi, aur meri har stupid aur serious baat ki partner in crime ban gayi. University ke woh din, woh corridor ke mirror selfies, woh steps pe baith ke be-matlab ki baatein karna... tumhare bina meri university life ki koi story complete hi nahi hoti.',
    'Aur pata hai sabse zyada mujhe tumhari kya baat pasand hai? Jo har kisi mein nahi hoti. Tumne kabhi mujhe jhooti tasalliyan nahi din. Jab main galat ja rahi hoti thi, jab main kisi delusion mein phansne lagti thi, tumne hamesha mera haath pakad ke mujhe sach dikhaya — chahe woh sach sunna mere liye us waqt mushkil hi kyun na ho. You never chose to protect my delusions. You chose to protect ME.',
    'Mujhe nahi pata maine aisa kya acha kiya tha ke mujhe tum jaisi dost mili. Kabhi kabhi sach mein lagta hai ke shayad main itni achi aur loyal dosti deserve bhi nahi karti thi, lekin phir dil se shukar nikalta hai ke Allah ne mujhe tum diya. Maine apni life ke woh hissay tumhare saath share kiye hain jo main kisi ke saamne nahi rakhti. Aur tumne hamesha mere secrets ko, meri vulnerabilities ko, mere trust ko is tarah sambhal ke rakha ke mujhe kabhi ek second bhi darr nahi laga.',
    'YARRRR, aur tum khud bhi toh dekho na tum kya ho! Tumhari intelligence, tumhari sharp observations, har cheez ko itni jaldi samajh lena — kabhi kabhi main sach mein sochti hoon ke ek hi insaan itna smart aur itna khubsurat kaise ho sakta hai? I swear, mujhe tumhari yeh independent personality, woh move-with-the-flow aur unbothered attitude itna pasand hai. You want to build your own name, your own life, apni pehchan khud banana chahti ho — aur mujhe poora yaqeen hai tum woh sab achieve karogi jo tumne socha hai.',
    'Aur jab main humari pagalpan wali yaadein sochti hoon na — woh scooty rides jahan destination ki parwah hi nahi hoti thi bas safar mazedar hota tha, university gym mein workout se zyada logon ko observe karna, humari undercover stalking sessions, Cockroach aur Cockroachni wala poora chapter, aur Khurram... Khurram bhai toh hamari university history ka ek alag hi episode hain! Phir woh ek nazar jismein bina ek lafz bole poori baat samajh aa jati hai — yaar, kaun milta hai aisa duniya mein jiske saath dimaag ke saare settings match kar jayein?',
    'Mujhe woh Systems Software House wala break bhi bilkul yaad hai, jab hum baith ke apne future ke baare mein itne khwab dekh rahi thin. Woh saari baatein — bahar higher studies ke liye jana, independent banna, apne businesses start karna, duniya ghoomna, aur phir ek din apna khud ka ghar hona jahan hamari apni marzi chale, apni routines hon, late-night baatein aur be-wajah ki hasi ho. Dejuu, I don’t just want to make memories with you in university. I want to make memories with you in every version of our future.',
    'University khatam ho jaye, shehar badal jayein, waqt badal jayaye — I never want us to become "used to be close". Main chahti hoon hum har phase mein ek dusre ke saath rahein — khushiyon mein sabse pehle chillane ke liye bhi, aur mushkil waqt mein bina bole saath khade hone ke liye bhi. Chahe life jitni bhi busy ho jaye, tumhara ek message aur mera hona hamesha pakka rahega, InshaAllah.',
    'Meri jaan, aaj tumhare 22nd birthday pe meri dil se bas yahi dua hai ke Allah tumhe woh saari khushiyan, sukoon, izzat, kamyabi, aur genuine mohabbat de jo tum deserve karti ho. Tumhari har mehnat rang laye, har galat insaan tumhari zindagi se door rahe, aur tumhara har khwab haqeeqat ban jaye.',
    'If I could go back to 8 October 2024, knowing everything I know today, I would still choose to meet you. Every single time, without a second thought. Happy 22nd birthday, meri Dejuu. I love you so, so much.',
  ],
  closingLine:
    'From 8 October 2024 to all the years still waiting for us, I’m so glad it’s you.',
  signOff: 'Always yours, in every universe,',
  signature: 'Iraj',
};

// Deeply emotional "Open When..." Pocket Notes for mobile comfort moments
export const OPEN_WHEN_NOTES = [
  {
    id: 'ow-1',
    label: 'Open when life or studies feel heavy',
    title: 'Saans Lo, Meri Jaan',
    note: 'Yaar, you do not have to figure out the next five years tonight. You are one of the smartest, strongest girls I know — aur agar kabhi thak bhi jao, toh akeli bilkul nahi ho. Text me "I’m tired" and I am right there.',
  },
  {
    id: 'ow-2',
    label: 'Open when you doubt yourself',
    title: 'Remember Who You Are',
    note: 'Khadeeja, kabhi khud pe shak mat karna. Jo confidence, jo dignity, aur jo dimaag Allah ne tumhe diya hai na, woh bohot rare hai. Main tumhe apni aankhon se har roz shine karte dekhti hoon — believe in yourself half as much as I believe in you.',
  },
  {
    id: 'ow-3',
    label: 'Open when we are busy and miss each other',
    title: 'Zero Distance Between Us',
    note: 'Chahe poora din classes, kaam ya routine mein guzar jaye aur baat na ho sake — hamari friendship kabhi daily attendance ki mohtaj nahi rahi. Jab bhi wapis aao gi, main wahin milungi, bilkul waise hi.',
  },
  {
    id: 'ow-4',
    label: 'Open when you just need a midnight hug',
    title: 'You Are So Deeply Loved',
    note: 'Dejuu, agar aaj ka din acha nahi gaya ya dil ajeeb sa udaas hai, toh bas yeh yaad rakhna: is poori duniya mein ek insaan aisi hai jo Allah se roz tumhari khushi aur sukoon ki dua maangti hai. That is always me.',
  },
];

// Sacred Friendship Promises before the Gift Reveal
export const SACRED_PROMISES = [
  'I promise to always tell you the honest truth, even when a lie would be easier.',
  'I promise to guard your secrets, your heart, and your dignity in every room you are not in.',
  'I promise to clap the loudest for every degree, business, flight, and dream you win.',
  'I promise to never let post-university life turn us into strangers who just watch each other’s stories.',
  'I promise that no matter how old we get, I will always stay your Iraj — one call away.',
];

// 100 Personalized Reasons Why Khadeeja (Dejuu) Is Special
const CORE_REASONS = [
  { text: 'Because you never let me live in delusions.', cat: 'Reality Checks & Trust' },
  { text: 'Because you tell me the truth even when it hurts.', cat: 'Reality Checks & Trust' },
  { text: 'Because you protect my secrets like they are your own.', cat: 'Reality Checks & Trust' },
  { text: 'Because you understand my unfinished sentences before I even find the words.', cat: 'Who You Are' },
  { text: 'Because our thoughts match in the weirdest, most chaotic ways.', cat: 'Our Chaotic Moments' },
  { text: 'Because you are my favourite person to daydream with.', cat: 'Our Future' },
  { text: 'Because you are the strongest reality checker I know.', cat: 'Reality Checks & Trust' },
  { text: 'Because you make ordinary university days feel unforgettable.', cat: 'Our Chaotic Moments' },
  { text: 'Because you dream about the future with me like it is already ours.', cat: 'Our Future' },
  { text: 'Because you are my Khadeeja — my forever Dejuu.', cat: 'Who You Are' },
  { text: 'Because you never let me walk too far in the wrong direction.', cat: 'Reality Checks & Trust' },
  { text: 'Because I can trust you with my completely unfiltered self.', cat: 'Reality Checks & Trust' },
  { text: 'Because one look between us replaces an entire 30-minute conversation.', cat: 'Our Chaotic Moments' },
  { text: 'Because our sense of humour and instincts somehow have synced factory settings.', cat: 'Our Chaotic Moments' },
  { text: 'Because you turned 8 October 2024 orientation into my luckiest day.', cat: 'Who You Are' },
  { text: 'Because you never used my vulnerabilities against me, not even once.', cat: 'Reality Checks & Trust' },
  { text: 'Because you want to build your own independent identity and never settle for less.', cat: 'Who You Are' },
  { text: 'Because you turned our Systems Software House break into a full future blueprint.', cat: 'Our Future' },
  { text: 'Because scooty rides with you needed zero destination to be the best part of the week.', cat: 'Our Chaotic Moments' },
  { text: 'Because gym days with you were 20% workout and 80% elite observation.', cat: 'Our Chaotic Moments' },
  { text: 'Because you are my co-director in the Cockroach & Cockroachni archives.', cat: 'Our Chaotic Moments' },
  { text: 'Because you make me laugh even on days I swore I was in a bad mood.', cat: 'Who You Are' },
  { text: 'Because you are effortlessly, breathtakingly beautiful inside and out.', cat: 'Who You Are' },
  { text: 'Because your intelligence leaves me genuinely amazed every single week.', cat: 'Who You Are' },
  { text: 'Because you never blindly agree with me just to keep the peace.', cat: 'Reality Checks & Trust' },
  { text: 'Because you chose to protect ME instead of protecting my illusions.', cat: 'Reality Checks & Trust' },
  { text: 'Because sitting on the LGU Book Club steps with you feels like home.', cat: 'Our Chaotic Moments' },
  { text: 'Because we can switch from deep life philosophy to complete nonsense in 2 seconds.', cat: 'Our Chaotic Moments' },
  { text: 'Because your unbothered, move-with-the-flow energy teaches me how to stay calm.', cat: 'Who You Are' },
  { text: 'Because you genuinely want to see me win, with zero jealousy in your heart.', cat: 'Reality Checks & Trust' },
  { text: 'Because you remember tiny details about things I said weeks ago.', cat: 'Who You Are' },
  { text: 'Because you are my favourite mirror-selfie partner.', cat: 'Our Chaotic Moments' },
  { text: 'Because we accidentally twin outfits and somehow always slay.', cat: 'Our Chaotic Moments' },
  { text: 'Because our Khurram lore belongs in a university museum.', cat: 'Our Chaotic Moments' },
  { text: 'Because I never have to pretend to be stronger or happier around you.', cat: 'Reality Checks & Trust' },
  { text: 'Because you call me out with love whenever I start overthinking.', cat: 'Reality Checks & Trust' },
  { text: 'Because you are ambitious without losing your softness.', cat: 'Who You Are' },
  { text: 'Because your loyalty is quiet, consistent, and never performative.', cat: 'Reality Checks & Trust' },
  { text: 'Because I can sit in complete silence next to you and still feel understood.', cat: 'Who You Are' },
  { text: 'Because you take our crazy business ideas seriously enough to brainstorm them at 1 AM.', cat: 'Our Future' },
  { text: 'Because I picture you beside me on flights to foreign universities.', cat: 'Our Future' },
  { text: 'Because our future dream house already has designated rooms for our chaos.', cat: 'Our Future' },
  { text: 'Because you make me feel grateful to Allah for putting you in my life.', cat: 'Who You Are' },
  { text: 'Because your smile in real life is prettier than any filter.', cat: 'Who You Are' },
  { text: 'Because you turn the dullest afternoons on campus into comedy shows.', cat: 'Our Chaotic Moments' },
  { text: 'Because you never let anyone disrespect me when I am not around.', cat: 'Reality Checks & Trust' },
  { text: 'Because you always remind me of my worth when I forget it.', cat: 'Reality Checks & Trust' },
  { text: 'Because your intuition about people is scarily accurate almost every time.', cat: 'Who You Are' },
  { text: 'Because every campus photo with you holds a story nobody else knows.', cat: 'Our Chaotic Moments' },
  { text: 'Because you are proof that sisterhood doesn’t require sharing the same last name.', cat: 'Who You Are' },
  { text: 'Because you make growing up in your twenties feel less scary.', cat: 'Our Future' },
  { text: 'Because we don’t need fancy restaurants — steps, chai, and talks are enough.', cat: 'Our Chaotic Moments' },
  { text: 'Because you bring calm energy into every messy situation.', cat: 'Who You Are' },
  { text: 'Because you never hold grudges over silly misunderstandings.', cat: 'Reality Checks & Trust' },
  { text: 'Because your advice sounds harsh for five seconds and then proves 100% right.', cat: 'Reality Checks & Trust' },
  { text: 'Because you celebrate my small achievements like they are world records.', cat: 'Reality Checks & Trust' },
  { text: 'Because we have an entire secret language built out of facial expressions.', cat: 'Our Chaotic Moments' },
  { text: 'Because you look iconic whether you are dressed up in ivory silk or a pink hoodie.', cat: 'Who You Are' },
  { text: 'Because you taught me what real, steady friendship actually feels like.', cat: 'Reality Checks & Trust' },
  { text: 'Because you are brave enough to want more out of life.', cat: 'Our Future' },
  { text: 'Because our stalking committee has a 100% success rate.', cat: 'Our Chaotic Moments' },
  { text: 'Because you are the first person I want to tell when anything good or chaotic happens.', cat: 'Who You Are' },
  { text: 'Because you make every break between lectures feel too short.', cat: 'Our Chaotic Moments' },
  { text: 'Because you never let me feel alone in a crowded room.', cat: 'Reality Checks & Trust' },
  { text: 'Because your honesty makes me a better, wiser person.', cat: 'Reality Checks & Trust' },
  { text: 'Because you handle drama with grace and a slight eyebrow raise.', cat: 'Who You Are' },
  { text: 'Because we can spend hours talking about foreign countries we haven’t visited yet.', cat: 'Our Future' },
  { text: 'Because you never treat our friendship like a convenience — you show up.', cat: 'Reality Checks & Trust' },
  { text: 'Because I can be completely weird around you and you match my weirdness.', cat: 'Our Chaotic Moments' },
  { text: 'Because your boundaries and self-respect inspire me.', cat: 'Who You Are' },
  { text: 'Because you make me believe our future is going to be ridiculously bright.', cat: 'Our Future' },
  { text: 'Because even when I wasn’t looking for a best friend, Allah sent the best one.', cat: 'Who You Are' },
  { text: 'Because your presence turns boring corridors into memory museums.', cat: 'Our Chaotic Moments' },
  { text: 'Because you never let fake people fool me for too long.', cat: 'Reality Checks & Trust' },
  { text: 'Because our late-night voice notes could be an award-winning podcast.', cat: 'Our Chaotic Moments' },
  { text: 'Because you carry yourself with dignity wherever you go.', cat: 'Who You Are' },
  { text: 'Because I want you at every milestone of my twenties, thirties, and beyond.', cat: 'Our Future' },
  { text: 'Because you are soft-hearted beneath that cool, unbothered exterior.', cat: 'Who You Are' },
  { text: 'Because you never keep score of favours — you just care.', cat: 'Reality Checks & Trust' },
  { text: 'Because you make Gate 6 chats feel like cinema.', cat: 'Our Chaotic Moments' },
  { text: 'Because you know when I am pretending to be okay without me saying anything.', cat: 'Reality Checks & Trust' },
  { text: 'Because you push me to aim higher in my career and studies.', cat: 'Our Future' },
  { text: 'Because you make me feel safe just by being on the other end of a text.', cat: 'Reality Checks & Trust' },
  { text: 'Because your sense of humour catches me off guard at the worst moments.', cat: 'Our Chaotic Moments' },
  { text: 'Because you deserve flowers not only on your birthday, but every ordinary Tuesday.', cat: 'Who You Are' },
  { text: 'Because you stayed genuine in a world where people change fast.', cat: 'Reality Checks & Trust' },
  { text: 'Because we are going to laugh about these university chapters in our living room one day.', cat: 'Our Future' },
  { text: 'Because you never make me feel "too much" for feeling deeply.', cat: 'Reality Checks & Trust' },
  { text: 'Because you have the sharpest mind and the warmest heart at the same time.', cat: 'Who You Are' },
  { text: 'Because every trip, every walk, and every random plan is better with you.', cat: 'Our Chaotic Moments' },
  { text: 'Because you are my safest place to land after an exhausting week.', cat: 'Reality Checks & Trust' },
  { text: 'Because you are not just a chapter of university — you are the whole book.', cat: 'Our Future' },
  { text: 'Because you make turning 22 look radiant and unstoppable.', cat: 'Who You Are' },
  { text: 'Because I admire the woman you are becoming every single day.', cat: 'Our Future' },
  { text: 'Because nobody else could ever replace our inside jokes.', cat: 'Our Chaotic Moments' },
  { text: 'Because you are the person I’d still choose in a thousand different lifetimes.', cat: 'Who You Are' },
  { text: 'Because you make life softer, funnier, and infinitely more meaningful.', cat: 'Who You Are' },
  { text: 'Because when we win, I want to celebrate with you first.', cat: 'Our Future' },
  { text: 'Because out of all the random things that happened in my life, meeting you was the most beautiful.', cat: 'Who You Are' },
  { text: 'Because you exist, Dejuu — and the world is genuinely better for it.', cat: 'Who You Are' },
];

export const HUNDRED_REASONS = CORE_REASONS.map((item, idx) => ({
  id: idx + 1,
  number: String(idx + 1).padStart(3, '0'),
  text: item.text,
  category: item.cat,
}));

export const WISH_JAR_WISHES = [
  {
    id: 1,
    title: 'Har Khwab Ki Haqeeqat',
    theme: 'Dreams Coming True',
    wish: 'Ya Allah, meri Khadeeja ke dil mein jitne bhi khwab hain — woh sab jo humne saath baith ke dekhe aur woh bhi jo usne sirf Tujhse maange hain — un sab ko uske liye khoobsurat haqeeqat bana de.',
  },
  {
    id: 2,
    title: 'Foreign Higher Studies',
    theme: 'Higher Education',
    wish: 'May every scholarship, university offer, and visa door open effortlessly for you, Dejuu. May we walk onto foreign campuses knowing we worked for every step of it.',
  },
  {
    id: 3,
    title: 'Unstoppable Career',
    theme: 'Dream Career',
    wish: 'Dua hai ke tum jis bhi field mein jao, log tumhare kaam, tumhari intelligence, aur tumhari integrity ko respect karein — aur tum har room mein apni jagah khud banao.',
  },
  {
    id: 4,
    title: 'Apni Kamaai, Apni Pehchan',
    theme: 'Financial Independence',
    wish: 'May Allah bless you with halal rizq, barakah, and complete financial independence — so you never have to ask anyone for permission to live the life you deserve.',
  },
  {
    id: 5,
    title: 'Dil Ka Sukoon',
    theme: 'A Peaceful Life',
    wish: 'Har shor aur har stress ke baad, ya Allah Khadeeja ko hamesha ek gehra, thanda sukoon-e-qalb ata farma — aisa sukoon jo uski raaton ko halki aur subhon ko roshan rakhe.',
  },
  {
    id: 6,
    title: 'Ammi & Abbu Ki Sehat Aur Khushi',
    theme: 'Parents’ Health & Happiness',
    wish: 'Ya Allah, Khadeeja ke parents ko hamesha lambi sehat, aafiyat, aur khushiyan de. Unki aankhon mein hamesha apni beti ki kamyabi ka fakhar aur chamak rahe, Ameen.',
  },
  {
    id: 7,
    title: 'Buri Nazar Aur Galat Logon Se Hifazat',
    theme: 'Protection From Negative People',
    wish: 'Dua hai ke Allah tumhe har toxic insaan, har hasad, har dhoke, aur har us nazar se mehfooz rakhe jo tumhari roshni ko kam karne ki koshish kare.',
  },
  {
    id: 8,
    title: 'Sache Aur Mukhlis Log',
    theme: 'Genuine Friendships',
    wish: 'Jahan bhi zindagi tumhe le jaye, yaar, tumhe sirf aise log milein jo tumhare saath utne hi loyal, honest, aur genuine hon jitni tum mere saath rahi ho.',
  },
  {
    id: 9,
    title: 'Khoobsurat Tajurbaat',
    theme: 'Beautiful Experiences',
    wish: 'May your twenties be full of late-night laughs, new skills, peaceful mornings, unforgettable chapters, and moments where you pause and think: "I am so glad I am alive."',
  },
  {
    id: 10,
    title: 'Duniya Ke Naye Shehar',
    theme: 'Travelling The World',
    wish: 'Passport stamps, new skylines, mountain air, rainy cafés in different countries — aur har safar ki ek photo mere liye! Go see the whole wide world, Meri Jaan.',
  },
  {
    id: 11,
    title: 'Izzat Aur Mohabbat Bhara Mustaqbil',
    theme: 'A Loving & Respectful Future',
    wish: 'Ya Allah, Khadeeja ke naseeb mein sirf woh log aur woh mohabbat likhna jo uski qadar karein, uski izzat karein, aur uski independence aur dil dono ko hamesha sambhal ke rakhein.',
  },
  {
    id: 12,
    title: 'Khayal Se Bhi Zyada Khushiyan',
    theme: 'Happiness Beyond Imagination',
    wish: 'Aur aakhri dua — Allah tumhe itni khushiyan de ke tumhe kabhi unhe sambhalne ka darr na ho, aur har birthday pe tum pichle saal se zyada khush, strong, aur blessed ho. Ameen!',
  },
];

export const CERTIFICATE_DATA = {
  title: 'THE OFFICIAL CERTIFICATE OF BEING IRREPLACEABLE',
  presentedTo: 'KHADEEJA / DEJUU',
  awardedFor:
    'Being the most extraordinary partner in crime, reality checker, future dreamer, secret keeper and favourite human.',
  issuedBy: 'IRAJ',
  date: '8 DECEMBER 2026',
  serial: 'NO. 0810-2024 • EDITION XXII',
};

export const GIFT_SURPRISE = {
  intro: 'There’s one more thing I made for you...',
  revealMessage: 'KHADEEJA, YOU ARE ONE OF MY FAVOURITE REASONS TO LOVE MY LIFE.',
  buttonText: 'ONE LAST MESSAGE',
};

export const FINALE_DATA = {
  dateOne: '8 OCTOBER 2024',
  dateOneLabel: 'The day I met you.',
  dateTwo: '8 DECEMBER 2026',
  dateTwoLabel: 'The day I get to celebrate you.',
  lines: [
    'Some people enter your life randomly and somehow become a part of every future you imagine.',
    'You’re that person for me, Khadeeja.',
    'I don’t know what the future holds, but I know I want to see you winning, growing, laughing, achieving and living the life you deserve.',
    'And if life gives me a thousand chances to choose my favourite person again...',
  ],
  emphasisLine: 'I WOULD STILL CHOOSE YOU.',
  finalTitle: 'HAPPY BIRTHDAY, MY DEJUUU.',
  finalSub: 'LOVE YOU ALWAYS. ❤️',
};
