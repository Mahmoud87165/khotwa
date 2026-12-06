import React, { useState, useEffect, useRef } from 'react';
import {
  ShieldCheck,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Upload,
  FileText,
  MapPin,
  Clock,
  Wallet,
  GraduationCap,
  User,
  Globe,
  Briefcase,
  MessageSquare,
  X,
  Send,
  Star,
  BadgeCheck,
  CreditCard,
  Smartphone,
  Printer,
  Check,
  RefreshCw,
  FileCheck2,
  Zap,
  Lock,
  ExternalLink,
  Award,
  Home,
  Bell,
  Plus,
  Copy,
  Radio,
  Scale,
  Activity,
  Calendar,
  Search,
  ChevronDown,
  Wrench,
  Menu,
  Ticket,
  Receipt,
  Navigation,
  ShieldAlert,
  Banknote,
} from 'lucide-react';

// ============================================================================
// BILINGUAL HELPER
// ============================================================================
const tx = (lang, en, ar) => (lang === 'ar' ? ar : en);

// ============================================================================
// DOMAIN DATA — SEGMENTS, WIZARD PROCEDURES, GOVERNORATES & OFFICES
// ============================================================================

const SEGMENTS = [
  {
    id: 'students',
    label: { en: 'Students', ar: 'الطلاب' },
    sublabel: { en: '18+ First-Timers', ar: 'أول مرة (+١٨)' },
    icon: GraduationCap,
    procedures: [
      {
        id: 'drivers_license',
        title: {
          en: "18th Birthday Driver's License",
          ar: 'رخصة قيادة خاصة (أول مرة ١٨ سنة)',
        },
        tag: { en: 'Most Popular', ar: 'الأكثر طلباً' },
        estTime: { en: '1–2 Days', ar: '١–٢ يوم' },
        estCost: { en: '1,450 EGP', ar: '١,٤٥٠ ج.م' },
        defaultProfile: { ageGroup: 'student_18', status: 'student' },
      },
      {
        id: 'national_id',
        title: {
          en: 'National ID Renewal (VIP / Standard)',
          ar: 'تجديد بطاقة الرقم القومي (فوري / عادي)',
        },
        tag: { en: 'Same Day VIP', ar: 'استلام فوري VIP' },
        estTime: { en: '24 Hours', ar: '٢٤ ساعة' },
        estCost: { en: '305 EGP', ar: '٣٠٥ ج.م' },
        defaultProfile: { ageGroup: 'student_18', status: 'student' },
      },
    ],
  },
  {
    id: 'citizens',
    label: { en: 'Citizens', ar: 'المواطنين' },
    sublabel: { en: 'Renewals & Civil', ar: 'تجديدات وأحوال مدنية' },
    icon: User,
    procedures: [
      {
        id: 'passport_renewal',
        title: { en: 'Passport Renewal', ar: 'تجديد جواز السفر المميكن' },
        tag: { en: 'High Demand', ar: 'طلب مرتفع' },
        estTime: { en: '3–7 Days', ar: '٣–٧ أيام' },
        estCost: { en: '1,110 EGP', ar: '١,١١٠ ج.م' },
        defaultProfile: { ageGroup: 'employed_22', status: 'employed' },
      },
      {
        id: 'criminal_record',
        title: {
          en: 'Criminal Record (Feesh & Tashbeeh)',
          ar: 'صحيفة الحالة الجنائية (فيش وتشبيه)',
        },
        tag: { en: 'Digital Egypt Ready', ar: 'متاح على مصر الرقمية' },
        estTime: { en: '24–48 Hours', ar: '٢٤–٤٨ ساعة' },
        estCost: { en: '120 EGP', ar: '١٢٠ ج.م' },
        defaultProfile: { ageGroup: 'employed_22', status: 'employed' },
      },
      {
        id: 'car_registration',
        title: {
          en: 'Car Registration & License Renewal',
          ar: 'تجديد رخصة السيارة والملصق الإلكتروني',
        },
        tag: { en: 'Online Violations', ar: 'سداد المخالفات أونلاين' },
        estTime: { en: '1 Day', ar: 'يوم واحد' },
        estCost: { en: '2,200 EGP', ar: '٢,٢٠٠ ج.م' },
        defaultProfile: { ageGroup: 'employed_22', status: 'employed' },
      },
    ],
  },
  {
    id: 'expats',
    label: { en: 'Expats', ar: 'المغتربين' },
    sublabel: { en: 'MOFA & DHL Abroad', ar: 'تصديق الخارجية وDHL' },
    icon: Globe,
    procedures: [
      {
        id: 'expat_degree',
        title: {
          en: 'Expat Degree Authentication (MOFA + DHL)',
          ar: 'توثيق شهادة التخرج بالخارجية + ترجمة + DHL',
        },
        tag: { en: 'USD Package', ar: 'باقة المغتربين ($)' },
        estTime: { en: '3–5 Business Days', ar: '٣–٥ أيام عمل' },
        estCost: { en: '$149 USD', ar: '١٤٩ دولار' },
        defaultProfile: { ageGroup: 'expat', status: 'overseas' },
      },
    ],
  },
  {
    id: 'smes',
    label: { en: 'SMEs', ar: 'الشركات الناشئة' },
    sublabel: { en: 'B2B Compliance', ar: 'باقات الشركات B2B' },
    icon: Briefcase,
    procedures: [
      {
        id: 'sme_hub_jump',
        title: {
          en: 'Tax Card, Ta’meenat & Commercial Registry',
          ar: 'البطاقة الضريبية، التأمينات الاجتماعية، والسجل التجاري',
        },
        tag: { en: 'B2B Retainer', ar: 'اشتراك شهري للشركات' },
        estTime: { en: 'Monthly Managed', ar: 'إدارة شهرية كاملة' },
        estCost: { en: 'From 3,000 EGP/mo', ar: 'تبدأ من ٣,٠٠٠ ج.م/شهر' },
        isB2BJump: true,
      },
    ],
  },
];

const WIZARD_PROCEDURES = [
  {
    id: 'drivers_license',
    name: {
      en: "Driver's License (First-Time at 18)",
      ar: 'رخصة قيادة خاصة (أول مرة عند ١٨ سنة)',
    },
    category: { en: 'Traffic Unit / المرور', ar: 'وحدة المرور' },
    officeType: 'traffic',
    baseCost: 1450,
    expressExtra: 350,
    currency: 'EGP',
    tripsBefore: 3,
    tripsAfter: 1,
    standardTime: {
      en: '2–3 Days (1 Office Visit)',
      ar: '٢–٣ أيام (مشوار واحد)',
    },
    expressTime: {
      en: 'Same Day / 24h (Priority Slot)',
      ar: 'نفس اليوم / ٢٤ ساعة (أولوية)',
    },
    affiliate: {
      badge: { en: 'Partner Perks', ar: 'عروض الشركاء' },
      title: {
        en: 'First-Time Driver Comprehensive Car Insurance',
        ar: 'تأمين شامل للسيارة للسائقين الجدد',
      },
      desc: {
        en: 'Compare 6 licensed Egyptian insurers and get 15% off your first policy via Khotwa partners.',
        ar: 'قارن بين ٦ شركات تأمين مصرية معتمدة واحصل على خصم ١٥٪ على أول وثيقة عبر شركاء خطوة.',
      },
      cta: { en: 'View Partner Quote', ar: 'عرض أسعار التأمين' },
    },
  },
  {
    id: 'national_id',
    name: {
      en: 'National ID Renewal (بطاقة الرقم القومي)',
      ar: 'تجديد بطاقة الرقم القومي',
    },
    category: { en: 'Civil Registry / السجل المدني', ar: 'السجل المدني' },
    officeType: 'civil',
    baseCost: 175,
    expressExtra: 130,
    currency: 'EGP',
    tripsBefore: 2,
    tripsAfter: 1,
    standardTime: { en: '7–15 Days', ar: '٧–١٥ يوم' },
    expressTime: {
      en: 'Same Day (VIP Mall Kiosk)',
      ar: 'نفس اليوم (أكشاك المولات VIP)',
    },
    affiliate: {
      badge: { en: 'Avoid Late Fines', ar: 'تجنب الغرامة' },
      title: {
        en: 'Need Updated Birth Certificate or Feesh Too?',
        ar: 'محتاج شهادة ميلاد أو فيش مع البطاقة؟',
      },
      desc: {
        en: 'Bundle computerized Civil Registry documents in the same VIP mall visit.',
        ar: 'استخرج شهادة الميلاد المميكنة والفيش في نفس زيارة كشك الـ VIP بالمول.',
      },
      cta: { en: 'Add Bundle', ar: 'أضف للخطة' },
    },
  },
  {
    id: 'passport_renewal',
    name: { en: 'Passport Renewal', ar: 'تجديد جواز السفر المميكن' },
    category: { en: 'Passports Admin / الجوازات', ar: 'مصلحة الجوازات' },
    officeType: 'passports',
    baseCost: 1110,
    expressExtra: 490,
    currency: 'EGP',
    tripsBefore: 3,
    tripsAfter: 1,
    standardTime: { en: '5–7 Working Days', ar: '٥–٧ أيام عمل' },
    expressTime: {
      en: '24–48 Hours (Urgent Stamp)',
      ar: '٢٤–٤٨ ساعة (استخراج مستعجل)',
    },
    affiliate: {
      badge: { en: 'Travel Ready', ar: 'جاهز للسفر' },
      title: {
        en: 'Certified Translation & Schengen/GCC Travel Insurance',
        ar: 'ترجمة معتمدة وتأمين سفر (شنجن / الخليج)',
      },
      desc: {
        en: 'Bundle certified document translation with embassy-approved travel insurance in 10 minutes.',
        ar: 'احجز ترجمة معتمدة لأوراقك مع تأمين سفر معتمد للسفارات في ١٠ دقائق.',
      },
      cta: { en: 'Check Rates', ar: 'اعرف الأسعار' },
    },
  },
  {
    id: 'criminal_record',
    name: {
      en: 'Criminal Record (Feesh & Tashbeeh)',
      ar: 'صحيفة الحالة الجنائية (فيش وتشبيه)',
    },
    category: { en: 'Civil Registry / السجل المدني', ar: 'السجل المدني' },
    officeType: 'civil',
    baseCost: 120,
    expressExtra: 80,
    currency: 'EGP',
    tripsBefore: 2,
    tripsAfter: 1,
    standardTime: { en: '48 Hours', ar: '٤٨ ساعة' },
    expressTime: {
      en: 'Same Day (VIP Mall Kiosk)',
      ar: 'نفس اليوم (أكشاك المولات VIP)',
    },
    affiliate: {
      badge: { en: 'Career & Travel', ar: 'للعمل والسفر' },
      title: {
        en: 'Need MOFA Stamp on Your Feesh?',
        ar: 'محتاج تصديق الخارجية على الفيش؟',
      },
      desc: {
        en: 'If submitting abroad, add instant Ministry of Foreign Affairs authentication directly after issuance.',
        ar: 'لو هتقدمه بره مصر، أضف تصديق وزارة الخارجية مباشرة بعد الإصدار.',
      },
      cta: { en: 'Add MOFA Service', ar: 'أضف تصديق الخارجية' },
    },
  },
  {
    id: 'car_registration',
    name: {
      en: 'Car Registration & License Renewal',
      ar: 'تجديد رخصة السيارة والملصق الإلكتروني',
    },
    category: { en: 'Traffic Unit / المرور', ar: 'وحدة المرور' },
    officeType: 'traffic',
    baseCost: 2200,
    expressExtra: 400,
    currency: 'EGP',
    tripsBefore: 3,
    tripsAfter: 1,
    standardTime: { en: '1–2 Working Days', ar: '١–٢ يوم عمل' },
    expressTime: {
      en: '4 Hours (Smart Drive-Thru)',
      ar: '٤ ساعات (وحدة المرور الذكية)',
    },
    affiliate: {
      badge: { en: 'Save up to 18%', ar: 'وفر حتى ١٨٪' },
      title: {
        en: 'Compulsory + Comprehensive Auto Insurance',
        ar: 'التأمين الإجباري والشامل للسيارات',
      },
      desc: {
        en: 'Issue your mandatory Traffic Unit insurance certificate online before arriving at the inspection lane.',
        ar: 'استخرج وثيقة التأمين الإجباري أونلاين قبل الوصول لساحة الفحص بالمرور.',
      },
      cta: { en: 'Compare Policies', ar: 'قارن الوثائق' },
    },
  },
  {
    id: 'expat_degree',
    name: {
      en: 'Expat Degree Authentication (MOFA + DHL)',
      ar: 'توثيق الشهادة الجامعية بالخارجية + DHL',
    },
    category: { en: 'MOFA / الخارجية المصرية', ar: 'مكتب تصديقات الخارجية' },
    officeType: 'notary',
    baseCost: 149,
    expressExtra: 45,
    currency: 'USD',
    tripsBefore: 4,
    tripsAfter: 0,
    standardTime: {
      en: '5–7 Business Days (Worldwide DHL)',
      ar: '٥–٧ أيام عمل (شحن DHL دولي)',
    },
    expressTime: {
      en: '3–4 Business Days (Express Courier)',
      ar: '٣–٤ أيام عمل (شحن سريع)',
    },
    affiliate: {
      badge: { en: 'Expat Essential', ar: 'أساسي للمغتربين' },
      title: {
        en: 'Sworn Certified Translation (EN / DE / FR / AR)',
        ar: 'ترجمة محلفة ومعتمدة (إنجليزي / ألماني / فرنسي)',
      },
      desc: {
        en: 'Embassy-accepted certified translation bundled directly before MOFA legalization.',
        ar: 'ترجمة معتمدة مقبولة في السفارات مدمجة مباشرة قبل تصديق وزارة الخارجية.',
      },
      cta: { en: 'Included in Package', ar: 'مشمولة في الباقة' },
    },
  },
];

// ============================================================================
// NEW FEATURE: OFFICE DAY POCKET CARD DATA (WINDOW SEQUENCES, STAMPS & CASH)
// ============================================================================

const POCKET_CARD_CONFIG = {
  drivers_license: {
    arrivalTime: {
      en: '8:15 AM — Beat the 10:00 AM medical queue',
      ar: '٨:١٥ صباحاً — لتفادي زحام عيادة الكشف الطبي',
    },
    emergencyCash: {
      en: '1,650 EGP (Cash Backup)',
      ar: '١,٦٥٠ ج.م (كاش احتياطي)',
    },
    gps: '30.0259° N, 31.4913° E',
    windows: [
      {
        en: 'Window 1: File Opening (شباك ١: فتح ملف)',
        ar: 'شباك ١: فتح ملف رخصة جديدة',
      },
      {
        en: 'Medical Clinic: Internal & Eye Exam (غرفة الكشف الطبي)',
        ar: 'غرفة الكشف الطبي: باطنة ونظر',
      },
      {
        en: 'Cashier: Official Fees & Stamps (الخزينة)',
        ar: 'الخزينة: سداد الرسوم والدمغات',
      },
      {
        en: 'Testing Track: Signals & Practical Exam (اختبار الإشارات والقيادة)',
        ar: 'اختبار الإشارات الإلكتروني وميدان القيادة',
      },
      {
        en: 'Window 5: Biometric Photo & Card Pickup (شباك ٥: التصوير والاستلام)',
        ar: 'شباك ٥: التصوير واستلام الرخصة',
      },
    ],
    stampsAndCopies: [
      {
        en: 'Cardboard Traffic File (ملف كرتون مرور) + Form 256',
        ar: 'ملف كرتون مرور + نموذج ٢٥٦',
      },
      {
        en: 'Police Stamp (طابع شرطة) + Medical Fee Receipt',
        ar: 'طابع شرطة + إيصال الكشف الطبي',
      },
      {
        en: '2 Front/Back Photocopies of Valid National ID',
        ar: 'صورتان (وش وضهر) لبطاقة الرقم القومي السارية',
      },
      {
        en: '4 Personal Photos (4×6, White Background) + Stamped Enrollment/Degree',
        ar: '٤ صور شخصية ٤×٦ خلفية بيضاء + أصل إثبات القيد أو المؤهل',
      },
    ],
  },
  national_id: {
    arrivalTime: {
      en: '9:45 AM — Right as VIP Mall Kiosks open',
      ar: '٩:٤٥ صباحاً — مع بداية عمل أكشاك VIP بالمولات',
    },
    emergencyCash: { en: '350 EGP (Cash Backup)', ar: '٣٥٠ ج.م (كاش احتياطي)' },
    gps: '30.0321° N, 31.4087° E',
    windows: [
      {
        en: 'Kiosk Desk 1: Buy VIP Form & Verify ID (شباك الاستمارة)',
        ar: 'شباك ١: شراء استمارة VIP ومراجعة البطاقة',
      },
      {
        en: 'Cashier: Card / Cash Payment (الخزينة)',
        ar: 'الخزينة: سداد رسوم الاستخراج الفوري',
      },
      {
        en: 'Photo Booth: Biometric Capture (غرفة التصوير)',
        ar: 'غرفة التصوير الرقمي',
      },
      {
        en: 'Pickup Desk: Collect Printed Card (شباك الاستلام)',
        ar: 'شباك الاستلام: استلام البطاقة الجديدة',
      },
    ],
    stampsAndCopies: [
      {
        en: 'VIP National ID Form (استمارة بطاقة فوري)',
        ar: 'استمارة بطاقة رقم قومي فوري (VIP)',
      },
      {
        en: 'Original Expiring National ID (No copies needed at VIP Kiosk)',
        ar: 'أصل البطاقة الحالية (لا حاجة لصور في كشك VIP)',
      },
      {
        en: 'Utility Bill or Job Proof (Only if changing address/profession)',
        ar: 'إيصال مرافق أو إثبات وظيفة (فقط عند تغيير العنوان/المهنة)',
      },
    ],
  },
  passport_renewal: {
    arrivalTime: {
      en: '8:00 AM — Beat the Abbasiya / Zayed morning rush',
      ar: '٨:٠٠ صباحاً — قبل زحام شبابيك الجوازات',
    },
    emergencyCash: {
      en: '1,650 EGP (Cash Backup)',
      ar: '١,٦٥٠ ج.م (كاش احتياطي)',
    },
    gps: '30.0725° N, 31.2842° E',
    windows: [
      {
        en: 'Info Desk: Review Form 29 & Old Passport (الاستعلام واستمارة ٢٩)',
        ar: 'مكتب الاستعلام: مراجعة استمارة ٢٩ والجواز القديم',
      },
      {
        en: 'Cashier: Official Passport Issuance Fee (الخزينة)',
        ar: 'الخزينة: سداد رسوم الجواز المميكن',
      },
      {
        en: 'Intake Window: Photo, Biometrics & Verification (شباك البصمة والتصوير)',
        ar: 'شباك التقديم: مطابقة البيانات والبصمة',
      },
      {
        en: 'Receipt Window: Collect Pickup Slip (إيصال الاستلام)',
        ar: 'شباك الإيصالات: استلام إيصال موعد التسليم',
      },
    ],
    stampsAndCopies: [
      {
        en: 'Form 29 Passports (استمارة ٢٩ جوازات مجانية)',
        ar: 'استمارة ٢٩ جوازات (مُعبأة مسبقاً عبر خطوة)',
      },
      {
        en: 'Old Passport + 2 Photocopies of Valid National ID',
        ar: 'أصل جواز السفر القديم + صورتان للبطاقة السارية',
      },
      {
        en: '4 Biometric Photos (4×6, White Background, No Glasses)',
        ar: '٤ صور بيومترية ٤×٦ خلفية بيضاء بدون نظارة',
      },
      {
        en: 'University Enrollment Proof / Military Status Certificate',
        ar: 'إثبات قيد جامعي أو شهادة الموقف من التجنيد',
      },
    ],
  },
  criminal_record: {
    arrivalTime: {
      en: '10:00 AM — Shortest wait at VIP Mall Kiosks',
      ar: '١٠:٠٠ صباحاً — أقل وقت انتظار في أكشاك المولات',
    },
    emergencyCash: { en: '250 EGP (Cash Backup)', ar: '٢٥٠ ج.م (كاش احتياطي)' },
    gps: '30.0321° N, 31.4087° E',
    windows: [
      {
        en: 'Desk 1: Purchase Electronic Feesh Form (شراء الاستمارة)',
        ar: 'شباك ١: شراء استمارة الفيش المميكن',
      },
      {
        en: 'Cashier: Official Fee Payment (الخزينة)',
        ar: 'الخزينة: سداد الرسوم الرسمية',
      },
      {
        en: 'Biometrics Room: Digital Fingerprints & Photo (غرفة البصمات)',
        ar: 'غرفة البصمات: البصمة الرقمية والتصوير',
      },
    ],
    stampsAndCopies: [
      {
        en: 'Original Valid National ID (No photocopies needed at VIP)',
        ar: 'أصل بطاقة الرقم القومي السارية',
      },
      {
        en: 'Exact Written Name of Receiving Entity (اسم الجهة الموجه إليها)',
        ar: 'اسم الجهة الموجه إليها الفيش مكتوباً بدقة',
      },
    ],
  },
  car_registration: {
    arrivalTime: {
      en: '8:30 AM — Enter Technical Inspection Lane early',
      ar: '٨:٣٠ صباحاً — لدخول ساحة الفحص الفني مبكراً',
    },
    emergencyCash: {
      en: '2,500 EGP (Cash Backup)',
      ar: '٢,٥٠٠ ج.م (كاش احتياطي)',
    },
    gps: '30.0259° N, 31.4913° E',
    windows: [
      {
        en: 'Inspection Lane: Engine/Chassis & Safety Kit (ساحة الفحص الفني)',
        ar: 'ساحة الفحص الفني: مطابقة الشاسيه والطفاية والمثلث',
      },
      {
        en: 'Cashier & Insurance: Road Tax & Compulsory Policy (الخزينة والتأمين)',
        ar: 'الخزينة والتأمين: سداد الضريبة والتأمين الإجباري',
      },
      {
        en: 'Licensing Window: File Submission (شباك التراخيص)',
        ar: 'شباك التراخيص: تسليم الملف وشهادة المخالفات',
      },
      {
        en: 'Delivery Window: Collect Renewed Card & RFID (تسليم الرخصة والملصق)',
        ar: 'شباك التسليم: استلام الرخصة المجددة والملصق الإلكتروني',
      },
    ],
    stampsAndCopies: [
      {
        en: 'Printed Traffic Violations Clearance (شهادة براءة ذمة)',
        ar: 'شهادة براءة ذمة (مخالفات) مطبوعة',
      },
      {
        en: 'Compulsory Insurance Policy + Valid Fire Extinguisher',
        ar: 'وثيقة التأمين الإجباري + طفاية حريق سارية ومثلث عاكس',
      },
      {
        en: 'Original Car License + 2 Copies of National ID',
        ar: 'أصل رخصة السيارة الحالية + صورتان للبطاقة',
      },
    ],
  },
  expat_degree: {
    arrivalTime: {
      en: '8:30 AM — MOFA Consular Intake (Or 100% Remote via Agent)',
      ar: '٨:٣٠ صباحاً — مكاتب تصديقات الخارجية (أو عن بُعد عبر مندوبنا)',
    },
    emergencyCash: {
      en: '800 EGP (Local Stamps Backup)',
      ar: '٨٠٠ ج.م (للطوابع والدمغات المحلية)',
    },
    gps: '30.0561° N, 31.2015° E',
    windows: [
      {
        en: 'University Admin: Secretary General Seal (توثيق الجامعة)',
        ar: 'إدارة الجامعة: ختم أمين عام الجامعة',
      },
      {
        en: 'MOFA Consular Office: Official Stamp & Cashier (مكتب تصديقات الخارجية)',
        ar: 'مكتب تصديقات الخارجية: سداد الرسوم والتصديق',
      },
      {
        en: 'Pickup & Translation Desk: Certified Copy & DHL (شباك الاستلام والترجمة)',
        ar: 'الاستلام والترجمة المعتمدة وشحن DHL',
      },
    ],
    stampsAndCopies: [
      {
        en: 'Original Arabic & English Graduation Certificates',
        ar: 'أصل شهادة التخرج بالعربي والإنجليزي',
      },
      {
        en: 'MOFA Consular Stamps (طوابع تصديق الخارجية)',
        ar: 'طوابع تصديق وزارة الخارجية',
      },
      {
        en: 'Passport Copy + Signed Khotwa Expat Tawkeel (if remote)',
        ar: 'صورة جواز السفر + توكيل المغتربين (للتنفيذ عن بُعد)',
      },
    ],
  },
};

const AGE_GROUPS = [
  { id: 'student_18', en: '18–21 University Student', ar: '١٨–٢١ طالب جامعي' },
  {
    id: 'employed_22',
    en: '22+ Employed / Working Citizen',
    ar: '+٢٢ موظف / مواطن عامل',
  },
  { id: 'expat', en: 'Egyptian Expat Abroad', ar: 'مصري مقيم بالخارج' },
  { id: 'business', en: 'Business Owner / SME', ar: 'صاحب عمل / شركة ناشئة' },
];

const GOVERNORATES = [
  {
    id: 'new_cairo',
    en: 'New Cairo / New Capital',
    ar: 'القاهرة الجديدة / العاصمة الإدارية',
  },
  { id: 'cairo', en: 'Cairo', ar: 'القاهرة' },
  { id: 'giza', en: 'Giza', ar: 'الجيزة' },
  { id: 'alexandria', en: 'Alexandria', ar: 'الإسكندرية' },
  { id: 'outside', en: 'Outside Egypt', ar: 'خارج مصر' },
];

// ============================================================================
// NEW FEATURE: LIVE BRANCH PULSE DATA (8 REALISTIC EGYPTIAN BRANCHES)
// ============================================================================

const INITIAL_BRANCHES = [
  {
    id: 'br_abbasiya_passports',
    govId: 'cairo',
    officeType: 'passports',
    name: {
      en: 'Abbasiya Passports HQ (مجمع الجوازات بالعباسية)',
      ar: 'مجمع الجوازات بالعباسية (الإدارة العامة)',
    },
    status: 'down', // 'working' | 'slow' | 'down'
    waitMins: { en: 'Paused (System Down)', ar: 'متوقف مؤقتاً (السيستم واقع)' },
    bestHours: { en: '8:00 AM – 9:45 AM', ar: '٨:٠٠ ص – ٩:٤٥ ص' },
    posStatus: 'cash_only', // 'working' | 'cash_only'
    updatedText: { en: 'Reported 12 mins ago', ar: 'مُبلّغ منذ ١٢ دقيقة' },
    reporters: 19,
    alertNote: {
      en: "Don't leave home yet! Biometric network outage reported at Windows 1–8.",
      ar: 'ما تنزلش دلوقتي! عطل في شبكة البصمة بشبابيك ١–٨.',
    },
  },
  {
    id: 'br_new_cairo_traffic',
    govId: 'new_cairo',
    officeType: 'traffic',
    name: {
      en: 'New Cairo Smart Traffic Unit — 5th Settlement',
      ar: 'وحدة مرور القاهرة الجديدة الذكية — التجمع الخامس',
    },
    status: 'working',
    waitMins: { en: '~18 mins', ar: '~١٨ دقيقة' },
    bestHours: { en: '8:30 AM – 10:15 AM', ar: '٨:٣٠ ص – ١٠:١٥ ص' },
    posStatus: 'working',
    updatedText: { en: 'Updated 6 mins ago', ar: 'مُحدّث منذ ٦ دقائق' },
    reporters: 14,
    alertNote: {
      en: 'Digital queue & drive-thru inspection lane moving smoothly.',
      ar: 'نظام الأرقام ومسار الفحص الفني السريع يعملان بسلاسة.',
    },
  },
  {
    id: 'br_cfc_civil',
    govId: 'new_cairo',
    officeType: 'civil',
    name: {
      en: 'Cairo Festival City VIP Civil Registry Kiosk',
      ar: 'سجل مدني VIP — كايرو فيستيفال سيتي',
    },
    status: 'working',
    waitMins: { en: '~10 mins', ar: '~١٠ دقائق' },
    bestHours: { en: '10:00 AM – 1:00 PM', ar: '١٠:٠٠ ص – ١:٠٠ م' },
    posStatus: 'working',
    updatedText: { en: 'Updated 9 mins ago', ar: 'مُحدّث منذ ٩ دقائق' },
    reporters: 22,
    alertNote: {
      en: 'Instant National ID & Feesh printing available today.',
      ar: 'طباعة البطاقة الفورية والفيش المميكن متاحة اليوم.',
    },
  },
  {
    id: 'br_nasr_traffic',
    govId: 'cairo',
    officeType: 'traffic',
    name: {
      en: 'Nasr City Traffic Unit (وحدة مرور مدينة نصر)',
      ar: 'وحدة مرور مدينة نصر',
    },
    status: 'slow',
    waitMins: { en: '~45 mins', ar: '~٤٥ دقيقة' },
    bestHours: { en: '8:30 AM – 9:30 AM', ar: '٨:٣٠ ص – ٩:٣٠ ص' },
    posStatus: 'working',
    updatedText: { en: 'Updated 15 mins ago', ar: 'مُحدّث منذ ١٥ دقيقة' },
    reporters: 11,
    alertNote: {
      en: 'Heavy crowd at medical test clinic; bring Digital Egypt QR.',
      ar: 'زحام متوسط عند عيادة الكشف الطبي؛ أحضر QR مصر الرقمية.',
    },
  },
  {
    id: 'br_zayed_passports',
    govId: 'giza',
    officeType: 'passports',
    name: {
      en: 'Sheikh Zayed Passports Office (جوازات الشيخ زايد)',
      ar: 'مكتب جوازات الشيخ زايد — الجيزة',
    },
    status: 'working',
    waitMins: { en: '~22 mins', ar: '~٢٢ دقيقة' },
    bestHours: { en: '8:30 AM – 10:30 AM', ar: '٨:٣٠ ص – ١٠:٣٠ ص' },
    posStatus: 'working',
    updatedText: { en: 'Updated 19 mins ago', ar: 'مُحدّث منذ ١٩ دقيقة' },
    reporters: 9,
    alertNote: {
      en: 'All intake windows active; VIP lounge open.',
      ar: 'جميع شبابيك التقديم تعمل وصالة الـ VIP مفتوحة.',
    },
  },
  {
    id: 'br_october_traffic',
    govId: 'giza',
    officeType: 'traffic',
    name: {
      en: '6th of October Traffic Unit (وحدة مرور ٦ أكتوبر)',
      ar: 'وحدة مرور ٦ أكتوبر — الجيزة',
    },
    status: 'slow',
    waitMins: { en: '~38 mins', ar: '~٣٨ دقيقة' },
    bestHours: { en: '8:30 AM – 10:00 AM', ar: '٨:٣٠ ص – ١٠:٠٠ ص' },
    posStatus: 'cash_only',
    updatedText: { en: 'Updated 24 mins ago', ar: 'مُحدّث منذ ٢٤ دقيقة' },
    reporters: 8,
    alertNote: {
      en: 'Card POS machine intermittent at Building B — bring cash backup.',
      ar: 'ماكينة الدفع بالفيزا متقطعة في مبنى (ب) — يفضل وجود كاش احتياطي.',
    },
  },
  {
    id: 'br_smouha_traffic',
    govId: 'alexandria',
    officeType: 'traffic',
    name: {
      en: 'Smouha Traffic & Civil Complex (سموحة — الإسكندرية)',
      ar: 'مجمع مرور وسجل مدني سموحة — الإسكندرية',
    },
    status: 'working',
    waitMins: { en: '~20 mins', ar: '~٢٠ دقيقة' },
    bestHours: { en: '8:30 AM – 10:30 AM', ar: '٨:٣٠ ص – ١٠:٣٠ ص' },
    posStatus: 'working',
    updatedText: { en: 'Updated 11 mins ago', ar: 'مُحدّث منذ ١١ دقيقة' },
    reporters: 13,
    alertNote: {
      en: 'Normal flow across license renewal & medical booths.',
      ar: 'الحركة طبيعية في شبابيك التجديد والكشف الطبي.',
    },
  },
  {
    id: 'br_new_cairo_notary',
    govId: 'new_cairo',
    officeType: 'notary',
    name: {
      en: 'New Cairo Real Estate Publicity (الشهر العقاري — التجمع)',
      ar: 'مكتب الشهر العقاري المطور — القاهرة الجديدة',
    },
    status: 'working',
    waitMins: { en: '~15 mins', ar: '~١٥ دقيقة' },
    bestHours: { en: '9:00 AM – 11:30 AM', ar: '٩:٠٠ ص – ١١:٣٠ ص' },
    posStatus: 'working',
    updatedText: { en: 'Updated 7 mins ago', ar: 'مُحدّث منذ ٧ دقائق' },
    reporters: 16,
    alertNote: {
      en: 'Pre-booked Digital Egypt Tawkeel slots served on time.',
      ar: 'مواعيد التوكيلات المحجوزة عبر مصر الرقمية تُنفذ في وقتها.',
    },
  },
];

// ============================================================================
// NEW FEATURE: INITIAL VAULT DOCUMENTS
// ============================================================================

const INITIAL_VAULT_DOCS = [
  {
    id: 'doc_nid',
    type: 'national_id',
    procedureId: 'national_id',
    label: { en: 'National ID (بطاقة الرقم القومي)', ar: 'بطاقة الرقم القومي' },
    daysLeft: 18,
    expiryDate: '2026-12-23',
    fineWarning: {
      en: '50–100 EGP late renewal penalty + risk of bank/service freeze',
      ar: 'غرامة تأخير ٥٠–١٠٠ ج.م + خطر إيقاف المعاملات البنكية والخدمات',
    },
    finePotentialEGP: 100,
    reminderOn: true,
  },
  {
    id: 'doc_passport',
    type: 'passport_renewal',
    procedureId: 'passport_renewal',
    label: {
      en: 'Egyptian Passport (جواز السفر)',
      ar: 'جواز السفر المصري المميكن',
    },
    daysLeft: 47,
    expiryDate: '2027-01-21',
    fineWarning: {
      en: 'Most embassies require at least 6 months validity before travel',
      ar: 'معظم السفارات تشترط صلاحية لا تقل عن ٦ شهور قبل السفر',
    },
    finePotentialEGP: 0,
    reminderOn: true,
  },
  {
    id: 'doc_car',
    type: 'car_registration',
    procedureId: 'car_registration',
    label: { en: 'Car License (رخصة السيارة)', ar: 'رخصة تسيير السيارة' },
    daysLeft: 142,
    expiryDate: '2027-04-26',
    fineWarning: {
      en: '30-day grace period after expiry, then monthly traffic fine (~350 EGP+)',
      ar: 'فترة سماح ٣٠ يوماً بعد الانتهاء، ثم غرامة مرورية شهرية (+٣٥٠ ج.م)',
    },
    finePotentialEGP: 350,
    reminderOn: true,
  },
  {
    id: 'doc_dl',
    type: 'drivers_license',
    procedureId: 'drivers_license',
    label: { en: "Driver's License (رخصة القيادة)", ar: 'رخصة القيادة الخاصة' },
    daysLeft: 410,
    expiryDate: '2028-01-19',
    fineWarning: {
      en: 'Valid — Khotwa will alert you 60 days before renewal.',
      ar: 'سارية — سينبهك تطبيق خطوة قبل التجديد بـ ٦٠ يوماً.',
    },
    finePotentialEGP: 0,
    reminderOn: false,
  },
];

// ============================================================================
// NEW FEATURE: TAWKEEL (توكيل) SCOPES & LEGAL TEMPLATES
// ============================================================================

const TAWKEEL_SCOPES = [
  {
    id: 'car_traffic',
    label: {
      en: 'Traffic & Car License Renewal (Excludes Sale)',
      ar: 'توكيل إدارة وتجديد رخصة سيارة (بدون حق البيع)',
    },
    tag: { en: 'Safest for Car Owners', ar: 'الأكثر أماناً للسيارات' },
    titleAr: 'توكيل خاص في إدارة وتجديد رخصة سيارة (دون حق البيع)',
    buildArabicText: ({
      principalName,
      principalId,
      agentName,
      restricted,
      allowReceipt,
    }) =>
      `أقر أنا الموقع أدناه / ${
        principalName || '....................'
      }، مصري الجنسية، وأحمل بطاقة رقم قومي رقم (${
        principalId || '..............'
      })، بأنني قد وكلت الأستاذ / ${
        agentName || '....................'
      }، وذلك في تمثيلي أمام الإدارة العامة للمرور ووحدة المرور المختصة في إتمام كافة إجراءات الفحص الفني، وسداد الضرائب والرسوم والمخالفات والتأمين الإجباري، وتركيب الملصق الإلكتروني، وتجديد رخصة تسيير السيارة${
        allowReceipt
          ? '، وله حق التوقيع نيابةً عني واستلام الرخصة المجددة وأصول الإيصالات الرسمية'
          : '، وذلك لتقديم الأوراق وسداد الرسوم فقط'
      }.${
        restricted
          ? ' ويقتصر هذا التوكيل على هذا الإجراء فقط دون حق البيع للنفس أو للغير أو نقل الملكية أو الرهن بأي حال من الأحوال.'
          : ' وله حق اتخاذ كافة الإجراءات الإدارية اللازمة أمام وحدات المرور.'
      }`,
    englishBreakdown: [
      'Authorizes technical inspection, paying traffic fines, compulsory insurance, and RFID sticker.',
      'Explicitly EXCLUDES selling, transferring ownership, or mortgaging your vehicle (دون حق البيع للنفس أو للغير).',
      'Grants explicit right to sign intake forms and collect the renewed license card if enabled.',
    ],
    guardrails: [
      {
        en: 'Explicitly blocks vehicle sale/transfer ("دون حق البيع للنفس أو للغير").',
        ar: 'يمنع صراحةً بيع السيارة أو نقل ملكيتها ("دون حق البيع للنفس أو للغير").',
      },
      {
        en: 'Includes mandatory signing & receipt clause ("حق التوقيع والاستلام") so Traffic clerks do not reject it.',
        ar: 'يتضمن عبارة "حق التوقيع والاستلام" حتى لا يرفضه موظف المرور عند تسليم الرخصة.',
      },
      {
        en: 'Formatted for Egyptian Real Estate Publicity (الشهر العقاري) intake.',
        ar: 'مصاغ وفق الصيغة المعتمدة بمكاتب الشهر العقاري المصرية.',
      },
    ],
  },
  {
    id: 'passports_civil',
    label: {
      en: 'Passports & Civil Registry Extraction',
      ar: 'توكيل جوازات وأحوال مدنية (سجل مدني)',
    },
    tag: { en: 'Civil & Feesh', ar: 'أحوال مدنية وجوازات' },
    titleAr: 'توكيل خاص في استخراج مستندات الأحوال المدنية والجوازات',
    buildArabicText: ({
      principalName,
      principalId,
      agentName,
      restricted,
      allowReceipt,
    }) =>
      `أقر أنا الموقع أدناه / ${
        principalName || '....................'
      }، وأحمل بطاقة رقم قومي رقم (${
        principalId || '..............'
      })، بأنني قد وكلت الأستاذ / ${
        agentName || '....................'
      }، في تمثيلي أمام مصلحة الأحوال المدنية ومكاتب السجل المدني ومصلحة الجوازات والهجرة والجنسية، وذلك في تقديم الطلبات وسداد الرسوم واستخراج شهادات الميلاد المميكنة والقيد العائلي وصحيفة الحالة الجنائية ومتابعة تجديد جواز السفر${
        allowReceipt ? '، وله حق التوقيع والاستلام الرسمي لأصول المستندات' : ''
      }.${
        restricted ? ' ويقتصر هذا التوكيل على هذه المستندات المحددة فقط.' : ''
      }`,
    englishBreakdown: [
      'Covers Civil Registry (السجل المدني) and Passports Administration (الجوازات) filings.',
      'Allows submitting applications, paying official stamps, and collecting computerized certificates.',
      'Restricted strictly to civil/passport paperwork—no financial or property authority.',
    ],
    guardrails: [
      {
        en: 'Names both Civil Registry and Passports Administration explicitly.',
        ar: 'يذكر صراحةً مصلحة الأحوال المدنية ومصلحة الجوازات معاً.',
      },
      {
        en: 'Includes official document receipt authority.',
        ar: 'يتضمن صلاحية استلام أصول المستندات الرسمية.',
      },
      {
        en: 'Zero banking or property disposal powers included.',
        ar: 'لا يمنح أي صلاحيات بنكية أو تصرف في الممتلكات.',
      },
    ],
  },
  {
    id: 'expat_mofa',
    label: {
      en: 'Expat MOFA & University Degree Authentication',
      ar: 'توكيل تصديق وزارة الخارجية وشهادات التعليم العالي',
    },
    tag: { en: 'Expat Essential', ar: 'للمصريين بالخارج' },
    titleAr: 'توكيل خاص في توثيق وتصديق الشهادات الجامعية بوزارة الخارجية',
    buildArabicText: ({
      principalName,
      principalId,
      agentName,
      restricted,
      allowReceipt,
    }) =>
      `أقر أنا الموقع أدناه / ${
        principalName || '....................'
      }، وأحمل بطاقة رقم قومي رقم (${
        principalId || '..............'
      })، بأنني قد وكلت الأستاذ / ${
        agentName || '....................'
      }، في تمثيلي أمام الجامعة المختصة والمجلس الأعلى للجامعات ومكاتب تصديقات وزارة الخارجية المصرية (MOFA) ومكاتب الترجمة المعتمدة، وذلك في استخراج وتصديق وتوثيق شهادة التخرج وبيان الدرجات${
        allowReceipt
          ? '، وله حق التوقيع واستلام الأصول الموثقة وشحنها دولياً عبر شركات الشحن'
          : ''
      }.${
        restricted
          ? ' ويقتصر هذا التوكيل على أغراض التوثيق والتصديق التعليمي فقط.'
          : ''
      }`,
    englishBreakdown: [
      'Authorizes University Secretary General, Supreme Council of Universities, and MOFA (الخارجية) stamps.',
      'Covers certified translation offices and international courier dispatch (DHL).',
      'Prevents rejection at Egyptian universities that require explicit degree-pickup wording.',
    ],
    guardrails: [
      {
        en: 'Explicitly lists University + Supreme Council + MOFA in sequence.',
        ar: 'يذكر الجامعة والمجلس الأعلى للجامعات ومكاتب تصديقات الخارجية بالتسلسل.',
      },
      {
        en: 'Covers both Graduation Certificate and Transcript (بيان الدرجات).',
        ar: 'يشمل شهادة التخرج وبيان الدرجات معاً.',
      },
      {
        en: 'Includes courier shipping authorization for expats abroad.',
        ar: 'يتضمن صلاحية الاستلام والشحن الدولي للمغتربين.',
      },
    ],
  },
  {
    id: 'sme_compliance',
    label: {
      en: 'SME Tax, Ta’meenat & Commercial Registry',
      ar: 'توكيل شركات (ضرائب، تأمينات، وسجل تجاري)',
    },
    tag: { en: 'B2B / Startups', ar: 'للشركات الناشئة' },
    titleAr: 'توكيل إداري في الضرائب والتأمينات الاجتماعية والسجل التجاري',
    buildArabicText: ({
      principalName,
      principalId,
      agentName,
      restricted,
      allowReceipt,
    }) =>
      `أقر أنا الموقع أدناه / ${
        principalName || '....................'
      }، بصفتي الممثل القانوني للشركة، وأحمل بطاقة رقم قومي رقم (${
        principalId || '..............'
      })، بأنني قد وكلت الأستاذ / ${
        agentName || '....................'
      }، في تمثيل الشركة أمام مصلحة الضرائب المصرية والهيئة القومية للتأمين الاجتماعي ومكاتب السجل التجاري والغرفة التجارية، وذلك في تقديم الإقرارات والملفات وتجديد البطاقة الضريبية ومستخرج السجل التجاري${
        allowReceipt
          ? '، وله حق التوقيع على النماذج الإدارية واستلام المستخرجات الرسمية'
          : ''
      }.${
        restricted
          ? ' ولا يحق للوكيل إبرام عقود بيع أو قروض أو سحب أموال من حسابات الشركة.'
          : ''
      }`,
    englishBreakdown: [
      'Covers Egyptian Tax Authority, Social Insurance (Ta’meenat), and Commercial Registry.',
      'Ideal for founders delegating recurring monthly compliance to a Khotwa B2B account agent.',
      'Explicitly prohibits signing contracts, loans, or withdrawing company funds.',
    ],
    guardrails: [
      {
        en: 'Protects company bank accounts & prevents unauthorized contracts.',
        ar: 'يحمي الحسابات البنكية للشركة ويمنع توقيع عقود أو قروض.',
      },
      {
        en: 'Covers Tax Authority, Ta’meenat, and Commercial Registry in one document.',
        ar: 'يغطي الضرائب والتأمينات والسجل التجاري في توكيل إداري واحد.',
      },
      {
        en: 'Authorized for Commercial Registry extracts (مستخرج سجل تجاري).',
        ar: 'يتضمن حق استلام المستخرجات الرسمية والإيصالات.',
      },
    ],
  },
];

// ============================================================================
// VERIFIED AGENTS DATA
// ============================================================================

const AGENTS_DATA = [
  {
    id: 'agent_1',
    name: { en: 'Tarek El-Masry', ar: 'طارق المصري' },
    role: {
      en: 'Licensed Gov-Services Specialist',
      ar: 'مندوب خدمات حكومية مرخص',
    },
    licenseId: '#EG-LIC-4821',
    rating: 4.9,
    orders: 342,
    locations: {
      en: ['Cairo', 'New Cairo / New Capital'],
      ar: ['القاهرة', 'القاهرة الجديدة / العاصمة'],
    },
    specialties: [
      'drivers_license',
      'car_registration',
      'criminal_record',
      'national_id',
    ],
    feeDisplay: { en: '350 EGP', ar: '٣٥٠ ج.م' },
    fixerAvg: { en: '600 EGP', ar: '٦٠٠ ج.م' },
    turnaround: { en: '24–48 Hours', ar: '٢٤–٤٨ ساعة' },
    verifiedNote: {
      en: 'Ministry-licensed runner • 99.4% first-visit approval',
      ar: 'مندوب مرخص رسمياً • نسبة قبول ٩٩.٤٪ من أول زيارة',
    },
    initials: 'TM',
    avatarBg: 'bg-[#0B1F3A]',
  },
  {
    id: 'agent_2',
    name: {
      en: 'Al-Nour Legal & Admin Office',
      ar: 'مكتب النور للخدمات القانونية والإدارية',
    },
    role: {
      en: 'Licensed Law & Paperwork Firm',
      ar: 'مكتب محاماة وتخليص إجراءات معتمد',
    },
    licenseId: '#EG-LIC-2190',
    rating: 4.8,
    orders: 618,
    locations: {
      en: ['Giza', 'Alexandria', 'Cairo'],
      ar: ['الجيزة', 'الإسكندرية', 'القاهرة'],
    },
    specialties: [
      'passport_renewal',
      'criminal_record',
      'car_registration',
      'national_id',
    ],
    feeDisplay: { en: '420 EGP', ar: '٤٢٠ ج.م' },
    fixerAvg: { en: '700 EGP', ar: '٧٠٠ ج.م' },
    turnaround: { en: '48 Hours', ar: '٤٨ ساعة' },
    verifiedNote: {
      en: 'Registered Legal Office • Dedicated Passports & Civil Registry desk',
      ar: 'مكتب قانوني مسجل • قسم متخصص للجوازات والسجل المدني',
    },
    initials: 'AN',
    avatarBg: 'bg-emerald-700',
  },
  {
    id: 'agent_3',
    name: { en: 'Nadine Mansour', ar: 'نادين منصور' },
    role: {
      en: 'Expat & Consular Concierge',
      ar: 'مستشارة توثيق قنصلي وخدمات المغتربين',
    },
    licenseId: '#EG-LIC-7743',
    rating: 5.0,
    orders: 189,
    locations: {
      en: ['Cairo / MOFA', 'Worldwide DHL'],
      ar: ['القاهرة / الخارجية', 'شحن DHL دولي'],
    },
    specialties: ['expat_degree', 'passport_renewal', 'criminal_record'],
    feeDisplay: { en: '$65 USD', ar: '٦٥ دولار' },
    fixerAvg: { en: '$115 USD', ar: '١١٥ دولار' },
    turnaround: { en: '3–5 Business Days', ar: '٣–٥ أيام عمل' },
    verifiedNote: {
      en: 'Certified Consular Agent • MOFA + Sworn Translation + DHL Express',
      ar: 'وكيلة توثيق معتمدة • تصديق الخارجية + ترجمة محلفة + DHL',
    },
    initials: 'NM',
    avatarBg: 'bg-amber-600',
  },
];

// ============================================================================
// BRAND LOGO — KHOTWA (خطوة) APPROVED ICON & BILINGUAL HORIZONTAL LOCKUPS
// ============================================================================

const ASSET_BASE = import.meta.env.BASE_URL || './';

function KhotwaLogo({ lang, variant = 'default', className = '' }) {
  // Full horizontal lockup for the main header navbar (EN LTR / AR RTL)
    if (variant === 'lockup') {
    const lockupSrc =
      lang === 'ar'
        ? `${ASSET_BASE}khotwa-lockup-ar.jpeg`
        : `${ASSET_BASE}khotwa-lockup-en.jpeg`;

    return (
      <div className={`flex items-center select-none ${className}`}>
        <img
          src={lockupSrc}
          alt={lang === 'ar' ? 'خطوة' : 'Khotwa'}
          className="h-9 sm:h-10 w-auto object-contain shrink-0 mix-blend-multiply"
          draggable={false}
        />
      </div>
    );
  }

  // Compact icon-only mark (for small buttons, badges, or tight spaces)
  if (variant === 'icon') {
    return (
      <img
        src={`${ASSET_BASE}khotwa-icon.png`}
        alt={lang === 'ar' ? 'خطوة' : 'Khotwa'}
        className={`w-6 h-6 rounded-md object-contain shrink-0 ${className}`}
        draggable={false}
      />
    );
  }

  // Default: icon-only mark paired with the existing bilingual wordmark text
  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      <img
        src={`${ASSET_BASE}khotwa-icon.png`}
        alt={lang === 'ar' ? 'خطوة' : 'Khotwa'}
        width="36"
        height="36"
        className="w-9 h-9 rounded-[10px] object-contain shrink-0 drop-shadow-sm"
        draggable={false}
      />

      <div className="leading-tight">
        <div className="flex items-center gap-1.5">
          <span className="font-extrabold text-base sm:text-lg tracking-tight text-[#0B1F3A]">
            {lang === 'ar' ? 'خطوة' : 'Khotwa'}
          </span>
          <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-md">
            {lang === 'ar' ? 'Khotwa' : 'خطوة'}
          </span>
        </div>
        <p className="text-[10px] text-slate-500 font-medium -mt-0.5 hidden sm:block">
          {tx(
            lang,
            'Step-by-Step Egyptian GovTech',
            'مشوارك الحكومي.. خطوة بخطوة'
          )}
        </p>
      </div>
    </div>
  );
}


// ============================================================================
// STATUS BADGE HELPER FOR LIVE BRANCH PULSE
// ============================================================================

function BranchStatusPill({ status, lang }) {
  if (status === 'down') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-rose-100 text-rose-800 border border-rose-200">
        <span className="w-2 h-2 rounded-full bg-rose-600 animate-pulse" />
        {tx(lang, 'System Down (السيستم واقع)', 'السيستم واقع')}
      </span>
    );
  }
  if (status === 'slow') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-amber-100 text-amber-900 border border-amber-200">
        <span className="w-2 h-2 rounded-full bg-amber-500" />
        {tx(lang, 'Slow / Crowded (زحمة)', 'السيستم تقيل / زحمة')}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-200">
      <span className="w-2 h-2 rounded-full bg-emerald-500" />
      {tx(lang, 'Working Normally (شغال)', 'السيستم شغال')}
    </span>
  );
}

// ============================================================================
// DYNAMIC BILINGUAL ROADMAP BUILDER
// ============================================================================

function buildRoadmapData(
  { procedureId, ageGroup, governorate, urgency },
  branches,
  lang
) {
  const proc =
    WIZARD_PROCEDURES.find((p) => p.id === procedureId) || WIZARD_PROCEDURES[0];
  const isUrgent = urgency === 'urgent';
  const isStudent = ageGroup === 'student_18';

  // Find best matching Live Branch Pulse office
  const matchedBranch =
    branches.find(
      (b) => b.govId === governorate && b.officeType === proc.officeType
    ) ||
    branches.find((b) => b.officeType === proc.officeType) ||
    branches[0];

  const totalCost = proc.baseCost + (isUrgent ? proc.expressExtra : 0);
  const formattedCost =
    proc.currency === 'USD'
      ? tx(lang, `$${totalCost} USD`, `${totalCost} دولار أمريكي`)
      : tx(
          lang,
          `${totalCost.toLocaleString()} EGP`,
          `${totalCost.toLocaleString()} ج.م`
        );

  const onlineSteps = [];
  const offlineSteps = [];

  if (proc.id === 'drivers_license') {
    onlineSteps.push(
      {
        id: 'dl_on_1',
        title: tx(
          lang,
          'Verify account on Digital Egypt (مصر الرقمية)',
          'تفعيل حسابك على منصة مصر الرقمية'
        ),
        detail: tx(
          lang,
          'Link your 14-digit National ID & mobile number.',
          'اربط رقمك القومي (١٤ رقم) برقم موبايل مسجل باسمك.'
        ),
      },
      {
        id: 'dl_on_2',
        title: tx(
          lang,
          'Book Traffic Unit Driving & Medical Test Slot',
          'احجز موعد اختبار القيادة والكشف الطبي بوحدة المرور'
        ),
        detail: tx(
          lang,
          'Skip the morning walk-in queue with a Digital Egypt QR.',
          'تخطَّ طابور الحجز الصباحي باستخدام كود مصر الرقمية.'
        ),
      },
      {
        id: 'dl_on_3',
        title: tx(
          lang,
          'Pre-fill Form 256 Traffic Application via Khotwa',
          'املأ نموذج ٢٥٦ مرور إلكترونياً عبر خطوة'
        ),
        detail: tx(
          lang,
          'Eliminate handwritten form rejections at the window.',
          'تجنب رفض الاستمارة بسبب الكتابة اليدوية.'
        ),
      }
    );
    offlineSteps.push(
      {
        id: 'dl_off_1',
        title: tx(
          lang,
          'Original National ID + 2 Front/Back Photocopies',
          'أصل البطاقة السارية + صورتين (وش وضهر)'
        ),
        detail: tx(
          lang,
          'Must be unexpired and reflect your governorate.',
          'يجب أن تكون سارية وتوضح محافظتك الحالية.'
        ),
      },
      {
        id: 'dl_off_2',
        title: isStudent
          ? tx(
              lang,
              'University Enrollment Letter (إثبات قيد جامعي)',
              'إثبات قيد جامعي مختوم'
            )
          : tx(
              lang,
              'Graduation Certificate / Education Degree',
              'أصل شهادة المؤهل الدراسي + صورة'
            ),
        detail: tx(
          lang,
          'Original stamped sheet required for file.',
          'الأصل المختوم مطلوب لملف الرخصة.'
        ),
      },
      {
        id: 'dl_off_3',
        title: tx(
          lang,
          '4 Photos (4×6 White BG) + On-Site Medical & Driving Test',
          '٤ صور ٤×٦ خلفية بيضاء + كشف الباطنة والنظر واختبار القيادة'
        ),
        detail: tx(
          lang,
          'Medical & vision certificates are issued inside the unit.',
          'شهادتا الباطنة والنظر تستخرجان داخل وحدة المرور.'
        ),
      }
    );
  } else if (proc.id === 'national_id') {
    onlineSteps.push(
      {
        id: 'nid_on_1',
        title: tx(
          lang,
          'Check Renewal Eligibility on Digital Egypt (مصر الرقمية)',
          'التأكد من الأهلية للتجديد عبر مصر الرقمية'
        ),
        detail: tx(
          lang,
          'Online renewal is available if address & job haven’t changed.',
          'التجديد أونلاين متاح لو العنوان والوظيفة لم يتغيرا.'
        ),
      },
      {
        id: 'nid_on_2',
        title: tx(
          lang,
          'Reserve VIP Mall Kiosk Slot (Avoid 50–100 EGP Late Fine)',
          'احجز موعد كشك VIP بالمول (لتجنب غرامة ٥٠–١٠٠ ج.م)'
        ),
        detail: tx(
          lang,
          'Same-day issuance available at CFC, Mall of Arabia, Citystars.',
          'استلام في نفس اليوم بأكشاك كايرو فيستيفال ومول العرب وسيتي ستارز.'
        ),
      }
    );
    offlineSteps.push(
      {
        id: 'nid_off_1',
        title: tx(
          lang,
          'Bring Current/Expiring National ID',
          'أحضر بطاقة الرقم القومي الحالية'
        ),
        detail: tx(
          lang,
          'No photocopies needed at VIP Mall Kiosks.',
          'لا حاجة لصور ضوئية في أكشاك VIP بالمولات.'
        ),
      },
      {
        id: 'nid_off_2',
        title: tx(
          lang,
          'Pay Official VIP / Standard Form Fee via Card/Meeza',
          'سداد رسوم الاستمارة ببطاقة ميزة أو فيزا'
        ),
        detail: isUrgent
          ? tx(
              lang,
              '305 EGP VIP Express — collect within 2–24 hours.',
              '٣٠٥ ج.م فوري VIP — الاستلام خلال ٢–٢٤ ساعة.'
            )
          : tx(
              lang,
              '175 EGP Standard — collect in 7–15 days.',
              '١٧٥ ج.م عادي — الاستلام خلال ٧–١٥ يوم.'
            ),
      }
    );
  } else if (proc.id === 'passport_renewal') {
    onlineSteps.push(
      {
        id: 'pp_on_1',
        title: tx(
          lang,
          'Verify National ID is Unexpired',
          'تأكد من سريان بطاقة الرقم القومي'
        ),
        detail: tx(
          lang,
          'Expired IDs cause immediate rejection at Passports.',
          'البطاقة المنتهية تسبب رفض الطلب فوراً بالجوازات.'
        ),
      },
      {
        id: 'pp_on_2',
        title: tx(
          lang,
          'Pre-Fill Form 29 Passports via Khotwa',
          'جهّز استمارة ٢٩ جوازات إلكترونياً عبر خطوة'
        ),
        detail: tx(
          lang,
          'Matches your English spelling with your old passport.',
          'تضمن تطابق تهجئة اسمك الإنجليزي مع جوازك القديم.'
        ),
      }
    );
    offlineSteps.push(
      {
        id: 'pp_off_1',
        title: tx(
          lang,
          'Old Passport + Valid National ID (plus 2 copies)',
          'أصل الجواز القديم + أصل البطاقة السارية (وصورتين)'
        ),
        detail: tx(
          lang,
          'Old passport is stamped and returned.',
          'يُعاد الجواز القديم بعد إلغائه مع الجديد.'
        ),
      },
      {
        id: 'pp_off_2',
        title: tx(
          lang,
          '4 Biometric Photos (4×6, White Background)',
          '٤ صور بيومترية ٤×٦ خلفية بيضاء'
        ),
        detail: tx(lang, 'No glasses or shadows.', 'بدون نظارة أو ظلال.'),
      },
      {
        id: 'pp_off_3',
        title: isStudent
          ? tx(
              lang,
              'University Enrollment Proof (Exempts 400 EGP Deposit)',
              'إثبات قيد جامعي (يعفيك من ٤٠٠ ج.م ضمان مالي)'
            )
          : tx(
              lang,
              'Military Status Certificate (Males 19–30) / Degree',
              'شهادة التجنيد (للذكور ١٩–٣٠) أو المؤهل'
            ),
        detail: tx(
          lang,
          'Pay official fee via Meeza/Visa at intake.',
          'الدفع الإلكتروني مطلوب عند التقديم.'
        ),
      }
    );
  } else if (proc.id === 'criminal_record') {
    onlineSteps.push(
      {
        id: 'cr_on_1',
        title: tx(
          lang,
          'Order Electronic Feesh on Digital Egypt (مصر الرقمية)',
          'طلب فيش إلكتروني عبر منصة مصر الرقمية'
        ),
        detail: tx(
          lang,
          'Available if you issued a computerized Feesh before.',
          'متاح أونلاين لو سبق لك استخراج فيش مميكن.'
        ),
      },
      {
        id: 'cr_on_2',
        title: tx(
          lang,
          'Pay Official Fee Online (InstaPay / Card)',
          'سداد الرسوم أونلاين عبر إنستا باي أو البطاقة'
        ),
        detail: tx(
          lang,
          'Save your reference number.',
          'احتفظ برقم الطلب الإلكتروني.'
        ),
      }
    );
    offlineSteps.push(
      {
        id: 'cr_off_1',
        title: tx(
          lang,
          'Visit Civil Registry / VIP Mall Kiosk with Original ID',
          'زيارة السجل المدني أو كشك VIP بأصل البطاقة'
        ),
        detail: tx(
          lang,
          'Digital fingerprint scan takes 5 minutes.',
          'البصمة الرقمية تستغرق ٥ دقائق فقط.'
        ),
      },
      {
        id: 'cr_off_2',
        title: tx(
          lang,
          'Confirm Exact Receiving Entity Name (الجهة الموجه إليها)',
          'تأكيد اسم الجهة الموجه إليها الفيش بدقة'
        ),
        detail: tx(
          lang,
          'Valid for 3 months for one entity only.',
          'صالح ٣ شهور لجهة واحدة فقط.'
        ),
      }
    );
  } else if (proc.id === 'car_registration') {
    onlineSteps.push(
      {
        id: 'car_on_1',
        title: tx(
          lang,
          'Pay Traffic Violations on Digital Egypt (شهادة براءة ذمة)',
          'سداد المخالفات واستخراج شهادة براءة الذمة عبر مصر الرقمية'
        ),
        detail: tx(
          lang,
          'Required before entering the Traffic Unit.',
          'شرط أساسي قبل دخول وحدة المرور.'
        ),
      },
      {
        id: 'car_on_2',
        title: tx(
          lang,
          'Issue Compulsory Auto Insurance Online',
          'استخراج التأمين الإجباري للسيارة أونلاين'
        ),
        detail: tx(
          lang,
          'Links automatically to Traffic Unit database.',
          'يُربط تلقائياً بقاعدة بيانات المرور.'
        ),
      }
    );
    offlineSteps.push(
      {
        id: 'car_off_1',
        title: tx(
          lang,
          'Current Car License + Original ID + Safety Kit',
          'الرخصة الحالية + البطاقة + طفاية الحريق وشنطة الأمان'
        ),
        detail: tx(
          lang,
          'Valid fire extinguisher & triangle are mandatory.',
          'طفاية حريق سارية ومثلث عاكس شرط للفحص.'
        ),
      },
      {
        id: 'car_off_2',
        title: tx(
          lang,
          'Technical Inspection & RFID Sticker (الملصق الإلكتروني)',
          'الفحص الفني والتأكد من الملصق الإلكتروني'
        ),
        detail: tx(
          lang,
          'Pay annual road tax via Meeza/Visa and collect card.',
          'سدد الضريبة السنوية بالبطاقة واستلم الرخصة.'
        ),
      }
    );
  } else {
    onlineSteps.push(
      {
        id: 'ex_on_1',
        title: tx(
          lang,
          'Upload Graduation Certificate & Passport Scan',
          'ارفع نسخة واضحة من شهادة التخرج وجواز السفر'
        ),
        detail: tx(
          lang,
          'Khotwa AI verifies university seal & MOFA eligibility.',
          'يقوم خطوة AI بفحص ختم الجامعة وصلاحية التوثيق.'
        ),
      },
      {
        id: 'ex_on_2',
        title: tx(
          lang,
          'Generate Exact Expat Tawkeel & Digital Authorization',
          'جهّز صيغة توكيل المغتربين والتفويض الرقمي'
        ),
        detail: tx(
          lang,
          'Authorizes our licensed Cairo agent at University & MOFA.',
          'يفوض مندوبنا بالقاهرة لإنهاء ختم الجامعة والخارجية.'
        ),
      }
    );
    offlineSteps.push({
      id: 'ex_off_1',
      title: tx(
        lang,
        'Zero In-Person Trips — Executed by Cairo Consular Agent',
        'صفر مشاوير — يُنفذ بالكامل عبر مندوبنا القنصلي بالقاهرة'
      ),
      detail: tx(
        lang,
        'University stamp → MOFA stamp → Sworn Translation → DHL.',
        'ختم الجامعة ← تصديق الخارجية ← ترجمة محلفة ← DHL.'
      ),
    });
  }

  return {
    proc,
    matchedBranch,
    formattedCost,
    estimatedTime: isUrgent ? proc.expressTime[lang] : proc.standardTime[lang],
    onlineSteps,
    offlineSteps,
  };
}

// ============================================================================
// BILINGUAL AI ASSISTANT ENGINE — KHOTWA AI (خطوة AI)
// ============================================================================

function generateAIResponse(query, langMode) {
  const q = query.toLowerCase();
  const isArabicInput = /[\u0600-\u06FF]/.test(query);
  const respondArabic = isArabicInput || langMode === 'ar';

  if (
    q.includes('abbasiya') ||
    q.includes('system') ||
    q.includes('السيستم') ||
    q.includes('العباسية') ||
    q.includes('tawkeel') ||
    q.includes('توكيل')
  ) {
    if (q.includes('tawkeel') || q.includes('توكيل')) {
      return respondArabic
        ? {
            isArabic: true,
            text: 'لعمل توكيل تجديد رخصة سيارة آمن في الشهر العقاري، لازم تكتب صراحةً: "دون حق البيع للنفس أو للغير" وتضيف "حق التوقيع والاستلام" عشان المرور مايرفضوش. ✅ افتح تبويب "صيغة التوكيل" فوق وهنجهزلك الصيغة القانونية جاهزة للنسخ في ثانية!',
          }
        : {
            isArabic: false,
            text: 'For a safe Car License Renewal Tawkeel at الشهر العقاري, you MUST include "دون حق البيع للنفس أو للغير" (excluding sale rights) AND "حق التوقيع والاستلام" (signing & receipt rights). ✅ Open our "Tawkeel" tab above to generate the exact notarization-ready Arabic phrasing!',
          };
    }
    return respondArabic
      ? {
          isArabic: true,
          text: '⚠️ تنبيه نبض المصالح المباشر: مجمع الجوازات بالعباسية مُبلّغ عنه حالياً إن "السيستم واقع" منذ ١٢ دقيقة في شبابيك البصمة! الأفضل تستنى أو تروح مكتب جوازات الشيخ زايد (شغال — انتظار ٢٢ دقيقة). تقدر تتابع كل الفروع من "نبض المصالح" في الرئيسية.',
        }
      : {
          isArabic: false,
          text: '⚠️ Live Branch Pulse Alert: Abbasiya Passports HQ is currently reporting "System Down (السيستم واقع)" as of 12 mins ago! We recommend waiting or visiting Sheikh Zayed Passports (Working — ~22 min wait). Check the Live Branch Pulse monitor for real-time updates.',
        };
  }

  if (
    (q.includes('passport') && (q.includes('expired') || q.includes('id'))) ||
    (q.includes('جواز') && (q.includes('بطاقة') || q.includes('منتهية')))
  ) {
    return respondArabic
      ? {
          isArabic: true,
          text: 'لأ، للأسف مش هينفع تجدد جواز السفر لو بطاقتك الشخصية منتهية — مكتب الجوازات بيرفض الطلب فوراً! ✅ الخطوة الأسرع: جدد البطاقة الأول من أقرب كشك VIP في المولات (زي كايرو فيستيفال) وبتستلمها في نفس اليوم، وبعدها تروح الجوازات.',
        }
      : {
          isArabic: false,
          text: 'No — Passports (الجوازات) strictly rejects applications if your National ID is expired. ✅ Fastest fix: Renew your National ID first at a VIP Mall Kiosk (e.g., Cairo Festival City — ~10 min wait right now!) for same-day issuance, then head to Passports.',
        };
  }

  if (
    q.includes('١٨') ||
    q.includes('18') ||
    q.includes('رخصة') ||
    (q.includes('driver') && q.includes('student'))
  ) {
    return respondArabic
      ? {
          isArabic: true,
          text: 'أيوه طبعاً ينفع! 🎉 طالما تميت ١٨ سنة تقدر تطلع رخصة قيادة خاصة حتى لو لسه طالب. هتحتاج "إثبات قيد جامعي" مختوم، بطاقتك السارية، ٤ صور ٤×٦، وكشف الباطنة والنظر جوه وحدة المرور. تقدر تحجز ميعادك على مصر الرقمية وتخلصها في مشوار واحد!',
        }
      : {
          isArabic: false,
          text: 'Yes, 100%! Once you turn 18, you are legally eligible for a private Egyptian driver’s license even as a student. Bring a stamped University Enrollment Letter (إثبات قيد جامعي), valid National ID, 4 white-BG photos, and complete the on-site medical check.',
        };
  }

  if (
    q.includes('degree') ||
    q.includes('abroad') ||
    q.includes('mofa') ||
    q.includes('شهادة') ||
    q.includes('الخارجية')
  ) {
    return respondArabic
      ? {
          isArabic: true,
          text: 'لتوثيق شهادتك الجامعية وأنت بره مصر: ١) ختم الجامعة/المجلس الأعلى. ٢) تصديق وزارة الخارجية (MOFA). ٣) ترجمة معتمدة. عبر باقة المغتربين في خطوة ($149 شامل كل حاجة)، مندوبنا المرخص بيخلصها ويشحنها لك بـ DHL في ٣–٥ أيام عمل!',
        }
      : {
          isArabic: false,
          text: 'To authenticate your Egyptian degree from abroad: (1) University / Supreme Council stamp, (2) MOFA legalization, and (3) sworn translation. With Khotwa’s Expat Package ($149 USD all-in), our licensed Cairo agent handles everything and ships via DHL Express in 3–5 business days.',
        };
  }

  return respondArabic
    ? {
        isArabic: true,
        text: 'أهلاً بيك في خطوة! 🇪🇬 أقدر أساعدك في رخصة القيادة، جواز السفر، الفيش، حالة السيستم في المصالح (نبض المصالح)، صياغة التوكيلات، أو تجديد أوراقك قبل الغرامة. اسألني أي سؤال!',
      }
    : {
        isArabic: false,
        text: 'Welcome to Khotwa! I can help with Egyptian Driver’s Licenses, Passports, National IDs, Live Branch Status ("السيستم واقع"), Exact Tawkeel wording, and Expat/SME compliance. Ask any question!',
      };
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // GLOBAL LANGUAGE STATE ('en' | 'ar')
  const [lang, setLang] = useState('en');
  const isRTL = lang === 'ar';

  // Navigation State ('home' | 'wizard' | 'vault' | 'precheck' | 'tawkeel' | 'marketplace' | 'b2b')
  const [activeTab, setActiveTab] = useState('home');
  const [selectedSegment, setSelectedSegment] = useState('students');
  const [toastMessage, setToastMessage] = useState(null);

  // Feature 1: Smart Wizard State
  const [wizardStep, setWizardStep] = useState(1);
  const [wizardData, setWizardData] = useState({
    procedureId: 'drivers_license',
    ageGroup: 'student_18',
    governorate: 'new_cairo',
    urgency: 'standard',
  });
  const [checkedItems, setCheckedItems] = useState({});

  // NEW FEATURE 3: Smart Expiry & Renewal Vault State
  const [vaultDocs, setVaultDocs] = useState(INITIAL_VAULT_DOCS);
  const [showAddDocModal, setShowAddDocModal] = useState(false);
  const [newDocForm, setNewDocForm] = useState({
    type: 'national_id',
    label: '',
    expiryDate: '2027-01-15',
  });

  // NEW FEATURE 4: Live Branch Pulse State
  const [branches, setBranches] = useState(INITIAL_BRANCHES);
  const [showBranchModal, setShowBranchModal] = useState(false);
  const [branchGovFilter, setBranchGovFilter] = useState('all');
  const [branchTypeFilter, setBranchTypeFilter] = useState('all');
  const [reportingBranchId, setReportingBranchId] = useState(null);
  const [reportDraft, setReportDraft] = useState({
    status: 'working',
    waitMins: '~15 mins',
    posStatus: 'working',
  });

  // NEW FEATURE 5: Exact Tawkeel Generator State
  const [tawkeelScopeId, setTawkeelScopeId] = useState('car_traffic');
  const [tawkeelForm, setTawkeelForm] = useState({
    principalName: 'يوسف سامي الجمل',
    principalId: '30605140102845',
    agentName: 'طارق المصري (مندوب خطوة المعتمد #EG-LIC-4821)',
    restricted: true,
    allowReceipt: true,
  });
  const [copiedTawkeel, setCopiedTawkeel] = useState(false);
  const [showTawkeelPrintModal, setShowTawkeelPrintModal] = useState(false);

  // Feature 6: AI Pre-Check & Auto-Form State
  const [scanState, setScanState] = useState('idle');
  const [scanProgressStep, setScanProgressStep] = useState(0);
  const [scannedSampleType, setScannedSampleType] = useState(null);
  const [scannedCustomName, setScannedCustomName] = useState(null);
  const [formFields, setFormFields] = useState({
    fullName: '',
    nationalId: '',
    governorate: 'new_cairo',
    procedure: 'drivers_license',
    phone: '',
  });
  const [showPdfModal, setShowPdfModal] = useState(false);
  const [pdfPaid, setPdfPaid] = useState(false);

  // Feature 7: Bilingual AI Assistant State
  const [chatOpen, setChatOpen] = useState(false);
  const [chatLang, setChatLang] = useState('en');
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      isArabic: false,
      isGreeting: true,
      text: 'Ahlan! 👋 I’m Khotwa AI. Ask me any tricky Egyptian paperwork question, check if a branch system is down, or get exact Tawkeel phrasing.',
    },
  ]);
  const chatEndRef = useRef(null);

  // Feature 8: Agent Marketplace & Live Order Tracker State
  const [marketFilter, setMarketFilter] = useState('all');
  const [bookingAgentId, setBookingAgentId] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('instapay');
  const [activeOrder, setActiveOrder] = useState(null);
  const [selectedExpatPkgIndex, setSelectedExpatPkgIndex] = useState(null);

  // NEW: Office Day Pocket Card & Escrow Receipt Verification Modals State
  const [showPocketCardModal, setShowPocketCardModal] = useState(false);
  const [copiedPocketCard, setCopiedPocketCard] = useState(false);
  const [showReceiptModal, setShowReceiptModal] = useState(false);

  // NEW: Tools Dropdown, Mobile Menu & Hero Smart Search State
  const [toolsMenuOpen, setToolsMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroSearch, setHeroSearch] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const toolsDropdownRef = useRef(null);
  const searchBoxRef = useRef(null);

  // Close Tools dropdown & Hero search dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        toolsDropdownRef.current &&
        !toolsDropdownRef.current.contains(e.target)
      ) {
        setToolsMenuOpen(false);
      }
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setChatLang(lang);
    setMessages((prev) =>
      prev.map((m) =>
        m.isGreeting
          ? {
              ...m,
              isArabic: lang === 'ar',
              text:
                lang === 'ar'
                  ? 'أهلاً بيك! 👋 أنا خطوة AI. اسألني أي سؤال عن الإجراءات الحكومية، حالة السيستم في الفروع، أو صيغة التوكيل الصح.'
                  : 'Ahlan! 👋 I’m Khotwa AI. Ask me any tricky Egyptian paperwork question, check if a branch system is down, or get exact Tawkeel phrasing.',
            }
          : m
      )
    );
  }, [lang]);

  useEffect(() => {
    if (chatOpen && chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, chatOpen]);

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  const handleGoHome = () => {
    setActiveTab('home');
    setWizardStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoWizard = () => {
    setActiveTab('wizard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Seamless jump from Vault "Start Renewal ->" straight to generated Roadmap!
  const handleStartRenewalFromVault = (procedureId) => {
    setWizardData((prev) => ({
      ...prev,
      procedureId,
      urgency: 'urgent',
    }));
    setWizardStep(5); // Jump straight to personalized Roadmap Dashboard
    setActiveTab('wizard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    triggerToast(
      tx(
        lang,
        'Renewal Roadmap generated from your Vault!',
        'تم إنشاء خطة التجديد مباشرةً من محفظة مستنداتك!'
      )
    );
  };

  const handleSegmentProcedureClick = (proc) => {
    if (proc.isB2BJump) {
      setActiveTab('b2b');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setWizardData((prev) => ({
      ...prev,
      procedureId: proc.id,
      ageGroup: proc.defaultProfile?.ageGroup || prev.ageGroup,
      governorate: proc.id === 'expat_degree' ? 'outside' : prev.governorate,
    }));
    setWizardStep(2);
    setActiveTab('wizard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleChecklistItem = (itemId) => {
    setCheckedItems((prev) => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  // Vault: Add new document dynamically
  const handleAddVaultDoc = (e) => {
    e.preventDefault();
    const today = new Date('2026-12-05T00:00:00');
    const exp = new Date(newDocForm.expiryDate + 'T00:00:00');
    const diffDays = Math.max(
      1,
      Math.round((exp - today) / (1000 * 60 * 60 * 24))
    );

    const typeMeta = {
      national_id: {
        en: 'National ID (بطاقة الرقم القومي)',
        ar: 'بطاقة الرقم القومي',
        proc: 'national_id',
        fine: 100,
      },
      passport_renewal: {
        en: 'Egyptian Passport (جواز السفر)',
        ar: 'جواز السفر المصري',
        proc: 'passport_renewal',
        fine: 0,
      },
      car_registration: {
        en: 'Car License (رخصة السيارة)',
        ar: 'رخصة السيارة',
        proc: 'car_registration',
        fine: 350,
      },
      drivers_license: {
        en: "Driver's License (رخصة القيادة)",
        ar: 'رخصة القيادة',
        proc: 'drivers_license',
        fine: 150,
      },
      commercial_registry: {
        en: 'Commercial Registry (السجل التجاري)',
        ar: 'السجل التجاري',
        proc: 'car_registration',
        fine: 500,
      },
      military_permit: {
        en: 'Military Travel Permit (تصريح السفر)',
        ar: 'تصريح السفر للتجنيد',
        proc: 'passport_renewal',
        fine: 0,
      },
    }[newDocForm.type];

    const newEntry = {
      id: `doc_${Date.now()}`,
      type: newDocForm.type,
      procedureId: typeMeta.proc,
      label: {
        en: newDocForm.label.trim() || typeMeta.en,
        ar: newDocForm.label.trim() || typeMeta.ar,
      },
      daysLeft: diffDays,
      expiryDate: newDocForm.expiryDate,
      fineWarning: {
        en:
          diffDays <= 30
            ? 'Urgent renewal window — renew now to avoid late penalties!'
            : 'Monitored by Khotwa — 60-day & 14-day alerts active.',
        ar:
          diffDays <= 30
            ? 'موعد تجديد عاجل — جدّد الآن لتجنب غرامة التأخير!'
            : 'تحت المتابعة في خطوة — تنبيهات ٦٠ و١٤ يوماً مفعّلة.',
      },
      finePotentialEGP: typeMeta.fine,
      reminderOn: true,
    };

    setVaultDocs((prev) => [newEntry, ...prev]);
    setShowAddDocModal(false);
    setNewDocForm({ type: 'national_id', label: '', expiryDate: '2027-01-15' });
    triggerToast(
      tx(
        lang,
        'Document added to your Expiry Vault!',
        'تمت إضافة المستند إلى محفظتك بنجاح!'
      )
    );
  };

  // Live Branch Pulse: Submit user live report
  const handleSubmitBranchReport = (branchId) => {
    setBranches((prev) =>
      prev.map((b) =>
        b.id === branchId
          ? {
              ...b,
              status: reportDraft.status,
              waitMins:
                reportDraft.status === 'down'
                  ? {
                      en: 'Paused (System Down)',
                      ar: 'متوقف مؤقتاً (السيستم واقع)',
                    }
                  : { en: reportDraft.waitMins, ar: reportDraft.waitMins },
              posStatus: reportDraft.posStatus,
              updatedText: {
                en: 'Just now (Updated by you)',
                ar: 'الآن (مُحدّث بواسطتك)',
              },
              reporters: b.reporters + 1,
              alertNote:
                reportDraft.status === 'down'
                  ? {
                      en: 'Live user report: System currently down. Check back before heading out.',
                      ar: 'بلاغ مباشر الآن: السيستم واقع حالياً. تابع التحديث قبل النزول.',
                    }
                  : {
                      en: 'Live user report verified just now.',
                      ar: 'تم تحديث حالة الفرع مباشرةً بواسطتك الآن.',
                    },
            }
          : b
      )
    );
    setReportingBranchId(null);
    triggerToast(
      tx(
        lang,
        'Thanks! Live Branch Pulse updated for all users.',
        'شكراً لك! تم تحديث نبض الفرع لجميع المستخدمين فوراً.'
      )
    );
  };

  // Document Pre-Check Scanner
  const runDocumentScan = (sampleType, customFileName = null) => {
    setScanState('scanning');
    setScanProgressStep(1);
    setScannedSampleType(sampleType);
    setScannedCustomName(customFileName);

    setTimeout(() => setScanProgressStep(2), 500);
    setTimeout(() => setScanProgressStep(3), 1000);
    setTimeout(() => setScanState('done'), 1500);
  };

  const getScanResult = () => {
    if (!scannedSampleType) return null;
    if (scannedSampleType === 'national_id') {
      return {
        fileName: scannedCustomName || 'Sample_Egyptian_National_ID.jpg',
        docType: tx(
          lang,
          'Egyptian National ID (بطاقة الرقم القومي)',
          'بطاقة الرقم القومي المصرية'
        ),
        confidence: '98.4%',
        passed: [
          tx(
            lang,
            'Photo clarity, DPI & lighting passed (no glare detected)',
            'وضوح الصورة والإضاءة ممتازة (بدون انعكاس ضوئي)'
          ),
          tx(
            lang,
            '14-digit National ID OCR matched applicant profile',
            'تمت مطابقة الرقم القومي (١٤ رقم) بنجاح'
          ),
        ],
        alert: tx(
          lang,
          'Rejection Alert: Missing back-side photocopy & Ministry stamp — would cause on-site rejection! Fix before going.',
          'تنبيه رفض محتمل: ناقص صورة ضهر البطاقة وختم الجهة — سيؤدي للرفض الفوري في الشباك! جهزهم قبل النزول.'
        ),
      };
    }
    if (scannedSampleType === 'birth_cert') {
      return {
        fileName: scannedCustomName || 'Sample_Birth_Certificate_Momekan.pdf',
        docType: tx(
          lang,
          'Computerized Birth Certificate (شهادة ميلاد مميكنة)',
          'شهادة ميلاد كمبيوتر مميكنة'
        ),
        confidence: '96.7%',
        passed: [
          tx(
            lang,
            'Official computerized Civil Registry barcode verified',
            'تم التحقق من الباركود الرسمي للسجل المدني'
          ),
          tx(
            lang,
            'Full Arabic name matches National ID',
            'الاسم الرباعي مطابق لبطاقة الرقم القومي'
          ),
        ],
        alert: tx(
          lang,
          'Rejection Alert: Issued more than 3 months ago / missing MOFA stamp — would cause on-site rejection!',
          'تنبيه رفض محتمل: مضى على الإصدار أكثر من ٣ شهور أو ناقص تصديق الخارجية — سيؤدي للرفض!'
        ),
      };
    }
    return {
      fileName: scannedCustomName || 'University_Enrollment_Letter_2026.pdf',
      docType: tx(
        lang,
        'University Enrollment Proof (إثبات قيد جامعي)',
        'شهادة إثبات قيد جامعي'
      ),
      confidence: '97.2%',
      passed: [
        tx(
          lang,
          'Official Eagle Seal (ختم النسر) detected & legible',
          'تم التحقق من وجود ووضوح ختم النسر الرسمي'
        ),
        tx(
          lang,
          'Academic year 2026/2027 active enrollment verified',
          'تم تأكيد القيد النشط للعام الدراسي ٢٠٢٦/٢٠٢٧'
        ),
      ],
      alert: tx(
        lang,
        'Advisory: Valid for 18th Birthday Driver’s License & Passport Exemption. Bring original stamped sheet.',
        'ملاحظة: صالحة لرخصة القيادة (+١٨) والإعفاء من الضمان المالي للجواز. أحضر الأصل المختوم.'
      ),
    };
  };

  const handleFillDemoForm = () => {
    setFormFields({
      fullName: tx(lang, 'Youssef Samy El-Gamal', 'يوسف سامي الجمل'),
      nationalId: '30605140102845',
      governorate: 'new_cairo',
      procedure: 'drivers_license',
      phone: '01024891103',
    });
    triggerToast(
      tx(
        lang,
        'Demo applicant profile loaded!',
        'تم تحميل بيانات تجريبية بنجاح!'
      )
    );
  };

  const handleSendChat = (overrideText = null) => {
    const text = (overrideText ?? chatInput).trim();
    if (!text) return;
    const userIsArabic = /[\u0600-\u06FF]/.test(text);
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), sender: 'user', isArabic: userIsArabic, text },
    ]);
    if (!overrideText) setChatInput('');
    setIsTyping(true);

    setTimeout(() => {
      const reply = generateAIResponse(text, chatLang);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          isArabic: reply.isArabic,
          text: reply.text,
        },
      ]);
      setIsTyping(false);
    }, 500);
  };

  const bookingAgent = AGENTS_DATA.find((a) => a.id === bookingAgentId) || null;

  const handleConfirmBooking = () => {
    if (!bookingAgent) return;
    setActiveOrder({
      id: `KHW-2026-${Math.floor(1000 + Math.random() * 8999)}`,
      agentId: bookingAgent.id,
      procedureId: wizardData.procedureId,
      stage: 0,
      method: paymentMethod,
      escrowStatus: 'locked', // 'locked' | 'released' | 'frozen'
      releasedAt: null,
      receiptSerial: 'GOV-EG-2026-884920',
    });
    setBookingAgentId(null);
    triggerToast(
      tx(
        lang,
        'Escrow payment confirmed! Live Order Tracker activated.',
        'تم تأكيد الدفع بالضمان! تم تفعيل متتبع الطلب المباشر.'
      )
    );
  };

  // 1-Click Demo Order Loader for Judges (Escrow Receipt Verification ready at Stage 3)
  const handleLoadEscrowDemoOrder = () => {
    setActiveOrder({
      id: 'KHW-2026-4912',
      agentId: 'agent_1',
      procedureId: 'car_registration',
      stage: 2, // Stage 3 (0-indexed): Submitted at Office & Receipt Uploaded
      method: 'instapay',
      escrowStatus: 'locked',
      releasedAt: null,
      receiptSerial: 'GOV-EG-2026-884920',
    });
    triggerToast(
      tx(
        lang,
        'Active Escrow Demo Order loaded! Inspect the stamped receipt below.',
        'تم تحميل طلب تجريبي نشط بالضمان! يمكنك فحص الإيصال المختوم الآن.'
      )
    );
  };

  const handleReleaseEscrow = () => {
    const nowTime = new Date().toLocaleTimeString(
      lang === 'ar' ? 'ar-EG' : 'en-US',
      {
        hour: '2-digit',
        minute: '2-digit',
      }
    );
    setActiveOrder((prev) =>
      prev
        ? {
            ...prev,
            stage: 3,
            escrowStatus: 'released',
            releasedAt: nowTime,
          }
        : null
    );
    setShowReceiptModal(false);
    triggerToast(
      tx(
        lang,
        'Receipt verified! Escrow payment released to agent.',
        'تم التحقق من الإيصال وتحرير المبلغ للمندوب بنجاح!'
      )
    );
  };

  const handleFreezeEscrow = () => {
    setActiveOrder((prev) =>
      prev
        ? {
            ...prev,
            escrowStatus: 'frozen',
          }
        : null
    );
    setShowReceiptModal(false);
    triggerToast(
      tx(
        lang,
        'Escrow frozen — Khotwa Dispute Support notified immediately.',
        'تم تجميد المبلغ بالضمان وإبلاغ فريق الدعم الفني فوراً.'
      )
    );
  };

  // Computed values
  const roadmap = buildRoadmapData(wizardData, branches, lang);
  const pocketCard =
    POCKET_CARD_CONFIG[wizardData.procedureId] ||
    POCKET_CARD_CONFIG.drivers_license;
  const allRoadmapItems = [...roadmap.onlineSteps, ...roadmap.offlineSteps];
  const completedCount = allRoadmapItems.filter(
    (item) => checkedItems[item.id]
  ).length;
  const completionPct = Math.round(
    (completedCount / allRoadmapItems.length) * 100
  );
  const urgentVaultCount = vaultDocs.filter((d) => d.daysLeft <= 30).length;
  const totalFinesAvoided = vaultDocs.reduce(
    (acc, d) => acc + (d.finePotentialEGP || 0),
    0
  );
  const activeTawkeelScope =
    TAWKEEL_SCOPES.find((t) => t.id === tawkeelScopeId) || TAWKEEL_SCOPES[0];
  const generatedTawkeelText = activeTawkeelScope.buildArabicText(tawkeelForm);
  const filteredBranches = branches.filter(
    (b) =>
      (branchGovFilter === 'all' || b.govId === branchGovFilter) &&
      (branchTypeFilter === 'all' || b.officeType === branchTypeFilter)
  );
  const filteredAgents =
    marketFilter === 'all'
      ? AGENTS_DATA
      : AGENTS_DATA.filter((a) => a.specialties.includes(marketFilter));
  const activeSegmentObj =
    SEGMENTS.find((s) => s.id === selectedSegment) || SEGMENTS[0];
  const scanResult = getScanResult();

  const ForwardArrow = isRTL ? ArrowLeft : ArrowRight;
  const BackArrow = isRTL ? ArrowRight : ArrowLeft;
  const activeOrderAgent = activeOrder
    ? AGENTS_DATA.find((a) => a.id === activeOrder.agentId)
    : null;
  const activeOrderProc = activeOrder
    ? WIZARD_PROCEDURES.find((p) => p.id === activeOrder.procedureId)
    : null;

  const EXPAT_PACKAGES = [
    {
      name: tx(
        lang,
        'Document Extraction + MOFA Stamp',
        'استخراج مستند رسمي + تصديق الخارجية'
      ),
      price: tx(lang, '$89 USD', '٨٩ دولار'),
      desc: tx(
        lang,
        'Birth certificates, marriage certificates, or computerized Feesh.',
        'شهادات الميلاد المميكنة، قسائم الزواج، أو الفيش.'
      ),
      features: [
        tx(
          lang,
          'Official Civil Registry extraction',
          'استخراج رسمي من السجل المدني'
        ),
        tx(
          lang,
          'Ministry of Foreign Affairs (MOFA) stamp',
          'تصديق مكتب وزارة الخارجية المصرية'
        ),
        tx(
          lang,
          'High-res scanned copy sent immediately',
          'إرسال نسخة مسحوبة ضوئياً عالية الجودة فوراً'
        ),
      ],
    },
    {
      name: tx(
        lang,
        'Degree Auth + Translation + DHL',
        'توثيق شهادة التخرج + ترجمة + شحن DHL'
      ),
      price: tx(lang, '$149 USD', '١٤٩ دولار'),
      popular: true,
      desc: tx(
        lang,
        '#1 choice for Egyptians applying for jobs or Master’s abroad.',
        'الباقة رقم ١ للمصريين المتقدمين للعمل أو الدراسات العليا بالخارج.'
      ),
      features: [
        tx(
          lang,
          'University & MOFA consular authentication',
          'ختم الجامعة وتصديق وزارة الخارجية'
        ),
        tx(
          lang,
          'Sworn certified translation (EN/DE/FR)',
          'ترجمة محلفة معتمدة (إنجليزي / ألماني / فرنسي)'
        ),
        tx(
          lang,
          'Insured DHL Express worldwide shipping (3–5 days)',
          'شحن DHL سريع ومؤمّن لكل دول العالم (٣–٥ أيام)'
        ),
      ],
    },
    {
      name: tx(
        lang,
        'Full Family Civil Bundle',
        'باقة الأوراق العائلية المتكاملة'
      ),
      price: tx(lang, '$229 USD', '٢٢٩ دولار'),
      desc: tx(
        lang,
        'Up to 4 family documents extracted, authenticated, and shipped.',
        'حتى ٤ مستندات عائلية تُستخرج وتُوثق وتُشحن معاً.'
      ),
      features: [
        tx(
          lang,
          'Up to 4 civil/academic documents',
          'حتى ٤ مستندات مدنية أو جامعية'
        ),
        tx(
          lang,
          'Priority MOFA + Embassy guidance',
          'أولوية تصديق الخارجية + إرشاد السفارات'
        ),
        tx(
          lang,
          'Dedicated WhatsApp concierge + DHL Express',
          'مندوب واتساب مخصص + شحن DHL سريع'
        ),
      ],
    },
  ];
  const selectedExpatPkg =
    selectedExpatPkgIndex !== null
      ? EXPAT_PACKAGES[selectedExpatPkgIndex]
      : null;

  const hasDownBranch = branches.some((b) => b.status === 'down');
  const isToolTabActive =
    activeTab === 'precheck' || activeTab === 'tawkeel' || showBranchModal;

  // Bilingual Tools Dropdown Items
  const TOOLS_ITEMS = [
    {
      id: 'precheck',
      title: tx(lang, 'AI Document Pre-Check', 'فحص الأوراق بالذكاء الاصطناعي'),
      desc: tx(
        lang,
        'Scan IDs & auto-fill official government PDF forms',
        'افحص أوراقك واملأ الاستمارات الرسمية تلقائياً'
      ),
      icon: FileCheck2,
      active: activeTab === 'precheck',
      onClick: () => {
        setActiveTab('precheck');
        setToolsMenuOpen(false);
        setMobileMenuOpen(false);
      },
    },
    {
      id: 'branch_pulse',
      title: tx(lang, 'Live Branch Pulse', 'نبض المصالح المباشر'),
      desc: tx(
        lang,
        'Check wait times & “System Down” alerts before going',
        'اعرف وقت الانتظار وحالة "السيستم واقع" قبل النزول'
      ),
      icon: Radio,
      liveDot: hasDownBranch ? 'down' : 'working',
      active: showBranchModal,
      onClick: () => {
        setShowBranchModal(true);
        setToolsMenuOpen(false);
        setMobileMenuOpen(false);
      },
    },
    {
      id: 'tawkeel',
      title: tx(lang, 'Exact Tawkeel Generator', 'مولّد صيغة التوكيل'),
      desc: tx(
        lang,
        'Notarization-ready الشهر العقاري Arabic legal phrasing',
        'صيغة قانونية معتمدة للشهر العقاري تمنع الرفض والبيع'
      ),
      icon: Scale,
      active: activeTab === 'tawkeel',
      onClick: () => {
        setActiveTab('tawkeel');
        setToolsMenuOpen(false);
        setMobileMenuOpen(false);
      },
    },
  ];

  // Bilingual Hero Smart Search Index (Procedures + Tools)
  const SEARCH_ITEMS = [
    {
      id: 'proc_dl',
      group: 'procedure',
      procedureId: 'drivers_license',
      title: tx(
        lang,
        "18th Birthday Driver's License",
        'رخصة قيادة خاصة (أول مرة ١٨ سنة)'
      ),
      subtitle: tx(
        lang,
        'Traffic Unit / المرور • 1,450 EGP',
        'وحدة المرور • ١,٤٥٠ ج.م'
      ),
      keywords: 'driver license driving 18 traffic رخصة قيادة مرور ١٨ طالب',
    },
    {
      id: 'proc_nid',
      group: 'procedure',
      procedureId: 'national_id',
      title: tx(
        lang,
        'National ID Renewal (VIP / Standard)',
        'تجديد بطاقة الرقم القومي (فوري / عادي)'
      ),
      subtitle: tx(
        lang,
        'Civil Registry / السجل المدني • 175–305 EGP',
        'السجل المدني • ١٧٥–٣٠٥ ج.م'
      ),
      keywords: 'national id card renewal بطاقة رقم قومي تجديد سجل مدني',
    },
    {
      id: 'proc_pp',
      group: 'procedure',
      procedureId: 'passport_renewal',
      title: tx(lang, 'Passport Renewal', 'تجديد جواز السفر المميكن'),
      subtitle: tx(
        lang,
        'Passports Admin / الجوازات • 1,110 EGP',
        'مصلحة الجوازات • ١,١١٠ ج.م'
      ),
      keywords: 'passport travel renewal جواز سفر تجديد الجوازات',
    },
    {
      id: 'proc_feesh',
      group: 'procedure',
      procedureId: 'criminal_record',
      title: tx(
        lang,
        'Criminal Record (Feesh & Tashbeeh)',
        'صحيفة الحالة الجنائية (فيش وتشبيه)'
      ),
      subtitle: tx(
        lang,
        'Civil Registry / السجل المدني • 120 EGP',
        'السجل المدني • ١٢٠ ج.م'
      ),
      keywords: 'feesh tashbeeh criminal record فيش وتشبيه صحيفة حالة جنائية',
    },
    {
      id: 'proc_car',
      group: 'procedure',
      procedureId: 'car_registration',
      title: tx(
        lang,
        'Car Registration & License Renewal',
        'تجديد رخصة السيارة والملصق الإلكتروني'
      ),
      subtitle: tx(
        lang,
        'Traffic Unit / المرور • 2,200 EGP',
        'وحدة المرور • ٢,٢٠٠ ج.م'
      ),
      keywords:
        'car registration license traffic violations سيارة عربية رخصة مرور مخالفات ملصق',
    },
    {
      id: 'proc_expat',
      group: 'procedure',
      procedureId: 'expat_degree',
      title: tx(
        lang,
        'Expat Degree Authentication (MOFA + DHL)',
        'توثيق الشهادة الجامعية بالخارجية + DHL'
      ),
      subtitle: tx(
        lang,
        'MOFA / الخارجية • $149 USD',
        'تصديق الخارجية • ١٤٩ دولار'
      ),
      keywords:
        'expat degree mofa dhl abroad authentication شهادة تخرج الخارجية توثيق مغتربين',
    },
    {
      id: 'tool_precheck',
      group: 'tool',
      action: () => setActiveTab('precheck'),
      title: tx(
        lang,
        'AI Document Pre-Check & Auto-Fill PDF',
        'فحص الأوراق بالذكاء الاصطناعي وملء الاستمارة'
      ),
      subtitle: tx(
        lang,
        'Scan documents before leaving home',
        'افحص أوراقك قبل النزول لتجنب الرفض'
      ),
      icon: FileCheck2,
      keywords: 'precheck scan pdf form ocr ai فحص اوراق استمارة ذكاء اصطناعي',
    },
    {
      id: 'tool_pulse',
      group: 'tool',
      action: () => setShowBranchModal(true),
      title: tx(
        lang,
        'Live Branch Pulse (System Status)',
        'نبض المصالح المباشر (حالة السيستم)'
      ),
      subtitle: tx(
        lang,
        'Live “System Down / السيستم واقع” & wait times',
        'اعرف لو السيستم واقع ووقت الانتظار الآن'
      ),
      icon: Radio,
      keywords:
        'branch pulse system down wait abbasiya السيستم واقع نبض المصالح زحمة العباسية',
    },
    {
      id: 'tool_tawkeel',
      group: 'tool',
      action: () => setActiveTab('tawkeel'),
      title: tx(
        lang,
        'Exact Tawkeel (توكيل) Wording Generator',
        'مولّد صيغة التوكيل القانوني (الشهر العقاري)'
      ),
      subtitle: tx(
        lang,
        'Notarization-ready Arabic legal phrasing',
        'صيغة معتمدة تمنع البيع بدون إذنك'
      ),
      icon: Scale,
      keywords:
        'tawkeel poa power of attorney notary توكيل شهر عقاري صيغة قانونية',
    },
    {
      id: 'tool_vault',
      group: 'tool',
      action: () => setActiveTab('vault'),
      title: tx(
        lang,
        'Smart Expiry & Renewal Vault',
        'محفظة تجديد المستندات والتنبيهات'
      ),
      subtitle: tx(
        lang,
        'Track expiry dates & avoid late fines',
        'تابع تواريخ الانتهاء وتجنب الغرامات'
      ),
      icon: Bell,
      keywords: 'vault expiry reminder fines محفظة محفظتي تنبيهات غرامة',
    },
    {
      id: 'tool_market',
      group: 'tool',
      action: () => setActiveTab('marketplace'),
      title: tx(
        lang,
        '“Do It For Me!” Licensed Agent Marketplace',
        'سوق المخلصين والمندوبين المعتمدين'
      ),
      subtitle: tx(
        lang,
        'Hire vetted agents — save 40% vs. fixers',
        'اطلب مندوب معتمد ووفر ٤٠٪ مقارنة بالسماسرة'
      ),
      icon: ShieldCheck,
      keywords: 'agent runner marketplace fixer concierge مندوب مخلص سوق سمسار',
    },
    {
      id: 'tool_b2b',
      group: 'tool',
      action: () => setActiveTab('b2b'),
      title: tx(lang, 'B2B SME & Expat Hub', 'مركز الشركات الناشئة والمغتربين'),
      subtitle: tx(
        lang,
        'Tax, Ta’meenat retainers & USD Expat bundles',
        'تأمينات وضرائب الشركات وباقات المغتربين'
      ),
      icon: Globe,
      keywords:
        'sme b2b startup tax tameenat expat شركات ناشئة تأمينات ضرائب مغتربين',
    },
  ];

  const normalizedQuery = heroSearch.trim().toLowerCase();
  const matchedSearchItems = normalizedQuery
    ? SEARCH_ITEMS.filter(
        (item) =>
          item.title.toLowerCase().includes(normalizedQuery) ||
          item.subtitle.toLowerCase().includes(normalizedQuery) ||
          item.keywords.toLowerCase().includes(normalizedQuery)
      )
    : SEARCH_ITEMS.slice(0, 6);

  const matchedProcedures = matchedSearchItems.filter(
    (i) => i.group === 'procedure'
  );
  const matchedTools = matchedSearchItems.filter((i) => i.group === 'tool');

  const handleSearchSelect = (item) => {
    setSearchFocused(false);
    setHeroSearch('');
    if (item.group === 'procedure') {
      setWizardData((prev) => ({
        ...prev,
        procedureId: item.procedureId,
        governorate:
          item.procedureId === 'expat_degree' ? 'outside' : prev.governorate,
      }));
      setWizardStep(2);
      setActiveTab('wizard');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (item.action) {
      item.action();
    }
  };

  const QUICK_SEARCH_CHIPS = [
    {
      label: tx(lang, 'Feesh / فيش', 'فيش وتشبيه'),
      query: tx(lang, 'Feesh', 'فيش'),
    },
    {
      label: tx(lang, "Driver's License / رخصة قيادة", 'رخصة قيادة'),
      query: tx(lang, 'Driver', 'رخصة قيادة'),
    },
    {
      label: tx(lang, 'Tawkeel / توكيل', 'صيغة التوكيل'),
      query: tx(lang, 'Tawkeel', 'توكيل'),
    },
    {
      label: tx(lang, 'Branch Status / السيستم واقع', 'السيستم واقع'),
      query: tx(lang, 'Branch', 'السيستم واقع'),
    },
  ];

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#F8FAFC] text-slate-900 antialiased selection:bg-emerald-200 selection:text-[#0B1F3A]"
      style={{
        fontFamily: isRTL
          ? "'Cairo', 'Tajawal', system-ui, -apple-system, sans-serif"
          : "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap');
      `}</style>

      {/* ==================================================================== */}
      {/* STICKY GLASSMORPHIC TOP NAVBAR WITH "TOOLS / الأدوات" DROPDOWN       */}
      {/* ==================================================================== */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
          <button
            onClick={handleGoHome}
            className="text-start focus:outline-none shrink-0"
          >
            <KhotwaLogo lang={lang} variant="lockup" />
          </button>

          {/* Desktop Navigation — Clean & Scannable */}
          <nav className="hidden lg:flex items-center bg-slate-100/90 p-1 rounded-xl border border-slate-200/70 gap-0.5">
            <button
              onClick={handleGoHome}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === 'home'
                  ? 'bg-[#0B1F3A] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#0B1F3A] hover:bg-white/70'
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              <span>{tx(lang, 'Home', 'الرئيسية')}</span>
            </button>

            <button
              onClick={handleGoWizard}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === 'wizard'
                  ? 'bg-[#0B1F3A] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#0B1F3A] hover:bg-white/70'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{tx(lang, 'Smart Wizard', 'المرشد الذكي')}</span>
            </button>

            {/* TOOLS / الأدوات DROPDOWN */}
            <div className="relative" ref={toolsDropdownRef}>
              <button
                onClick={() => setToolsMenuOpen((o) => !o)}
                aria-expanded={toolsMenuOpen}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                  isToolTabActive || toolsMenuOpen
                    ? 'bg-[#0B1F3A] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#0B1F3A] hover:bg-white/70'
                }`}
              >
                <Wrench className="w-3.5 h-3.5" />
                <span>{tx(lang, 'Tools', 'الأدوات')}</span>
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    hasDownBranch
                      ? 'bg-rose-400 animate-pulse'
                      : 'bg-emerald-400'
                  }`}
                />
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    toolsMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {toolsMenuOpen && (
                <div
                  className={`absolute top-full mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50 ${
                    isRTL ? 'right-0' : 'left-0'
                  }`}
                >
                  <div className="px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                    {tx(lang, 'GovTech Power Tools', 'أدوات خطوة الذكية')}
                  </div>
                  <div className="space-y-1">
                    {TOOLS_ITEMS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          onClick={item.onClick}
                          className={`w-full flex items-start gap-3 p-2.5 rounded-xl text-start transition-all ${
                            item.active
                              ? 'bg-emerald-50 border border-emerald-200'
                              : 'hover:bg-slate-50 border border-transparent'
                          }`}
                        >
                          <div
                            className={`p-2 rounded-xl shrink-0 ${
                              item.active
                                ? 'bg-[#0B1F3A] text-white'
                                : 'bg-slate-100 text-[#0B1F3A]'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-xs text-[#0B1F3A]">
                                {item.title}
                              </span>
                              {item.liveDot && (
                                <span
                                  className={`w-2 h-2 rounded-full shrink-0 ${
                                    item.liveDot === 'down'
                                      ? 'bg-rose-500 animate-pulse'
                                      : 'bg-emerald-500'
                                  }`}
                                />
                              )}
                            </div>
                            <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                              {item.desc}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => setActiveTab('vault')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === 'vault'
                  ? 'bg-[#0B1F3A] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#0B1F3A] hover:bg-white/70'
              }`}
            >
              <Bell className="w-3.5 h-3.5" />
              <span>{tx(lang, 'My Vault', 'محفظتي')}</span>
              {urgentVaultCount > 0 && (
                <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-extrabold">
                  {urgentVaultCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('marketplace')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === 'marketplace'
                  ? 'bg-[#0B1F3A] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#0B1F3A] hover:bg-white/70'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{tx(lang, 'Marketplace', 'سوق المخلصين')}</span>
            </button>

            <button
              onClick={() => setActiveTab('b2b')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === 'b2b'
                  ? 'bg-[#0B1F3A] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#0B1F3A] hover:bg-white/70'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{tx(lang, 'B2B / Expat Hub', 'الشركات والمغتربين')}</span>
            </button>
          </nav>

          {/* Right Controls: EN | عربي Toggle + Mobile Menu Button */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              role="group"
              aria-label="Language Switcher"
              className="inline-flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200"
            >
              <button
                onClick={() => setLang('en')}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition-all ${
                  lang === 'en'
                    ? 'bg-[#0B1F3A] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                <Globe className="w-3.5 h-3.5" />
                <span>EN</span>
              </button>
              <button
                onClick={() => setLang('ar')}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition-all ${
                  lang === 'ar'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                عربي
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen((m) => !m)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 text-[#0B1F3A] hover:bg-slate-100"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu with Clean "Tools / الأدوات" Subheader */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-2 shadow-lg">
            <div className="grid grid-cols-2 gap-1.5">
              {[
                {
                  id: 'home',
                  label: tx(lang, 'Home', 'الرئيسية'),
                  icon: Home,
                  onClick: () => {
                    handleGoHome();
                    setMobileMenuOpen(false);
                  },
                },
                {
                  id: 'wizard',
                  label: tx(lang, 'Smart Wizard', 'المرشد الذكي'),
                  icon: Sparkles,
                  onClick: () => {
                    handleGoWizard();
                    setMobileMenuOpen(false);
                  },
                },
                {
                  id: 'vault',
                  label: tx(lang, 'My Vault', 'محفظتي'),
                  icon: Bell,
                  badge: urgentVaultCount,
                  onClick: () => {
                    setActiveTab('vault');
                    setMobileMenuOpen(false);
                  },
                },
                {
                  id: 'marketplace',
                  label: tx(lang, 'Marketplace', 'سوق المخلصين'),
                  icon: ShieldCheck,
                  onClick: () => {
                    setActiveTab('marketplace');
                    setMobileMenuOpen(false);
                  },
                },
                {
                  id: 'b2b',
                  label: tx(lang, 'B2B / Expat Hub', 'الشركات والمغتربين'),
                  icon: Globe,
                  onClick: () => {
                    setActiveTab('b2b');
                    setMobileMenuOpen(false);
                  },
                },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={tab.onClick}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold ${
                      activeTab === tab.id
                        ? 'bg-[#0B1F3A] text-white'
                        : 'bg-slate-50 text-slate-700'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{tab.label}</span>
                    {tab.badge > 0 && (
                      <span className="ms-auto px-1.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px]">
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-slate-100">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 px-1 mb-1.5">
                {tx(lang, 'Tools / الأدوات', 'الأدوات الذكية')}
              </div>
              <div className="space-y-1">
                {TOOLS_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={item.onClick}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-start text-xs font-bold ${
                        item.active
                          ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                          : 'bg-slate-50 text-[#0B1F3A]'
                      }`}
                    >
                      <Icon className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span className="flex-1">{item.title}</span>
                      {item.liveDot && (
                        <span
                          className={`w-2 h-2 rounded-full ${
                            item.liveDot === 'down'
                              ? 'bg-rose-500 animate-pulse'
                              : 'bg-emerald-500'
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* TOAST NOTIFICATION */}
      {toastMessage && (
        <div
          className={`fixed top-20 z-50 flex items-center gap-2.5 bg-[#0B1F3A] text-white px-4 py-3 rounded-xl shadow-xl border border-slate-700 text-sm font-semibold ${
            isRTL ? 'left-4' : 'right-4'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MAIN CONTENT CONTAINER                                               */}
      {/* ==================================================================== */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24">
        {/* ================================================================== */}
        {/* TAB 1: HOME (HERO + 4-PILL SEGMENTS + LIVE BRANCH PULSE TICKER)    */}
        {/* ================================================================== */}
        {activeTab === 'home' && (
          <div className="space-y-8">
            {/* Hero Section */}
            <section className="relative rounded-3xl bg-gradient-to-br from-[#0B1F3A] via-[#102A4C] to-[#0B1F3A] text-white p-6 sm:p-10 shadow-xl border border-slate-800">
              <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none">
                <div className="absolute -top-24 -end-24 w-72 h-72 rounded-full bg-emerald-500/10 blur-3xl" />
                <div className="absolute -bottom-24 -start-24 w-72 h-72 rounded-full bg-amber-500/10 blur-3xl" />
              </div>

              <div className="relative z-30 max-w-4xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-emerald-300 mb-4">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>
                    {tx(
                      lang,
                      'Khotwa (خطوة) • Bridging Digital Egypt (مصر الرقمية) & Physical Offices',
                      'خطوة (Khotwa) • نربط منصة مصر الرقمية بالتنفيذ الفعلي في المصالح الحكومية'
                    )}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                  {tx(
                    lang,
                    'Every government procedure, ',
                    'كل مشوار حكومي.. '
                  )}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-amber-300">
                    {tx(lang, 'one clear step at a time.', 'خطوة بخطوة بوضوح.')}
                  </span>
                </h1>

                <p className="mt-4 text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
                  {tx(
                    lang,
                    'Personalized checklists, live branch system status, AI document pre-validation, exact Tawkeel legal phrasing, and vetted licensed agents.',
                    'خطة مخصصة لكل إجراء، حالة السيستم المباشرة بالمصالح، فحص أوراقك بالذكاء الاصطناعي، صياغة التوكيلات المعتمدة، ومندوبون مرخصون.'
                  )}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    onClick={handleGoWizard}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#0B1F3A] font-extrabold text-sm shadow-md transition-all"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>
                      {tx(lang, 'Start Smart Wizard', 'ابدأ الدليل الذكي')}
                    </span>
                    <ForwardArrow className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setActiveTab('vault')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/15 font-bold text-sm transition-all"
                  >
                    <Bell className="w-4 h-4 text-amber-400" />
                    <span>
                      {tx(
                        lang,
                        `My Expiry Vault (${urgentVaultCount} Urgent)`,
                        `محفظتي (${urgentVaultCount} عاجل)`
                      )}
                    </span>
                  </button>
                </div>

                {/* NEW: HERO SMART SEARCH BAR (BILINGUAL INSTANT JUMP) */}
                <div
                  ref={searchBoxRef}
                  className="relative mt-7 max-w-2xl z-30"
                >
                  <div className="relative flex items-center">
                    <Search
                      className={`w-5 h-5 text-slate-400 absolute pointer-events-none ${
                        isRTL ? 'right-4' : 'left-4'
                      }`}
                    />
                    <input
                      type="text"
                      value={heroSearch}
                      onFocus={() => setSearchFocused(true)}
                      onChange={(e) => {
                        setHeroSearch(e.target.value);
                        setSearchFocused(true);
                      }}
                      placeholder={tx(
                        lang,
                        'Search any procedure or tool (e.g., Feesh, فيش, Passport, توكيل, السيستم واقع)...',
                        'ابحث عن أي إجراء أو أداة (مثال: فيش، رخصة، جواز سفر، توكيل، السيستم واقع)...'
                      )}
                      className={`w-full py-3.5 rounded-2xl bg-white text-[#0B1F3A] placeholder:text-slate-400 text-sm font-semibold shadow-lg border-2 border-transparent focus:border-emerald-400 focus:outline-none ${
                        isRTL ? 'pr-12 pl-10' : 'pl-12 pr-10'
                      }`}
                    />
                    {heroSearch && (
                      <button
                        onClick={() => setHeroSearch('')}
                        className={`absolute p-1 rounded-lg text-slate-400 hover:text-slate-700 ${
                          isRTL ? 'left-3' : 'right-3'
                        }`}
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {/* Quick-Search Chips */}
                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-bold text-slate-400">
                      {tx(lang, 'Quick jump:', 'بحث سريع:')}
                    </span>
                    {QUICK_SEARCH_CHIPS.map((chip) => (
                      <button
                        key={chip.label}
                        onClick={() => {
                          setHeroSearch(chip.query);
                          setSearchFocused(true);
                        }}
                        className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-[11px] font-bold text-slate-200 transition-colors"
                      >
                        {chip.label}
                      </button>
                    ))}
                  </div>

                  {/* Categorized Instant Search Dropdown */}
                  {searchFocused && (
                    <div className="absolute top-full mt-2 w-full bg-white rounded-2xl shadow-2xl border border-slate-200 text-slate-900 overflow-hidden z-50 max-h-80 overflow-y-auto">
                      {matchedSearchItems.length === 0 ? (
                        <div className="p-4 text-center text-xs text-slate-500 font-semibold">
                          {tx(
                            lang,
                            'No exact match found. Try asking Khotwa AI below!',
                            'لا توجد نتائج مطابقة. جرّب سؤال خطوة AI!'
                          )}
                        </div>
                      ) : (
                        <div className="p-2 space-y-2">
                          {matchedProcedures.length > 0 && (
                            <div>
                              <div className="px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">
                                {tx(
                                  lang,
                                  'Procedures (Smart Wizard)',
                                  'الإجراءات الحكومية (المرشد الذكي)'
                                )}
                              </div>
                              {matchedProcedures.map((item) => (
                                <button
                                  key={item.id}
                                  onClick={() => handleSearchSelect(item)}
                                  className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-50 text-start transition-colors"
                                >
                                  <div>
                                    <div className="text-xs sm:text-sm font-bold text-[#0B1F3A]">
                                      {item.title}
                                    </div>
                                    <div className="text-[11px] text-slate-500">
                                      {item.subtitle}
                                    </div>
                                  </div>
                                  <ForwardArrow className="w-4 h-4 text-emerald-600 shrink-0" />
                                </button>
                              ))}
                            </div>
                          )}

                          {matchedTools.length > 0 && (
                            <div
                              className={
                                matchedProcedures.length > 0
                                  ? 'pt-2 border-t border-slate-100'
                                  : ''
                              }
                            >
                              <div className="px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-amber-700">
                                {tx(
                                  lang,
                                  'Khotwa Tools & Hubs',
                                  'أدوات وخدمات خطوة'
                                )}
                              </div>
                              {matchedTools.map((item) => {
                                const Icon = item.icon;
                                return (
                                  <button
                                    key={item.id}
                                    onClick={() => handleSearchSelect(item)}
                                    className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-50 text-start transition-colors"
                                  >
                                    <div className="flex items-center gap-2.5">
                                      <div className="p-1.5 rounded-lg bg-slate-100 text-[#0B1F3A]">
                                        <Icon className="w-4 h-4" />
                                      </div>
                                      <div>
                                        <div className="text-xs sm:text-sm font-bold text-[#0B1F3A]">
                                          {item.title}
                                        </div>
                                        <div className="text-[11px] text-slate-500">
                                          {item.subtitle}
                                        </div>
                                      </div>
                                    </div>
                                    <ForwardArrow className="w-4 h-4 text-slate-400 shrink-0" />
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* 4-Pill User Segment Selector */}
              <div className="relative z-10 mt-8 pt-6 border-t border-white/10">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  {tx(
                    lang,
                    'Select Your Profile for Tailored Procedures',
                    'اختر فئتك لعرض الإجراءات المناسبة لك'
                  )}
                </p>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  {SEGMENTS.map((seg) => {
                    const Icon = seg.icon;
                    const active = selectedSegment === seg.id;
                    return (
                      <button
                        key={seg.id}
                        onClick={() => setSelectedSegment(seg.id)}
                        className={`flex items-center gap-3 p-3.5 rounded-2xl text-start transition-all border ${
                          active
                            ? 'bg-white text-[#0B1F3A] border-white shadow-lg scale-[1.01]'
                            : 'bg-white/5 text-white border-white/10 hover:bg-white/10'
                        }`}
                      >
                        <div
                          className={`p-2 rounded-xl shrink-0 ${
                            active
                              ? 'bg-[#0B1F3A] text-white'
                              : 'bg-white/10 text-emerald-300'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-bold text-sm">
                            {seg.label[lang]}
                          </div>
                          <div
                            className={`text-xs ${
                              active ? 'text-slate-500' : 'text-slate-300'
                            }`}
                          >
                            {seg.sublabel[lang]}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Dynamically Filtered Procedures */}
                <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
                  {activeSegmentObj.procedures.map((proc) => (
                    <button
                      key={proc.id}
                      onClick={() => handleSegmentProcedureClick(proc)}
                      className="group flex flex-col justify-between p-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-start transition-all"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30 mb-1.5">
                            {proc.tag[lang]}
                          </span>
                          <h3 className="font-bold text-white text-sm sm:text-base group-hover:text-emerald-300 transition-colors">
                            {proc.title[lang]}
                          </h3>
                        </div>
                        <ForwardArrow className="w-4 h-4 text-slate-400 group-hover:text-white transition-all shrink-0 mt-1" />
                      </div>
                      <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-emerald-400" />
                          {proc.estTime[lang]}
                        </span>
                        <span className="font-bold text-amber-300">
                          {proc.estCost[lang]}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* COMPACT LIVE BRANCH PULSE TICKER STRIP */}
            <section className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-rose-50 text-rose-600 border border-rose-200">
                    <Radio className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <h2 className="font-extrabold text-[#0B1F3A] text-base sm:text-lg">
                      {tx(
                        lang,
                        'Live Branch Pulse — “Waze for Government Offices”',
                        'نبض المصالح المباشر — اعرف حالة السيستم قبل ما تنزل'
                      )}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {tx(
                        lang,
                        'Real-time crowdsourced system status, wait times & POS terminals.',
                        'تحديثات فورية من المواطنين لحالة السيستم، وقت الانتظار، وماكينات الدفع.'
                      )}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowBranchModal(true)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B1F3A] hover:bg-[#132E52] text-white text-xs font-bold shadow-sm transition-colors shrink-0"
                >
                  <Activity className="w-4 h-4 text-emerald-400" />
                  <span>
                    {tx(
                      lang,
                      'Open Full Branch Monitor (8)',
                      'فتح شاشة كل الفروع (٨)'
                    )}
                  </span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {branches.slice(0, 3).map((br) => (
                  <div
                    key={br.id}
                    className={`p-4 rounded-2xl border transition-all ${
                      br.status === 'down'
                        ? 'bg-rose-50/60 border-rose-200'
                        : 'bg-slate-50/70 border-slate-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <BranchStatusPill status={br.status} lang={lang} />
                      <span className="text-[10px] font-bold text-slate-400">
                        {br.updatedText[lang]}
                      </span>
                    </div>
                    <div className="font-bold text-sm text-[#0B1F3A] line-clamp-1">
                      {br.name[lang]}
                    </div>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                      {br.alertNote[lang]}
                    </p>
                    <div className="mt-3 pt-2.5 border-t border-slate-200/70 flex items-center justify-between text-[11px] font-bold text-slate-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-emerald-600" />
                        {br.waitMins[lang]}
                      </span>
                      <span>
                        {br.posStatus === 'working'
                          ? tx(lang, '💳 Visa/Meeza OK', '💳 فيزا وميزة شغالة')
                          : tx(lang, '💵 Cash Only Today', '💵 كاش فقط اليوم')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ================================================================== */}
        {/* TAB 2: INTELLIGENT 4-STEP SMART WIZARD + ROADMAP DASHBOARD         */}
        {/* ================================================================== */}
        {activeTab === 'wizard' && (
          <section className="space-y-6">
            {wizardStep <= 4 ? (
              <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
                <div className="px-6 py-5 border-b border-slate-100 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#0B1F3A] text-white text-xs font-bold">
                        {wizardStep}
                      </span>
                      <h2 className="text-lg font-extrabold text-[#0B1F3A]">
                        {tx(
                          lang,
                          'Intelligent Decision-Tree Wizard',
                          'الدليل الذكي للإجراءات الحكومية'
                        )}
                      </h2>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {tx(
                        lang,
                        'Answer 4 quick questions to generate your step-by-step roadmap.',
                        'أجب على ٤ أسئلة سريعة لنبني لك خطة مضمونة خطوة بخطوة.'
                      )}
                    </p>
                  </div>
                  <div className="w-full sm:w-64">
                    <div className="flex justify-between text-xs font-bold text-slate-500 mb-1.5">
                      <span>
                        {tx(
                          lang,
                          `Step ${wizardStep} of 4`,
                          `الخطوة ${wizardStep} من ٤`
                        )}
                      </span>
                      <span className="text-emerald-600">
                        {wizardStep * 25}%
                      </span>
                    </div>
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-600 rounded-full transition-all duration-300"
                        style={{ width: `${wizardStep * 25}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  {wizardStep === 1 && (
                    <div>
                      <h3 className="text-xl font-extrabold text-[#0B1F3A] mb-1">
                        {tx(
                          lang,
                          'Which government procedure do you need to complete?',
                          'ما الإجراء الحكومي الذي تريد إنجازه؟'
                        )}
                      </h3>
                      <p className="text-sm text-slate-500 mb-6">
                        {tx(
                          lang,
                          'Select one to customize fees, online steps, and required stamps.',
                          'اختر الإجراء لتخصيص الرسوم، خطوات مصر الرقمية، والأختام المطلوبة.'
                        )}
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {WIZARD_PROCEDURES.map((proc) => {
                          const selected = wizardData.procedureId === proc.id;
                          return (
                            <button
                              key={proc.id}
                              onClick={() =>
                                setWizardData((prev) => ({
                                  ...prev,
                                  procedureId: proc.id,
                                }))
                              }
                              className={`p-4 rounded-2xl border-2 text-start transition-all ${
                                selected
                                  ? 'border-[#0B1F3A] bg-slate-50 shadow-sm'
                                  : 'border-slate-200 hover:border-slate-300 bg-white'
                              }`}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                                  {proc.category[lang]}
                                </span>
                                {selected && (
                                  <CheckCircle2 className="w-5 h-5 text-[#0B1F3A] shrink-0" />
                                )}
                              </div>
                              <div className="mt-3 font-extrabold text-[#0B1F3A] text-base">
                                {proc.name[lang]}
                              </div>
                              <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
                                <span className="text-slate-500">
                                  {tx(lang, 'Official Est.', 'التكلفة الرسمية')}
                                </span>
                                <span className="text-[#0B1F3A]">
                                  {proc.currency === 'USD'
                                    ? tx(
                                        lang,
                                        `$${proc.baseCost} USD`,
                                        `${proc.baseCost} دولار`
                                      )
                                    : tx(
                                        lang,
                                        `${proc.baseCost.toLocaleString()} EGP`,
                                        `${proc.baseCost.toLocaleString()} ج.م`
                                      )}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {wizardStep === 2 && (
                    <div>
                      <h3 className="text-xl font-extrabold text-[#0B1F3A] mb-1">
                        {tx(
                          lang,
                          'Tell us about your profile',
                          'اخبرنا عن حالتك'
                        )}
                      </h3>
                      <p className="text-sm text-slate-500 mb-6">
                        {tx(
                          lang,
                          'Egyptian offices require different documents for students, employees, and expats.',
                          'تختلف الأوراق المطلوبة بين الطالب والموظف والمغترب.'
                        )}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        {AGE_GROUPS.map((age) => (
                          <button
                            key={age.id}
                            onClick={() =>
                              setWizardData((prev) => ({
                                ...prev,
                                ageGroup: age.id,
                              }))
                            }
                            className={`p-4 rounded-2xl border-2 text-sm font-bold text-start transition-all ${
                              wizardData.ageGroup === age.id
                                ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white'
                                : 'border-slate-200 text-slate-700 hover:border-slate-300'
                            }`}
                          >
                            {age[lang]}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {wizardStep === 3 && (
                    <div>
                      <h3 className="text-xl font-extrabold text-[#0B1F3A] mb-1">
                        {tx(
                          lang,
                          'Select your Governorate / Location',
                          'اختر محافظتك أو موقعك الحالي'
                        )}
                      </h3>
                      <p className="text-sm text-slate-500 mb-6">
                        {tx(
                          lang,
                          'We match you to the exact office and show its Live Branch Pulse.',
                          'نحدد لك المكتب المختص ونعرض لك حالة السيستم المباشرة فيه.'
                        )}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {GOVERNORATES.map((gov) => (
                          <button
                            key={gov.id}
                            onClick={() =>
                              setWizardData((prev) => ({
                                ...prev,
                                governorate: gov.id,
                              }))
                            }
                            className={`flex items-center gap-3 p-4 rounded-2xl border-2 text-start transition-all ${
                              wizardData.governorate === gov.id
                                ? 'border-[#0B1F3A] bg-slate-50 shadow-sm'
                                : 'border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            <div
                              className={`p-2 rounded-xl shrink-0 ${
                                wizardData.governorate === gov.id
                                  ? 'bg-[#0B1F3A] text-white'
                                  : 'bg-slate-100 text-slate-500'
                              }`}
                            >
                              <MapPin className="w-5 h-5" />
                            </div>
                            <span className="font-bold text-sm text-[#0B1F3A]">
                              {gov[lang]}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {wizardStep === 4 && (
                    <div>
                      <h3 className="text-xl font-extrabold text-[#0B1F3A] mb-1">
                        {tx(
                          lang,
                          'How fast do you need this completed?',
                          'ما مدى استعجالك للإجراء؟'
                        )}
                      </h3>
                      <p className="text-sm text-slate-500 mb-6">
                        {tx(
                          lang,
                          'Choose Standard for lowest fees or Express for priority VIP windows.',
                          'اختر العادي لأقل رسوم أو المستعجل لشبابيك VIP.'
                        )}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {[
                          {
                            id: 'standard',
                            title: tx(
                              lang,
                              'Standard Processing',
                              'استخراج عادي'
                            ),
                            badge: tx(
                              lang,
                              'Lowest Official Cost',
                              'أقل رسوم رسمية'
                            ),
                            time: roadmap.proc.standardTime[lang],
                            cost:
                              roadmap.proc.currency === 'USD'
                                ? tx(
                                    lang,
                                    `$${roadmap.proc.baseCost} USD`,
                                    `${roadmap.proc.baseCost} دولار`
                                  )
                                : tx(
                                    lang,
                                    `${roadmap.proc.baseCost.toLocaleString()} EGP`,
                                    `${roadmap.proc.baseCost.toLocaleString()} ج.م`
                                  ),
                          },
                          {
                            id: 'urgent',
                            title: tx(
                              lang,
                              'Urgent / Express Processing',
                              'مستعجل / فوري (VIP)'
                            ),
                            badge: tx(
                              lang,
                              'Fastest Turnaround',
                              'أسرع استلام'
                            ),
                            time: roadmap.proc.expressTime[lang],
                            cost:
                              roadmap.proc.currency === 'USD'
                                ? tx(
                                    lang,
                                    `$${
                                      roadmap.proc.baseCost +
                                      roadmap.proc.expressExtra
                                    } USD`,
                                    `${
                                      roadmap.proc.baseCost +
                                      roadmap.proc.expressExtra
                                    } دولار`
                                  )
                                : tx(
                                    lang,
                                    `${(
                                      roadmap.proc.baseCost +
                                      roadmap.proc.expressExtra
                                    ).toLocaleString()} EGP`,
                                    `${(
                                      roadmap.proc.baseCost +
                                      roadmap.proc.expressExtra
                                    ).toLocaleString()} ج.م`
                                  ),
                          },
                        ].map((opt) => (
                          <button
                            key={opt.id}
                            onClick={() =>
                              setWizardData((prev) => ({
                                ...prev,
                                urgency: opt.id,
                              }))
                            }
                            className={`p-5 rounded-2xl border-2 text-start transition-all ${
                              wizardData.urgency === opt.id
                                ? 'border-emerald-600 bg-emerald-50/40 shadow-sm'
                                : 'border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-extrabold text-base text-[#0B1F3A]">
                                {opt.title}
                              </span>
                              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
                                {opt.badge}
                              </span>
                            </div>
                            <div className="flex items-center justify-between pt-3 border-t border-slate-200/70 text-xs font-bold mt-4">
                              <span className="text-slate-600 flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5 text-emerald-600" />
                                {opt.time}
                              </span>
                              <span className="text-[#0B1F3A] text-sm">
                                {opt.cost}
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between">
                    <button
                      onClick={() => setWizardStep((s) => Math.max(1, s - 1))}
                      disabled={wizardStep === 1}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-100 disabled:opacity-40"
                    >
                      <BackArrow className="w-4 h-4" />
                      <span>{tx(lang, 'Back', 'السابق')}</span>
                    </button>
                    <button
                      onClick={() => setWizardStep((s) => s + 1)}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0B1F3A] hover:bg-[#132E52] text-white text-sm font-bold shadow-sm"
                    >
                      <span>
                        {wizardStep === 4
                          ? tx(
                              lang,
                              'Generate My Roadmap',
                              'إنشاء خطتي المخصصة'
                            )
                          : tx(lang, 'Continue', 'التالي')}
                      </span>
                      <ForwardArrow className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* PERSONALIZED ROADMAP DASHBOARD */
              <div className="space-y-6">
                <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-100">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                          {tx(
                            lang,
                            'Personalized Roadmap Ready',
                            'خطتك المخصصة جاهزة'
                          )}
                        </span>
                        <span className="text-xs font-semibold text-slate-500">
                          {
                            GOVERNORATES.find(
                              (g) => g.id === wizardData.governorate
                            )?.[lang]
                          }{' '}
                          •{' '}
                          {wizardData.urgency === 'urgent'
                            ? tx(lang, 'Express', 'مستعجل')
                            : tx(lang, 'Standard', 'عادي')}
                        </span>
                      </div>
                      <h2 className="text-2xl font-extrabold text-[#0B1F3A]">
                        {roadmap.proc.name[lang]}
                      </h2>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => setWizardStep(1)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        {tx(lang, 'Change Answers', 'تعديل الإجابات')}
                      </button>
                      <button
                        onClick={() => setActiveTab('precheck')}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm"
                      >
                        <FileCheck2 className="w-4 h-4" />
                        {tx(lang, 'Pre-Check Docs', 'فحص الأوراق')}
                      </button>
                      <button
                        onClick={() => {
                          setCopiedPocketCard(false);
                          setShowPocketCardModal(true);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B1F3A] hover:bg-[#132E52] text-emerald-300 border border-emerald-500/40 text-xs font-extrabold shadow-sm transition-all"
                      >
                        <Ticket className="w-4 h-4 text-amber-400" />
                        <span>
                          {tx(
                            lang,
                            'Office Day Pocket Card',
                            'بطاقة يوم المصلحة'
                          )}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Impact Summary Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5">
                    <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80">
                      <div className="text-xs font-bold text-emerald-700">
                        {tx(lang, 'Trips Saved', 'المشاوير الموفّرة')}
                      </div>
                      <div className="mt-1 text-2xl font-extrabold text-[#0B1F3A]">
                        {roadmap.proc.tripsAfter === 0
                          ? tx(
                              lang,
                              '0 Trips (100% Remote)',
                              'صفر مشاوير (أونلاين)'
                            )
                          : tx(
                              lang,
                              `${roadmap.proc.tripsBefore} trips → ${roadmap.proc.tripsAfter} trip`,
                              `من ${roadmap.proc.tripsBefore} مشاوير ← مشوار واحد`
                            )}
                      </div>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                      <div className="text-xs font-bold text-slate-500">
                        {tx(
                          lang,
                          'Official Cost Breakdown',
                          'التكلفة الرسمية المتوقعة'
                        )}
                      </div>
                      <div className="mt-1 text-2xl font-extrabold text-[#0B1F3A]">
                        {roadmap.formattedCost}
                      </div>
                    </div>
                    <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80">
                      <div className="text-xs font-bold text-amber-800">
                        {tx(
                          lang,
                          'Estimated Total Time',
                          'الوقت الإجمالي المتوقع'
                        )}
                      </div>
                      <div className="mt-1 text-xl font-extrabold text-[#0B1F3A]">
                        {roadmap.estimatedTime}
                      </div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-6">
                    <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                      <span className="text-[#0B1F3A]">
                        {tx(
                          lang,
                          `Checklist Readiness (${completedCount} of ${allRoadmapItems.length})`,
                          `جاهزية الأوراق (${completedCount} من ${allRoadmapItems.length})`
                        )}
                      </span>
                      <span className="text-emerald-600">{completionPct}%</span>
                    </div>
                    <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200/60">
                      <div
                        className="h-full bg-emerald-600 rounded-full transition-all duration-300"
                        style={{ width: `${completionPct}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Phase 1 & Phase 2 */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Phase 1 */}
                  <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-extrabold text-sm">
                          1
                        </div>
                        <div>
                          <h3 className="font-extrabold text-[#0B1F3A] text-base">
                            {tx(
                              lang,
                              'Phase 1: Do Online via Digital Egypt (مصر الرقمية)',
                              'المرحلة ١: أونلاين عبر مصر الرقمية'
                            )}
                          </h3>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold">
                        <ExternalLink className="w-3 h-3" />
                        {tx(lang, 'Digital Egypt', 'مصر الرقمية')}
                      </span>
                    </div>
                    <div className="space-y-3">
                      {roadmap.onlineSteps.map((step) => {
                        const checked = !!checkedItems[step.id];
                        return (
                          <label
                            key={step.id}
                            className={`flex items-start gap-3 p-3.5 rounded-2xl border cursor-pointer transition-all ${
                              checked
                                ? 'bg-emerald-50/60 border-emerald-200'
                                : 'bg-slate-50/70 border-slate-200/80'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleChecklistItem(step.id)}
                              className="mt-1 w-4 h-4 rounded accent-emerald-600 cursor-pointer shrink-0"
                            />
                            <div>
                              <div
                                className={`text-sm font-bold ${
                                  checked
                                    ? 'line-through text-slate-400'
                                    : 'text-[#0B1F3A]'
                                }`}
                              >
                                {step.title}
                              </div>
                              <div className="text-xs text-slate-500 mt-0.5">
                                {step.detail}
                              </div>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* Phase 2 + EMBEDDED LIVE BRANCH PULSE CARD */}
                  <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-[#0B1F3A] text-white flex items-center justify-center font-extrabold text-sm">
                          2
                        </div>
                        <h3 className="font-extrabold text-[#0B1F3A] text-base">
                          {tx(
                            lang,
                            'Phase 2: In-Person Office Visit',
                            'المرحلة ٢: زيارة المصلحة الحكومية'
                          )}
                        </h3>
                      </div>
                      <button
                        onClick={() => setShowBranchModal(true)}
                        className="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1"
                      >
                        <Radio className="w-3.5 h-3.5" />
                        {tx(lang, 'All Branches', 'كل الفروع')}
                      </button>
                    </div>

                    {/* Embedded Live Branch Pulse Card */}
                    <div
                      className={`mb-4 p-4 rounded-2xl border ${
                        roadmap.matchedBranch.status === 'down'
                          ? 'bg-rose-50 border-rose-300'
                          : 'bg-[#0B1F3A] text-white border-slate-800'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <BranchStatusPill
                          status={roadmap.matchedBranch.status}
                          lang={lang}
                        />
                        <span
                          className={`text-[11px] font-semibold ${
                            roadmap.matchedBranch.status === 'down'
                              ? 'text-rose-700'
                              : 'text-slate-300'
                          }`}
                        >
                          {roadmap.matchedBranch.updatedText[lang]} (
                          {roadmap.matchedBranch.reporters}{' '}
                          {tx(lang, 'reports', 'بلاغ')})
                        </span>
                      </div>
                      <div
                        className={`font-extrabold text-sm flex items-center gap-1.5 ${
                          roadmap.matchedBranch.status === 'down'
                            ? 'text-rose-950'
                            : 'text-white'
                        }`}
                      >
                        <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                        {roadmap.matchedBranch.name[lang]}
                      </div>
                      <p
                        className={`text-xs mt-1.5 ${
                          roadmap.matchedBranch.status === 'down'
                            ? 'text-rose-900 font-bold'
                            : 'text-amber-200'
                        }`}
                      >
                        {roadmap.matchedBranch.alertNote[lang]}
                      </p>
                      <div
                        className={`mt-3 pt-2.5 border-t flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold ${
                          roadmap.matchedBranch.status === 'down'
                            ? 'border-rose-200 text-rose-800'
                            : 'border-white/10 text-slate-300'
                        }`}
                      >
                        <span>
                          ⏱ {tx(lang, 'Wait:', 'الانتظار:')}{' '}
                          {roadmap.matchedBranch.waitMins[lang]}
                        </span>
                        <span>
                          🕒 {tx(lang, 'Best:', 'أفضل وقت:')}{' '}
                          {roadmap.matchedBranch.bestHours[lang]}
                        </span>
                        <span>
                          {roadmap.matchedBranch.posStatus === 'working'
                            ? tx(lang, '💳 POS Working', '💳 فيزا شغالة')
                            : tx(lang, '💵 Cash Only', '💵 كاش فقط')}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {roadmap.offlineSteps.map((step) => {
                        const checked = !!checkedItems[step.id];
                        return (
                          <label
                            key={step.id}
                            className={`flex items-start gap-3 p-3.5 rounded-2xl border cursor-pointer transition-all ${
                              checked
                                ? 'bg-emerald-50/60 border-emerald-200'
                                : 'bg-slate-50/70 border-slate-200/80'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleChecklistItem(step.id)}
                              className="mt-1 w-4 h-4 rounded accent-emerald-600 cursor-pointer shrink-0"
                            />
                            <div>
                              <div
                                className={`text-sm font-bold ${
                                  checked
                                    ? 'line-through text-slate-400'
                                    : 'text-[#0B1F3A]'
                                }`}
                              >
                                {step.title}
                              </div>
                              <div className="text-xs text-slate-500 mt-0.5">
                                {step.detail}
                              </div>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Affiliate Callout */}
                <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-xl bg-amber-100 text-amber-700 shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800">
                        {roadmap.proc.affiliate.badge[lang]}
                      </span>
                      <h4 className="font-bold text-sm text-[#0B1F3A]">
                        {roadmap.proc.affiliate.title[lang]}
                      </h4>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {roadmap.proc.affiliate.desc[lang]}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() =>
                      triggerToast(
                        tx(
                          lang,
                          'Partner offer opened!',
                          'تم فتح عرض الشريك المعتمد!'
                        )
                      )
                    }
                    className="px-4 py-2 rounded-xl bg-white hover:bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold whitespace-nowrap"
                  >
                    {roadmap.proc.affiliate.cta[lang]}
                  </button>
                </div>

                {/* Do It For Me + Tawkeel Conversion Banner */}
                <div className="rounded-3xl bg-gradient-to-r from-[#0B1F3A] to-[#153561] text-white p-6 sm:p-8 shadow-lg flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="max-w-2xl">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold mb-2">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {tx(
                        lang,
                        '“Do It For Me!” Concierge Marketplace',
                        'خدمة "خلّصها لي" — المندوبين المعتمدين'
                      )}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-extrabold">
                      {tx(
                        lang,
                        'Too busy? Let a vetted, licensed agent handle this for you.',
                        'مشغول؟ خلّي مندوب مرخص ومعتمد يخلصلك المشوار بالكامل.'
                      )}
                    </h3>
                    <p className="text-sm text-slate-300 mt-1.5">
                      {tx(
                        lang,
                        'Save 40% vs. unregulated fixers + generate the exact safe Tawkeel wording in 1 click.',
                        'وفر ٤٠٪ مقارنة بالسماسرة + جهّز صيغة التوكيل الآمنة بضغطة زر.'
                      )}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3 shrink-0">
                    <button
                      onClick={() => setActiveTab('tawkeel')}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-sm"
                    >
                      <Scale className="w-4 h-4 text-emerald-400" />
                      <span>
                        {tx(
                          lang,
                          'Generate Exact Tawkeel',
                          'تجهيز صيغة التوكيل'
                        )}
                      </span>
                    </button>
                    <button
                      onClick={() => {
                        setMarketFilter(wizardData.procedureId);
                        setActiveTab('marketplace');
                      }}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-[#0B1F3A] font-extrabold text-sm shadow-md"
                    >
                      <span>
                        {tx(lang, 'Hire Licensed Agent', 'اطلب مندوب معتمد')}
                      </span>
                      <ForwardArrow className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </section>
        )}

        {/* ================================================================== */}
        {/* TAB 3 (NEW): SMART EXPIRY & RENEWAL VAULT ("MY DOCS" / محفظتي)     */}
        {/* ================================================================== */}
        {activeTab === 'vault' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  {tx(
                    lang,
                    'Retention Engine • Zero Late Fines',
                    'محرك المتابعة الذكي • وداعاً لغرامات التأخير'
                  )}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] mt-1">
                  {tx(
                    lang,
                    'Smart Expiry & Renewal Vault ("My Docs")',
                    'محفظة تجديد المستندات والتنبيهات الذكية'
                  )}
                </h2>
              </div>
              <button
                onClick={() => setShowAddDocModal(true)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B1F3A] hover:bg-[#132E52] text-white text-sm font-bold shadow-sm"
              >
                <Plus className="w-4 h-4 text-emerald-400" />
                <span>{tx(lang, 'Add Document', 'إضافة مستند جديد')}</span>
              </button>
            </div>

            {/* Privacy-First Banner */}
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex items-center gap-3 text-xs sm:text-sm text-emerald-950 font-semibold">
              <Lock className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>
                {tx(
                  lang,
                  'Privacy-First Design: No sensitive file uploads required — track expiry dates only, locally protected on your device.',
                  'خصوصية كاملة: لا نطلب رفع صور مستنداتك الحساسة — نتابع تواريخ الانتهاء فقط بأمان تام على جهازك.'
                )}
              </span>
            </div>

            {/* KPI Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
                <div className="text-xs font-bold text-slate-500">
                  {tx(lang, 'Tracked Documents', 'المستندات المتابَعة')}
                </div>
                <div className="text-3xl font-extrabold text-[#0B1F3A] mt-1">
                  {vaultDocs.length}
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-rose-200 p-5 shadow-xs">
                <div className="text-xs font-bold text-rose-600">
                  {tx(
                    lang,
                    'Urgent Renewals (<30 Days)',
                    'تجديدات عاجلة (أقل من ٣٠ يوم)'
                  )}
                </div>
                <div className="text-3xl font-extrabold text-rose-600 mt-1">
                  {urgentVaultCount}
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-amber-200 p-5 shadow-xs">
                <div className="text-xs font-bold text-amber-800">
                  {tx(
                    lang,
                    'Potential Late Fines Avoided',
                    'غرامات تأخير تم تجنبها'
                  )}
                </div>
                <div className="text-3xl font-extrabold text-[#0B1F3A] mt-1">
                  {tx(
                    lang,
                    `${totalFinesAvoided} EGP`,
                    `${totalFinesAvoided} ج.م`
                  )}
                </div>
              </div>
            </div>

            {/* Vault Document Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {vaultDocs.map((doc) => {
                const isUrgent = doc.daysLeft <= 30;
                const isSoon = doc.daysLeft > 30 && doc.daysLeft <= 60;
                const barPct = Math.max(
                  8,
                  Math.min(100, Math.round((doc.daysLeft / 365) * 100))
                );

                return (
                  <div
                    key={doc.id}
                    className={`bg-white rounded-3xl border-2 p-6 shadow-sm flex flex-col justify-between transition-all ${
                      isUrgent
                        ? 'border-rose-300'
                        : isSoon
                        ? 'border-amber-300'
                        : 'border-slate-200'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <div>
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${
                              isUrgent
                                ? 'bg-rose-100 text-rose-800'
                                : isSoon
                                ? 'bg-amber-100 text-amber-900'
                                : 'bg-emerald-100 text-emerald-800'
                            }`}
                          >
                            {isUrgent
                              ? tx(
                                  lang,
                                  `Urgent • ${doc.daysLeft} days left`,
                                  `عاجل • متبقي ${doc.daysLeft} يوم`
                                )
                              : isSoon
                              ? tx(
                                  lang,
                                  `Expiring Soon • ${doc.daysLeft} days left`,
                                  `قارب الانتهاء • متبقي ${doc.daysLeft} يوم`
                                )
                              : tx(
                                  lang,
                                  `Valid • ${doc.daysLeft} days left`,
                                  `ساري • متبقي ${doc.daysLeft} يوم`
                                )}
                          </span>
                          <h3 className="text-lg font-extrabold text-[#0B1F3A] mt-2">
                            {doc.label[lang]}
                          </h3>
                          <div className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>
                              {tx(lang, 'Expires:', 'تاريخ الانتهاء:')}{' '}
                              {doc.expiryDate}
                            </span>
                          </div>
                        </div>

                        {/* Reminder Toggle */}
                        <button
                          onClick={() =>
                            setVaultDocs((prev) =>
                              prev.map((d) =>
                                d.id === doc.id
                                  ? { ...d, reminderOn: !d.reminderOn }
                                  : d
                              )
                            )
                          }
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-bold border transition-colors ${
                            doc.reminderOn
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                              : 'bg-slate-50 text-slate-500 border-slate-200'
                          }`}
                        >
                          <Bell className="w-3.5 h-3.5" />
                          <span>
                            {doc.reminderOn
                              ? tx(lang, 'Alerts ON', 'التنبيه مفعّل')
                              : tx(lang, 'Alerts OFF', 'التنبيه متوقف')}
                          </span>
                        </button>
                      </div>

                      {/* Remaining Time Bar */}
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden my-3">
                        <div
                          className={`h-full rounded-full ${
                            isUrgent
                              ? 'bg-rose-500'
                              : isSoon
                              ? 'bg-amber-500'
                              : 'bg-emerald-500'
                          }`}
                          style={{ width: `${barPct}%` }}
                        />
                      </div>

                      <div
                        className={`p-3 rounded-xl text-xs font-semibold flex items-start gap-2 ${
                          isUrgent
                            ? 'bg-rose-50 text-rose-900 border border-rose-200'
                            : 'bg-slate-50 text-slate-600 border border-slate-200/80'
                        }`}
                      >
                        <AlertTriangle
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isUrgent ? 'text-rose-600' : 'text-amber-600'
                          }`}
                        />
                        <span>{doc.fineWarning[lang]}</span>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                      <span className="text-[11px] text-slate-400 font-semibold">
                        {tx(
                          lang,
                          '60-day & 14-day WhatsApp alerts',
                          'تنبيه واتساب قبل ٦٠ و١٤ يوم'
                        )}
                      </span>
                      <button
                        onClick={() =>
                          handleStartRenewalFromVault(doc.procedureId)
                        }
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B1F3A] hover:bg-[#132E52] text-white text-xs font-bold shadow-xs transition-colors"
                      >
                        <span>
                          {tx(lang, 'Start Renewal', 'ابدأ التجديد الآن')}
                        </span>
                        <ForwardArrow className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* TAB 4: AI DOCUMENT PRE-CHECK & AUTO-FILL GOVERNMENT FORMS          */}
        {/* ================================================================== */}
        {activeTab === 'precheck' && (
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                {tx(lang, 'Zero On-Site Rejections', 'وداعاً للرفض في الشباك')}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] mt-1">
                {tx(
                  lang,
                  'AI Document Pre-Check & Auto-Form Filler',
                  'فحص الأوراق بالذكاء الاصطناعي وملء الاستمارات تلقائياً'
                )}
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* LEFT: AI DOCUMENT VALIDATOR */}
              <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-extrabold text-lg text-[#0B1F3A] flex items-center gap-2">
                    <FileCheck2 className="w-5 h-5 text-emerald-600" />
                    {tx(
                      lang,
                      'AI Document Pre-Validator',
                      'فاحص الأوراق الذكي'
                    )}
                  </h3>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {tx(
                      lang,
                      'Arabic & English OCR',
                      'قراءة ذكية عربي وإنجليزي'
                    )}
                  </span>
                </div>

                <label className="block border-2 border-dashed border-slate-300 hover:border-emerald-500 rounded-2xl p-6 text-center cursor-pointer bg-slate-50/70 transition-all">
                  <input
                    type="file"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) runDocumentScan('national_id', file.name);
                    }}
                  />
                  <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center mx-auto mb-3 text-[#0B1F3A]">
                    <Upload className="w-5 h-5" />
                  </div>
                  <div className="font-bold text-sm text-[#0B1F3A]">
                    {tx(
                      lang,
                      'Click to upload National ID, Birth Certificate, or Degree',
                      'اضغط لرفع البطاقة، شهادة الميلاد، أو شهادة التخرج'
                    )}
                  </div>
                </label>

                <div className="mt-4">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                    {tx(
                      lang,
                      'Instant Live-Demo Samples',
                      'نماذج تجريبية فورية'
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => runDocumentScan('national_id')}
                      className="px-3 py-2 rounded-xl bg-[#0B1F3A] text-white text-xs font-bold"
                    >
                      {tx(
                        lang,
                        'Load Sample National ID',
                        'تجربة بطاقة رقم قومي'
                      )}
                    </button>
                    <button
                      onClick={() => runDocumentScan('birth_cert')}
                      className="px-3 py-2 rounded-xl bg-slate-100 text-[#0B1F3A] text-xs font-bold"
                    >
                      {tx(
                        lang,
                        'Load Sample Birth Certificate',
                        'تجربة شهادة ميلاد'
                      )}
                    </button>
                    <button
                      onClick={() => runDocumentScan('enrollment')}
                      className="px-3 py-2 rounded-xl bg-slate-100 text-[#0B1F3A] text-xs font-bold"
                    >
                      {tx(
                        lang,
                        'Load Sample University Letter',
                        'تجربة إثبات قيد'
                      )}
                    </button>
                  </div>
                </div>

                {scanState === 'scanning' && (
                  <div className="mt-6 p-5 rounded-2xl bg-[#0B1F3A] text-white space-y-3">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="flex items-center gap-2 text-emerald-400">
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        {tx(
                          lang,
                          'Khotwa AI Scanning Document...',
                          'جاري الفحص عبر خطوة AI...'
                        )}
                      </span>
                      <span>{scanProgressStep * 33}%</span>
                    </div>
                    <div className="h-2 bg-white/15 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-400 rounded-full transition-all duration-500"
                        style={{ width: `${scanProgressStep * 33}%` }}
                      />
                    </div>
                  </div>
                )}

                {scanState === 'done' && scanResult && (
                  <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                      <div className="font-extrabold text-sm text-[#0B1F3A]">
                        {scanResult.docType}
                      </div>
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold">
                        {scanResult.confidence}
                      </span>
                    </div>
                    {scanResult.passed.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 text-xs font-semibold text-emerald-900 bg-emerald-50 border border-emerald-200 p-2.5 rounded-xl"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                    <div className="flex items-start gap-2 text-xs font-bold text-amber-950 bg-amber-50 border border-amber-300 p-3 rounded-xl">
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>{scanResult.alert}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* RIGHT: AUTO-FILL GOVERNMENT FORM */}
              <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-extrabold text-lg text-[#0B1F3A] flex items-center gap-2">
                    <FileText className="w-5 h-5 text-amber-600" />
                    {tx(
                      lang,
                      'Auto-Fill Official Form Generator',
                      'تجهيز الاستمارات الرسمية'
                    )}
                  </h3>
                  <button
                    onClick={handleFillDemoForm}
                    className="text-xs font-bold px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200"
                  >
                    {tx(lang, 'Fill Demo Data', 'ملء بيانات تجريبية')}
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {tx(lang, 'Full Legal Name', 'الاسم الرباعي بالكامل')}
                    </label>
                    <input
                      type="text"
                      value={formFields.fullName}
                      onChange={(e) =>
                        setFormFields((f) => ({
                          ...f,
                          fullName: e.target.value,
                        }))
                      }
                      placeholder={tx(
                        lang,
                        'e.g., Youssef Samy El-Gamal',
                        'مثال: يوسف سامي الجمل'
                      )}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {tx(lang, '14-Digit National ID', 'الرقم القومي')}
                      </label>
                      <input
                        type="text"
                        maxLength={14}
                        value={formFields.nationalId}
                        onChange={(e) =>
                          setFormFields((f) => ({
                            ...f,
                            nationalId: e.target.value,
                          }))
                        }
                        placeholder="30605140102845"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {tx(lang, 'Governorate', 'المحافظة')}
                      </label>
                      <select
                        value={formFields.governorate}
                        onChange={(e) =>
                          setFormFields((f) => ({
                            ...f,
                            governorate: e.target.value,
                          }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                      >
                        {GOVERNORATES.filter((g) => g.id !== 'outside').map(
                          (g) => (
                            <option key={g.id} value={g.id}>
                              {g[lang]}
                            </option>
                          )
                        )}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {tx(lang, 'Official Form Type', 'نوع الاستمارة')}
                    </label>
                    <select
                      value={formFields.procedure}
                      onChange={(e) =>
                        setFormFields((f) => ({
                          ...f,
                          procedure: e.target.value,
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                    >
                      {WIZARD_PROCEDURES.slice(0, 5).map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name[lang]}
                        </option>
                      ))}
                    </select>
                  </div>
                  <button
                    onClick={() => {
                      if (!formFields.fullName) handleFillDemoForm();
                      setPdfPaid(false);
                      setShowPdfModal(true);
                    }}
                    className="w-full py-3 rounded-xl bg-[#0B1F3A] hover:bg-[#132E52] text-white font-bold text-sm shadow-sm flex items-center justify-center gap-2"
                  >
                    <FileText className="w-4 h-4" />
                    <span>
                      {tx(
                        lang,
                        'Generate Official Form Preview',
                        'معاينة الاستمارة الرسمية الجاهزة'
                      )}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* TAB 5 (NEW): EXACT TAWKEEL (توكيل) WORDING GENERATOR               */}
        {/* ================================================================== */}
        {activeTab === 'tawkeel' && (
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                {tx(
                  lang,
                  'Real Estate Publicity (الشهر العقاري) Ready',
                  'جاهز للتوثيق في الشهر العقاري المصري'
                )}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] mt-1">
                {tx(
                  lang,
                  'Exact Tawkeel (توكيل) Wording Generator',
                  'مولّد صيغة التوكيل القانوني المعتمدة'
                )}
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                {tx(
                  lang,
                  'Never get rejected at a government office over a missing legal clause—while protecting yourself from unauthorized sales.',
                  'لا تضيّع مشوار الشهر العقاري بسبب كلمة ناقصة — صيغة قانونية دقيقة تحمي حقوقك وتمنع البيع بدون إذنك.'
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* LEFT: INTERACTIVE BUILDER (5 cols) */}
              <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    {tx(
                      lang,
                      '1. Select Procedure Scope',
                      '١. اختر نطاق التوكيل'
                    )}
                  </label>
                  <div className="space-y-2">
                    {TAWKEEL_SCOPES.map((sc) => (
                      <button
                        key={sc.id}
                        onClick={() => setTawkeelScopeId(sc.id)}
                        className={`w-full p-3.5 rounded-2xl border-2 text-start transition-all ${
                          tawkeelScopeId === sc.id
                            ? 'border-[#0B1F3A] bg-slate-50 shadow-xs'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-xs sm:text-sm text-[#0B1F3A]">
                            {sc.label[lang]}
                          </span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 shrink-0">
                            {sc.tag[lang]}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 pt-2 border-t border-slate-100">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {tx(
                        lang,
                        '2. Parties Details',
                        '٢. بيانات الموكل والوكيل'
                      )}
                    </label>
                    <button
                      onClick={() => {
                        setTawkeelForm((f) => ({
                          ...f,
                          agentName:
                            'طارق المصري (مندوب خطوة المعتمد #EG-LIC-4821)',
                        }));
                        triggerToast(
                          tx(
                            lang,
                            'Verified Khotwa Agent auto-filled!',
                            'تم ملء بيانات مندوب خطوة المعتمد!'
                          )
                        );
                      }}
                      className="text-[11px] font-bold text-emerald-700 hover:underline"
                    >
                      {tx(
                        lang,
                        'Auto-fill Verified Khotwa Agent',
                        'ملء مندوب خطوة المعتمد'
                      )}
                    </button>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {tx(lang, 'Principal Name (الموكل)', 'اسم الموكل (أنت)')}
                    </label>
                    <input
                      type="text"
                      value={tawkeelForm.principalName}
                      onChange={(e) =>
                        setTawkeelForm((f) => ({
                          ...f,
                          principalName: e.target.value,
                        }))
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {tx(
                        lang,
                        'Principal 14-Digit National ID',
                        'الرقم القومي للموكل (١٤ رقم)'
                      )}
                    </label>
                    <input
                      type="text"
                      maxLength={14}
                      value={tawkeelForm.principalId}
                      onChange={(e) =>
                        setTawkeelForm((f) => ({
                          ...f,
                          principalId: e.target.value,
                        }))
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {tx(
                        lang,
                        'Agent / Attorney Name (الوكيل)',
                        'اسم الوكيل / المندوب'
                      )}
                    </label>
                    <input
                      type="text"
                      value={tawkeelForm.agentName}
                      onChange={(e) =>
                        setTawkeelForm((f) => ({
                          ...f,
                          agentName: e.target.value,
                        }))
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                    />
                  </div>
                </div>

                {/* Safety Toggles */}
                <div className="space-y-2.5 pt-2 border-t border-slate-100">
                  <label className="flex items-center justify-between gap-2 p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 cursor-pointer">
                    <span className="text-xs font-bold text-emerald-950">
                      {tx(
                        lang,
                        'Single-Purpose Restricted Scope (Recommended)',
                        'تقييد التوكيل بهذا الإجراء فقط (موصى به)'
                      )}
                    </span>
                    <input
                      type="checkbox"
                      checked={tawkeelForm.restricted}
                      onChange={(e) =>
                        setTawkeelForm((f) => ({
                          ...f,
                          restricted: e.target.checked,
                        }))
                      }
                      className="w-4 h-4 accent-emerald-600"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                    <span className="text-xs font-bold text-slate-800">
                      {tx(
                        lang,
                        'Authorize Receipt of Original Docs (حق الاستلام)',
                        'منح حق استلام أصول المستندات (حق الاستلام)'
                      )}
                    </span>
                    <input
                      type="checkbox"
                      checked={tawkeelForm.allowReceipt}
                      onChange={(e) =>
                        setTawkeelForm((f) => ({
                          ...f,
                          allowReceipt: e.target.checked,
                        }))
                      }
                      className="w-4 h-4 accent-emerald-600"
                    />
                  </label>
                </div>
              </div>

              {/* RIGHT: LIVE OFFICIAL ARABIC LEGAL PREVIEW (7 cols) */}
              <div className="lg:col-span-7 space-y-5">
                <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <Scale className="w-5 h-5 text-amber-600" />
                      <h3 className="font-extrabold text-[#0B1F3A] text-base">
                        {tx(
                          lang,
                          'Official Arabic Legal Wording (الصيغة القانونية المعتمدة)',
                          'الصيغة القانونية المعتمدة للشهر العقاري'
                        )}
                      </h3>
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900">
                      {tx(lang, 'Notarization Ready', 'جاهزة للتوثيق')}
                    </span>
                  </div>

                  {/* Crisp RTL Arabic Document Box */}
                  <div
                    dir="rtl"
                    style={{ fontFamily: "'Cairo', system-ui, sans-serif" }}
                    className="mt-4 p-5 sm:p-6 rounded-2xl bg-[#FFFDF8] border-2 border-amber-200/80 shadow-inner"
                  >
                    <div className="text-center border-b border-amber-200 pb-3 mb-4">
                      <div className="text-xs font-bold text-slate-500">
                        جمهورية مصر العربية • وزارة العدل • مصلحة الشهر العقاري
                        والتوثيق
                      </div>
                      <div className="text-base sm:text-lg font-extrabold text-[#0B1F3A] mt-1">
                        {activeTawkeelScope.titleAr}
                      </div>
                    </div>
                    <p className="text-sm sm:text-base leading-loose text-slate-800 font-semibold">
                      {generatedTawkeelText}
                    </p>
                  </div>

                  {/* English Plain-Language Breakdown when UI is in English */}
                  {lang === 'en' && (
                    <div className="mt-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                      <div className="text-xs font-extrabold text-[#0B1F3A] mb-2">
                        Plain-Language English Breakdown (Why Arabic is
                        required):
                      </div>
                      <p className="text-xs text-slate-500 mb-2">
                        Egyptian Real Estate Publicity (الشهر العقاري) only
                        notarizes Arabic legal text. Here is what your generated
                        Tawkeel covers:
                      </p>
                      <ul className="space-y-1.5 text-xs text-slate-700">
                        {activeTawkeelScope.englishBreakdown.map((pt, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => {
                        navigator.clipboard?.writeText(generatedTawkeelText);
                        setCopiedTawkeel(true);
                        triggerToast(
                          tx(
                            lang,
                            'Official Arabic Tawkeel copied!',
                            'تم نسخ صيغة التوكيل الرسمية!'
                          )
                        );
                        setTimeout(() => setCopiedTawkeel(false), 2500);
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B1F3A] hover:bg-[#132E52] text-white text-xs font-bold"
                    >
                      {copiedTawkeel ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                      <span>
                        {copiedTawkeel
                          ? tx(lang, 'Copied!', 'تم النسخ!')
                          : tx(
                              lang,
                              'Copy Official Arabic Text',
                              'نسخ الصيغة القانونية'
                            )}
                      </span>
                    </button>
                    <button
                      onClick={() => setShowTawkeelPrintModal(true)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0B1F3A] text-xs font-bold"
                    >
                      <Printer className="w-4 h-4" />
                      <span>
                        {tx(lang, 'Print / Export Sheet', 'طباعة / تصدير')}
                      </span>
                    </button>
                    <button
                      onClick={() => setActiveTab('marketplace')}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold ms-auto"
                    >
                      <span>
                        {tx(
                          lang,
                          'Hire Agent with This Tawkeel',
                          'اطلب مندوب بهذا التوكيل'
                        )}
                      </span>
                      <ForwardArrow className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Anti-Rejection Guardrails */}
                <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-5">
                  <h4 className="font-extrabold text-sm text-emerald-950 flex items-center gap-2 mb-3">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    {tx(
                      lang,
                      'Anti-Rejection Legal Guardrails Included',
                      'ضمانات قانونية مدمجة لمنع الرفض وحماية حقوقك'
                    )}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {activeTawkeelScope.guardrails.map((g, i) => (
                      <div
                        key={i}
                        className="bg-white p-3 rounded-xl border border-emerald-200/80 text-xs font-semibold text-slate-700"
                      >
                        ✅ {g[lang]}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* TAB 6: LICENSED AGENT MARKETPLACE & LIVE ORDER TRACKER             */}
        {/* ================================================================== */}
        {activeTab === 'marketplace' && (
          <div className="space-y-6">
            <div className="rounded-3xl bg-gradient-to-r from-amber-50 to-emerald-50 border border-amber-200/80 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="p-3 rounded-2xl bg-[#0B1F3A] text-amber-400 shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1F3A]">
                    {tx(
                      lang,
                      '“Do It For Me!” Licensed Agent Marketplace',
                      'سوق المندوبين المعتمدين "خلّصها لي"'
                    )}
                  </h2>
                  <p className="text-sm text-slate-700 mt-1">
                    <strong>
                      {tx(
                        lang,
                        'Save up to 40% vs. unregulated fixers',
                        'وفر حتى ٤٠٪ مقارنة بالسماسرة'
                      )}
                    </strong>{' '}
                    {tx(
                      lang,
                      '— transparent pricing, vetted Egyptian agents, and Khotwa escrow protection.',
                      '— أسعار شفافة ومندوبون مرخصون وضمان كامل للمدفوعات.'
                    )}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  onClick={handleLoadEscrowDemoOrder}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-white bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 rounded-xl shadow-sm transition-colors"
                >
                  <Receipt className="w-4 h-4" />
                  <span>
                    {tx(
                      lang,
                      'Preview Active Escrow Demo Order',
                      'معاينة طلب نشط بالضمان'
                    )}
                  </span>
                </button>
                <button
                  onClick={() => setActiveTab('tawkeel')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B1F3A] bg-white hover:bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200"
                >
                  <Scale className="w-4 h-4 text-emerald-600" />
                  <span>
                    {tx(lang, 'Need a Safe Tawkeel?', 'محتاج صيغة توكيل آمنة؟')}
                  </span>
                </button>
              </div>
            </div>

            {/* Live Order Tracker + NEW Escrow Receipt Verification */}
            {activeOrder && activeOrderAgent && (
              <div className="bg-white rounded-3xl border-2 border-emerald-500 p-6 shadow-md space-y-5">
                {/* Escrow Protection Status Banner */}
                <div
                  className={`rounded-2xl p-4 border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    activeOrder.escrowStatus === 'released'
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                      : activeOrder.escrowStatus === 'frozen'
                      ? 'bg-rose-50 border-rose-300 text-rose-950'
                      : 'bg-[#0B1F3A] border-slate-800 text-white'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {activeOrder.escrowStatus === 'released' ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    ) : activeOrder.escrowStatus === 'frozen' ? (
                      <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                    ) : (
                      <Lock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    )}
                    <div className="text-xs sm:text-sm font-bold">
                      {activeOrder.escrowStatus === 'released' &&
                        tx(
                          lang,
                          `Payment Released to Agent (${
                            activeOrderAgent.feeDisplay.en
                          }) — Verified at ${
                            activeOrder.releasedAt || 'just now'
                          }`,
                          `تم تحرير المبلغ للمندوب (${
                            activeOrderAgent.feeDisplay.ar
                          }) — تم التأكيد الساعة ${
                            activeOrder.releasedAt || 'الآن'
                          }`
                        )}
                      {activeOrder.escrowStatus === 'frozen' &&
                        tx(
                          lang,
                          'Escrow Frozen — Dispute Under Review (Khotwa Support Notified)',
                          'تم تجميد المبلغ بالضمان — جاري مراجعة البلاغ (تم إبلاغ دعم خطوة)'
                        )}
                      {activeOrder.escrowStatus === 'locked' &&
                        tx(
                          lang,
                          `${activeOrderAgent.feeDisplay.en} Locked in Khotwa Escrow — Released only after you verify the official stamped receipt`,
                          `${activeOrderAgent.feeDisplay.ar} محجوزة في ضمان خطوة — لا تُصرف للمندوب إلا بعد فحصك للإيصال الحكومي المختوم`
                        )}
                    </div>
                  </div>
                  {activeOrder.escrowStatus === 'frozen' && (
                    <button
                      onClick={() =>
                        setActiveOrder((prev) => ({
                          ...prev,
                          escrowStatus: 'locked',
                        }))
                      }
                      className="px-3 py-1.5 rounded-lg bg-white border border-rose-300 text-rose-800 text-xs font-bold shrink-0"
                    >
                      {tx(lang, 'Resume Verification', 'استئناف التحقق')}
                    </button>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                        {tx(lang, 'Live Order Tracker', 'تتبع الطلب المباشر')}
                      </span>
                      <span className="font-mono text-xs font-bold text-slate-500">
                        #{activeOrder.id}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-[#0B1F3A] mt-1">
                      {activeOrderProc?.name[lang]} —{' '}
                      {activeOrderAgent.name[lang]}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        setActiveOrder((prev) => ({
                          ...prev,
                          stage: Math.min(3, prev.stage + 1),
                        }))
                      }
                      disabled={activeOrder.stage >= 3}
                      className="px-3.5 py-2 rounded-xl bg-[#0B1F3A] hover:bg-[#14325B] disabled:opacity-40 text-white text-xs font-bold"
                    >
                      {activeOrder.stage >= 3
                        ? tx(lang, 'Order Completed ✓', 'تم إتمام الطلب ✓')
                        : tx(
                            lang,
                            'Simulate Next Stage →',
                            'محاكاة المرحلة التالية ←'
                          )}
                    </button>
                    <button
                      onClick={() => setActiveOrder(null)}
                      className="p-2 rounded-xl text-slate-400 hover:bg-slate-100"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    tx(lang, '1. Agent Assigned', '١. تعيين المندوب'),
                    tx(lang, '2. Docs Verified', '٢. مراجعة الأوراق'),
                    tx(
                      lang,
                      '3. Submitted & Receipt Uploaded',
                      '٣. التقديم ورفع الإيصال'
                    ),
                    tx(
                      lang,
                      '4. Delivered & Escrow Released',
                      '٤. التسليم وتحرير الضمان'
                    ),
                  ].map((label, idx) => {
                    const done = idx <= activeOrder.stage;
                    return (
                      <div
                        key={idx}
                        className={`p-3.5 rounded-2xl border ${
                          done
                            ? 'bg-emerald-50 border-emerald-300'
                            : 'bg-slate-50 border-slate-200 opacity-60'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                              done
                                ? 'bg-emerald-600 text-white'
                                : 'bg-slate-200 text-slate-500'
                            }`}
                          >
                            {done ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                          </div>
                          <span className="font-bold text-xs text-[#0B1F3A]">
                            {label}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Stage 3+ Highlighted Stamped Receipt Verification Card */}
                {activeOrder.stage >= 2 && (
                  <div className="rounded-2xl bg-gradient-to-r from-emerald-50 to-amber-50 border-2 border-emerald-300 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="p-2.5 rounded-xl bg-white border border-emerald-200 text-emerald-700 shadow-xs shrink-0">
                        <Receipt className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800">
                          {tx(
                            lang,
                            'Escrow Verification Ready',
                            'جاهز لمراجعة الضمان'
                          )}
                        </span>
                        <h4 className="font-extrabold text-sm sm:text-base text-[#0B1F3A]">
                          {tx(
                            lang,
                            'Official Stamped Government Receipt Uploaded (إيصال السداد الحكومي المختوم)',
                            'تم رفع إيصال السداد الحكومي المختوم'
                          )}
                        </h4>
                        <p className="text-xs text-slate-600 mt-0.5">
                          {tx(
                            lang,
                            `Serial #${activeOrder.receiptSerial} • AI Verified Stamp & Official Tariff`,
                            `رقم الإيصال #${activeOrder.receiptSerial} • تم التحقق من الخاتم والتعريفة بالذكاء الاصطناعي`
                          )}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setShowReceiptModal(true)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B1F3A] hover:bg-[#132E52] text-white text-xs font-extrabold shadow-sm shrink-0"
                    >
                      <FileCheck2 className="w-4 h-4 text-emerald-400" />
                      <span>
                        {tx(
                          lang,
                          'Inspect Stamped Receipt',
                          'فحص الإيصال المختوم'
                        )}
                      </span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Agent Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {filteredAgents.map((agent) => (
                <div
                  key={agent.id}
                  className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 rounded-2xl ${agent.avatarBg} text-white font-extrabold flex items-center justify-center text-base shrink-0`}
                      >
                        {agent.initials}
                      </div>
                      <div>
                        <div className="flex items-center gap-1">
                          <h3 className="font-extrabold text-[#0B1F3A] text-base">
                            {agent.name[lang]}
                          </h3>
                          <BadgeCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                        </div>
                        <p className="text-xs text-slate-500">
                          {agent.role[lang]}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                      <span className="inline-flex items-center gap-1 font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                        <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        {agent.rating} ({agent.orders})
                      </span>
                      <span className="font-mono text-[11px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                        {agent.licenseId}
                      </span>
                    </div>

                    <p className="mt-3 text-xs text-slate-600">
                      {agent.verifiedNote[lang]}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <div className="flex items-end justify-between mb-3">
                      <div>
                        <div className="text-[11px] text-slate-400 line-through">
                          {tx(lang, 'Fixer avg:', 'متوسط السماسرة:')}{' '}
                          {agent.fixerAvg[lang]}
                        </div>
                        <div className="text-xl font-extrabold text-[#0B1F3A]">
                          {agent.feeDisplay[lang]}
                        </div>
                      </div>
                      <div className="text-xs font-bold text-emerald-700">
                        {agent.turnaround[lang]}
                      </div>
                    </div>
                    <button
                      onClick={() => setBookingAgentId(agent.id)}
                      className="w-full py-2.5 rounded-xl bg-[#0B1F3A] hover:bg-[#132E52] text-white font-bold text-sm"
                    >
                      {tx(lang, 'Book Agent', 'احجز المندوب')}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* TAB 7: B2B SME & EXPAT HUB                                         */}
        {/* ================================================================== */}
        {activeTab === 'b2b' && (
          <div className="space-y-10">
            <section>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
                {tx(
                  lang,
                  'High-Margin Expat Stream (USD)',
                  'باقات المصريين بالخارج (بالدولار)'
                )}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] mt-1 mb-5">
                {tx(
                  lang,
                  'Egyptians Abroad — Remote Concierge Packages',
                  'خدمات التوثيق والشحن للمصريين بالخارج'
                )}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {EXPAT_PACKAGES.map((pkg, idx) => (
                  <div
                    key={idx}
                    className={`rounded-3xl p-6 flex flex-col justify-between border ${
                      pkg.popular
                        ? 'bg-[#0B1F3A] text-white border-[#0B1F3A] shadow-xl'
                        : 'bg-white text-slate-900 border-slate-200 shadow-sm'
                    }`}
                  >
                    <div>
                      <h3 className="text-lg font-extrabold">{pkg.name}</h3>
                      <div className="mt-2 text-3xl font-extrabold text-amber-500">
                        {pkg.price}
                      </div>
                      <p
                        className={`text-xs mt-2 ${
                          pkg.popular ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {pkg.desc}
                      </p>
                      <ul className="mt-5 space-y-2.5 text-xs">
                        {pkg.features.map((f, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      onClick={() => setSelectedExpatPkgIndex(idx)}
                      className={`mt-6 w-full py-3 rounded-xl font-bold text-sm ${
                        pkg.popular
                          ? 'bg-amber-500 hover:bg-amber-400 text-[#0B1F3A]'
                          : 'bg-[#0B1F3A] hover:bg-[#132E52] text-white'
                      }`}
                    >
                      {tx(lang, 'Request Expat Package', 'اطلب باقة المغتربين')}
                    </button>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                {tx(
                  lang,
                  'Recurring B2B Revenue Stream (EGP / Month)',
                  'اشتراكات الشركات الناشئة والمتوسطة (B2B)'
                )}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] mt-1 mb-5">
                {tx(
                  lang,
                  'SME & Startup Compliance Retainers',
                  'باقات الالتزام الحكومي للشركات'
                )}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    tier: tx(lang, 'Starter SME', 'باقة الشركات الناشئة'),
                    price: tx(lang, '3,000 EGP', '٣,٠٠٠ ج.م'),
                    team: tx(lang, 'Up to 10 staff', 'حتى ١٠ موظفين'),
                  },
                  {
                    tier: tx(lang, 'Growth Company', 'باقة الشركات النامية'),
                    price: tx(lang, '5,500 EGP', '٥,٥٠٠ ج.م'),
                    team: tx(lang, '11–40 staff', '١١–٤٠ موظف'),
                  },
                  {
                    tier: tx(
                      lang,
                      'Enterprise Compliance',
                      'باقة الشركات الكبرى'
                    ),
                    price: tx(lang, '8,000 EGP', '٨,٠٠٠ ج.م'),
                    team: tx(lang, '40+ staff', '+٤٠ موظف'),
                  },
                ].map((plan, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <h3 className="font-extrabold text-lg text-[#0B1F3A]">
                          {plan.tier}
                        </h3>
                        <span className="text-[11px] font-bold bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full">
                          {plan.team}
                        </span>
                      </div>
                      <div className="mt-3 text-3xl font-extrabold text-[#0B1F3A]">
                        {plan.price}{' '}
                        <span className="text-xs font-normal text-slate-500">
                          / {tx(lang, 'mo', 'شهر')}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-3">
                        {tx(
                          lang,
                          'Covers Ta’meenat (Social Insurance), Tax Card renewals, Commercial Registry, and Work Permits.',
                          'تشمل التأمينات الاجتماعية، البطاقة الضريبية، السجل التجاري، وتصاريح العمل.'
                        )}
                      </p>
                    </div>
                    <button
                      onClick={() =>
                        triggerToast(
                          tx(
                            lang,
                            `B2B Demo booked for ${plan.tier}!`,
                            `تم حجز جلسة تعريفية لـ ${plan.tier}!`
                          )
                        )
                      }
                      className="mt-6 w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm"
                    >
                      {tx(lang, 'Book B2B Demo', 'احجز جلسة تعريفية')}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white py-6 px-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="font-bold text-[#0B1F3A]">
            {tx(
              lang,
              '© 2026 Khotwa (خطوة) Egypt — Step-by-Step GovTech Platform',
              '© ٢٠٢٦ خطوة (Khotwa) — المنصة الذكية للخدمات الحكومية بمصر'
            )}
          </span>
          <span>
            {tx(
              lang,
              'Interactive Startup Prototype • Shark Tank "Lite" Pitch',
              'نموذج أولي تفاعلي • عرض Shark Tank "Lite"'
            )}
          </span>
        </div>
      </footer>

      {/* ==================================================================== */}
      {/* FLOATING "ASK KHOTWA AI" BUTTON                                      */}
      {/* ==================================================================== */}
      {!chatOpen && (
        <button
          onClick={() => setChatOpen(true)}
          className={`fixed bottom-5 z-40 inline-flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-[#0B1F3A] hover:bg-[#132E52] text-white font-bold text-sm shadow-2xl border border-slate-700 transition-transform hover:scale-105 ${
            isRTL ? 'left-5' : 'right-5'
          }`}
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <MessageSquare className="w-4 h-4 text-emerald-400" />
          <span>{tx(lang, 'Ask Khotwa AI', 'اسأل خطوة AI')}</span>
        </button>
      )}

      {/* ==================================================================== */}
      {/* BILINGUAL AI ASSISTANT DRAWER                                        */}
      {/* ==================================================================== */}
      {chatOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-s border-slate-200">
            <div className="p-4 bg-[#0B1F3A] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <div className="font-bold text-sm">
                    {tx(lang, 'Khotwa AI Assistant', 'مساعد خطوة AI الذكي')}
                  </div>
                  <div className="text-[11px] text-slate-300">
                    {tx(
                      lang,
                      'Egyptian Paperwork Expert',
                      'خبير الإجراءات الحكومية بمصر'
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center bg-white/10 rounded-lg p-0.5 text-[11px] font-bold">
                  <button
                    onClick={() => setChatLang('en')}
                    className={`px-2 py-1 rounded-md ${
                      chatLang === 'en'
                        ? 'bg-white text-[#0B1F3A]'
                        : 'text-slate-300'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    onClick={() => setChatLang('ar')}
                    className={`px-2 py-1 rounded-md ${
                      chatLang === 'ar'
                        ? 'bg-emerald-500 text-white'
                        : 'text-slate-300'
                    }`}
                  >
                    مصري
                  </button>
                </div>
                <button
                  onClick={() => setChatOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    dir={msg.isArabic ? 'rtl' : 'ltr'}
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-xs ${
                      msg.sender === 'user'
                        ? 'bg-[#0B1F3A] text-white'
                        : 'bg-white text-slate-800 border border-slate-200'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="text-xs text-slate-500 font-semibold px-2">
                  {tx(
                    chatLang,
                    'Khotwa AI is typing...',
                    'خطوة AI يكتب الآن...'
                  )}
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* 4 Edge-Case Prompt Chips */}
            <div className="px-4 py-2.5 bg-white border-t border-slate-100 space-y-1.5">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {tx(
                  lang,
                  'Try a Real Egyptian Edge-Case:',
                  'جرّب أحد الأسئلة الشائعة:'
                )}
              </div>
              <div className="flex flex-col gap-1.5">
                {[
                  'Can I renew my passport if my National ID expired?',
                  'ينفع أطلع رخصة قيادة وأنا عندي ١٨ سنة بس لسه طالب؟',
                  'How do I authenticate my degree from abroad?',
                  'Is the system down at Abbasiya / how to write a car Tawkeel?',
                ].map((chip) => (
                  <button
                    key={chip}
                    onClick={() => handleSendChat(chip)}
                    dir={/[\u0600-\u06FF]/.test(chip) ? 'rtl' : 'ltr'}
                    className="text-start text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-emerald-50 border border-slate-200/80 truncate"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendChat();
              }}
              className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder={tx(
                  chatLang,
                  'Ask any Egyptian paperwork question...',
                  'اكتب سؤالك بالمصري هنا...'
                )}
                dir={chatLang === 'ar' ? 'rtl' : 'ltr'}
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]"
              />
              <button
                type="submit"
                className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL A (NEW): FULL INTERACTIVE LIVE BRANCH PULSE MONITOR            */}
      {/* ==================================================================== */}
      {showBranchModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden border border-slate-200">
            <div className="px-6 py-4 bg-[#0B1F3A] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Radio className="w-5 h-5 text-emerald-400 animate-pulse" />
                <div>
                  <h3 className="font-extrabold text-base">
                    {tx(
                      lang,
                      'Live Branch Pulse — “Waze for Government Offices”',
                      'نبض المصالح المباشر — حالة السيستم والزحام'
                    )}
                  </h3>
                  <p className="text-xs text-slate-300">
                    {tx(
                      lang,
                      'Filter by governorate & office type, or report live status yourself.',
                      'فلتر حسب المحافظة ونوع المصلحة، أو بلّغ عن حالة الفرع الآن.'
                    )}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowBranchModal(false)}
                className="p-1.5 rounded-lg hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Filters */}
            <div className="px-6 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center gap-3">
              <select
                value={branchGovFilter}
                onChange={(e) => setBranchGovFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-[#0B1F3A]"
              >
                <option value="all">
                  {tx(lang, 'All Governorates', 'كل المحافظات')}
                </option>
                <option value="new_cairo">
                  {tx(
                    lang,
                    'New Cairo / New Capital',
                    'القاهرة الجديدة / العاصمة'
                  )}
                </option>
                <option value="cairo">{tx(lang, 'Cairo', 'القاهرة')}</option>
                <option value="giza">{tx(lang, 'Giza', 'الجيزة')}</option>
                <option value="alexandria">
                  {tx(lang, 'Alexandria', 'الإسكندرية')}
                </option>
              </select>

              <select
                value={branchTypeFilter}
                onChange={(e) => setBranchTypeFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-[#0B1F3A]"
              >
                <option value="all">
                  {tx(lang, 'All Office Types', 'كل المصالح')}
                </option>
                <option value="traffic">
                  {tx(lang, 'Traffic / المرور', 'وحدات المرور')}
                </option>
                <option value="passports">
                  {tx(lang, 'Passports / الجوازات', 'مكاتب الجوازات')}
                </option>
                <option value="civil">
                  {tx(lang, 'Civil Registry / السجل المدني', 'السجل المدني')}
                </option>
                <option value="notary">
                  {tx(
                    lang,
                    'Real Estate Publicity / الشهر العقاري',
                    'الشهر العقاري'
                  )}
                </option>
              </select>
            </div>

            {/* Branch List */}
            <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredBranches.map((br) => (
                <div
                  key={br.id}
                  className={`rounded-2xl border p-4 flex flex-col justify-between ${
                    br.status === 'down'
                      ? 'bg-rose-50/70 border-rose-200'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <BranchStatusPill status={br.status} lang={lang} />
                      <span className="text-[10px] font-bold text-slate-400">
                        {br.updatedText[lang]} • {br.reporters}
                      </span>
                    </div>
                    <h4 className="font-extrabold text-sm text-[#0B1F3A]">
                      {br.name[lang]}
                    </h4>
                    <p className="text-xs text-slate-600 mt-1">
                      {br.alertNote[lang]}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-bold text-slate-600">
                      <span className="bg-slate-100 px-2 py-0.5 rounded-md">
                        ⏱ {br.waitMins[lang]}
                      </span>
                      <span className="bg-slate-100 px-2 py-0.5 rounded-md">
                        🕒 {br.bestHours[lang]}
                      </span>
                      <span className="bg-slate-100 px-2 py-0.5 rounded-md">
                        {br.posStatus === 'working'
                          ? tx(lang, '💳 Visa/Meeza', '💳 فيزا وميزة')
                          : tx(lang, '💵 Cash Only', '💵 كاش فقط')}
                      </span>
                    </div>
                  </div>

                  {/* Interactive Live Report Widget */}
                  {reportingBranchId === br.id ? (
                    <div className="mt-4 pt-3 border-t border-slate-200 space-y-2.5 bg-slate-50 p-3 rounded-xl">
                      <div className="text-xs font-extrabold text-[#0B1F3A]">
                        {tx(
                          lang,
                          'Update Live Status:',
                          'حدّث حالة الفرع الآن:'
                        )}
                      </div>
                      <div className="grid grid-cols-3 gap-1.5">
                        {[
                          {
                            id: 'working',
                            label: tx(lang, '🟢 Working', '🟢 شغال'),
                          },
                          { id: 'slow', label: tx(lang, '🟡 Slow', '🟡 زحمة') },
                          { id: 'down', label: tx(lang, '🔴 Down', '🔴 واقع') },
                        ].map((opt) => (
                          <button
                            key={opt.id}
                            onClick={() =>
                              setReportDraft((d) => ({ ...d, status: opt.id }))
                            }
                            className={`py-1.5 rounded-lg text-[11px] font-bold border ${
                              reportDraft.status === opt.id
                                ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                                : 'bg-white text-slate-700 border-slate-200'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleSubmitBranchReport(br.id)}
                          className="flex-1 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold"
                        >
                          {tx(lang, 'Submit Live Update', 'إرسال التحديث')}
                        </button>
                        <button
                          onClick={() => setReportingBranchId(null)}
                          className="px-3 py-1.5 rounded-lg bg-slate-200 text-slate-700 text-xs font-bold"
                        >
                          {tx(lang, 'Cancel', 'إلغاء')}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        setReportingBranchId(br.id);
                        setReportDraft({
                          status: br.status,
                          waitMins: '~15 mins',
                          posStatus: br.posStatus,
                        });
                      }}
                      className="mt-4 w-full py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-[#0B1F3A]"
                    >
                      {tx(lang, 'Report Live Status', 'بلّغ عن حالة الفرع')}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL B (NEW): ADD DOCUMENT TO EXPIRY VAULT                          */}
      {/* ==================================================================== */}
      {showAddDocModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <form
            onSubmit={handleAddVaultDoc}
            className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-lg text-[#0B1F3A]">
                {tx(
                  lang,
                  'Add Document to Vault',
                  'إضافة مستند لمحفظة التجديد'
                )}
              </h3>
              <button
                type="button"
                onClick={() => setShowAddDocModal(false)}
                className="p-1 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {tx(lang, 'Document Type', 'نوع المستند')}
              </label>
              <select
                value={newDocForm.type}
                onChange={(e) =>
                  setNewDocForm((f) => ({ ...f, type: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
              >
                <option value="national_id">
                  {tx(lang, 'National ID', 'بطاقة الرقم القومي')}
                </option>
                <option value="passport_renewal">
                  {tx(lang, 'Egyptian Passport', 'جواز السفر')}
                </option>
                <option value="car_registration">
                  {tx(lang, 'Car License', 'رخصة السيارة')}
                </option>
                <option value="drivers_license">
                  {tx(lang, "Driver's License", 'رخصة القيادة')}
                </option>
                <option value="commercial_registry">
                  {tx(lang, 'Commercial Registry', 'السجل التجاري')}
                </option>
                <option value="military_permit">
                  {tx(lang, 'Military Travel Permit', 'تصريح السفر للتجنيد')}
                </option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {tx(lang, 'Custom Label (Optional)', 'اسم مخصص (اختياري)')}
              </label>
              <input
                type="text"
                value={newDocForm.label}
                onChange={(e) =>
                  setNewDocForm((f) => ({ ...f, label: e.target.value }))
                }
                placeholder={tx(
                  lang,
                  'e.g., Dad’s Car License',
                  'مثال: رخصة عربية والدي'
                )}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {tx(lang, 'Expiry Date', 'تاريخ الانتهاء')}
              </label>
              <input
                type="date"
                required
                value={newDocForm.expiryDate}
                onChange={(e) =>
                  setNewDocForm((f) => ({ ...f, expiryDate: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm"
            >
              {tx(lang, 'Save & Activate Alerts', 'حفظ وتفعيل التنبيهات')}
            </button>
          </form>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL C (NEW): TAWKEEL PRINT / EXPORT PREVIEW                        */}
      {/* ==================================================================== */}
      {showTawkeelPrintModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="font-extrabold text-sm text-[#0B1F3A]">
                {tx(
                  lang,
                  'Tawkeel Notarization Sheet',
                  'ورقة صيغة التوكيل للشهر العقاري'
                )}
              </span>
              <button
                onClick={() => setShowTawkeelPrintModal(false)}
                className="p-1 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <div
              dir="rtl"
              className="p-5 rounded-2xl bg-[#FFFDF8] border border-amber-300 text-sm leading-loose font-semibold text-slate-800"
            >
              <div className="font-extrabold text-center text-[#0B1F3A] mb-3">
                {activeTawkeelScope.titleAr}
              </div>
              {generatedTawkeelText}
            </div>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B1F3A] text-white text-xs font-bold"
              >
                <Printer className="w-4 h-4" />
                {tx(lang, 'Print Sheet', 'طباعة الورقة')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL D: PRE-FILLED OFFICIAL APPLICATION PDF PREVIEW                 */}
      {/* ==================================================================== */}
      {showPdfModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl overflow-hidden border border-slate-200">
            <div className="px-6 py-4 bg-[#0B1F3A] text-white flex items-center justify-between">
              <span className="font-bold text-sm">
                {tx(
                  lang,
                  'Khotwa — Pre-Filled Official Application Preview',
                  'خطوة — معاينة الاستمارة الرسمية'
                )}
              </span>
              <button
                onClick={() => setShowPdfModal(false)}
                className="p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 bg-slate-100">
              <div className="bg-white border border-slate-300 rounded-xl p-5 relative overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-12 text-emerald-500/10 font-extrabold text-3xl pointer-events-none select-none whitespace-nowrap">
                  KHOTWA VERIFIED • خطوة
                </div>
                <div className="border-b-2 border-slate-800 pb-3 mb-4 flex justify-between">
                  <div>
                    <div className="text-[11px] font-bold text-slate-500">
                      Arab Republic of Egypt • جمهورية مصر العربية
                    </div>
                    <div className="font-extrabold text-sm text-[#0B1F3A]">
                      {
                        WIZARD_PROCEDURES.find(
                          (p) => p.id === formFields.procedure
                        )?.name[lang]
                      }
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-slate-500">
                    KHW-2026-88412
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-2.5 bg-slate-50 rounded-lg border">
                    <span className="text-slate-400 block text-[10px] font-bold">
                      {tx(lang, 'Full Name', 'الاسم')}
                    </span>
                    <span className="font-bold text-[#0B1F3A]">
                      {formFields.fullName || 'Youssef Samy El-Gamal'}
                    </span>
                  </div>
                  <div className="p-2.5 bg-slate-50 rounded-lg border">
                    <span className="text-slate-400 block text-[10px] font-bold">
                      {tx(lang, 'National ID', 'الرقم القومي')}
                    </span>
                    <span className="font-mono font-bold text-[#0B1F3A]">
                      {formFields.nationalId || '30605140102845'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-5 bg-white border-t flex items-center justify-between gap-3">
              {!pdfPaid ? (
                <button
                  onClick={() => {
                    setPdfPaid(true);
                    triggerToast(
                      tx(
                        lang,
                        '45 EGP InstaPay confirmed! Ready PDF unlocked.',
                        'تم تأكيد دفع ٤٥ ج.م عبر إنستا باي!'
                      )
                    );
                  }}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm"
                >
                  {tx(
                    lang,
                    'Pay 45 EGP via InstaPay & Download Ready PDF',
                    'ادفع ٤٥ ج.م عبر إنستا باي وحمّل الـ PDF'
                  )}
                </button>
              ) : (
                <button
                  onClick={() => window.print()}
                  className="w-full py-2.5 rounded-xl bg-[#0B1F3A] text-white font-bold text-sm flex items-center justify-center gap-2"
                >
                  <Printer className="w-4 h-4" />
                  {tx(lang, 'Print / Save PDF', 'طباعة / حفظ PDF')}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL E: AGENT BOOKING & ESCROW CHECKOUT                             */}
      {/* ==================================================================== */}
      {bookingAgent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl overflow-hidden border border-slate-200">
            <div className="px-6 py-4 bg-[#0B1F3A] text-white flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base">
                  {tx(lang, 'Book Licensed Agent', 'حجز مندوب معتمد')}
                </h3>
                <p className="text-xs text-slate-300">
                  {bookingAgent.name[lang]} ({bookingAgent.licenseId})
                </p>
              </div>
              <button
                onClick={() => setBookingAgentId(null)}
                className="p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="space-y-2">
                {[
                  {
                    id: 'instapay',
                    label: tx(
                      lang,
                      'InstaPay (Instant Transfer)',
                      'إنستا باي (تحويل فوري)'
                    ),
                    icon: Smartphone,
                  },
                  {
                    id: 'wallet',
                    label: tx(
                      lang,
                      'Vodafone Cash / Mobile Wallet',
                      'فودافون كاش / محفظة إلكترونية'
                    ),
                    icon: Wallet,
                  },
                  {
                    id: 'card',
                    label: tx(
                      lang,
                      'Meeza / Visa / Mastercard',
                      'بطاقة ميزة / فيزا'
                    ),
                    icon: CreditCard,
                  },
                ].map((pm) => {
                  const Icon = pm.icon;
                  return (
                    <button
                      key={pm.id}
                      onClick={() => setPaymentMethod(pm.id)}
                      className={`w-full flex items-center gap-2.5 p-3 rounded-xl border-2 text-xs font-bold ${
                        paymentMethod === pm.id
                          ? 'border-emerald-600 bg-emerald-50/50'
                          : 'border-slate-200'
                      }`}
                    >
                      <Icon className="w-4 h-4 text-[#0B1F3A]" />
                      <span>{pm.label}</span>
                    </button>
                  );
                })}
              </div>
              <button
                onClick={handleConfirmBooking}
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm"
              >
                {tx(
                  lang,
                  `Confirm Escrow Payment (${bookingAgent.feeDisplay.en})`,
                  `تأكيد الدفع بالضمان (${bookingAgent.feeDisplay.ar})`
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL F: EXPAT PACKAGE CONFIRMATION                                  */}
      {/* ==================================================================== */}
      {selectedExpatPkg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-3">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
                {tx(lang, 'Expat Concierge Request', 'طلب باقة المغتربين')}
              </span>
              <button
                onClick={() => setSelectedExpatPkgIndex(null)}
                className="p-1 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <h3 className="text-lg font-extrabold text-[#0B1F3A]">
              {selectedExpatPkg.name}
            </h3>
            <p className="text-2xl font-extrabold text-amber-600 mt-1">
              {selectedExpatPkg.price}
            </p>
            <button
              onClick={() => {
                triggerToast(
                  tx(
                    lang,
                    `Expat request received for ${selectedExpatPkg.name}!`,
                    `تم استلام طلبك لباقة: ${selectedExpatPkg.name}!`
                  )
                );
                setSelectedExpatPkgIndex(null);
              }}
              className="mt-5 w-full py-3 rounded-xl bg-[#0B1F3A] hover:bg-[#132E52] text-white font-bold text-sm"
            >
              {tx(lang, 'Confirm Expat Request', 'تأكيد الطلب')}
            </button>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL G (NEW): OFFLINE "OFFICE DAY" POCKET CARD (بطاقة يوم المصلحة)  */}
      {/* ==================================================================== */}
      {showPocketCardModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/65 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden border border-slate-200">
            {/* Boarding-Pass Navy Header */}
            <div className="px-6 py-5 bg-gradient-to-r from-[#0B1F3A] to-[#14325B] text-white flex items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                    <Ticket className="w-3 h-3" />
                    {tx(
                      lang,
                      'OFFLINE READY • جاهز بدون إنترنت',
                      'جاهز بدون إنترنت • OFFLINE READY'
                    )}
                  </span>
                  <span className="text-[11px] font-bold text-amber-300">
                    Khotwa (خطوة)
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold">
                  {roadmap.proc.name[lang]}
                </h3>
                <p className="text-xs text-slate-300 mt-1 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>{roadmap.matchedBranch.name[lang]}</span>
                </p>
                <p className="text-xs text-emerald-300 font-bold mt-1 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>{pocketCard.arrivalTime[lang]}</span>
                </p>
              </div>
              <button
                onClick={() => setShowPocketCardModal(false)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Boarding-Pass Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5 bg-slate-50/70">
              {/* 1. Exact Window-by-Window Sequence */}
              <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0B1F3A] mb-3">
                  {tx(
                    lang,
                    '1. Exact Window-by-Window Sequence (تسلسل الشبابيك داخل المصلحة)',
                    '١. تسلسل الشبابيك داخل المصلحة'
                  )}
                </h4>
                <div className="space-y-2">
                  {pocketCard.windows.map((win, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200/80"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#0B1F3A] text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#0B1F3A]">
                        {win[lang]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 2. Exact Stamps & Photocopies Checklist */}
              <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0B1F3A] mb-3">
                  {tx(
                    lang,
                    '2. Exact Stamps & Photocopies Checklist (الدمغات والصور المطلوبة)',
                    '٢. الدمغات والصور المطلوبة'
                  )}
                </h4>
                <ul className="space-y-2">
                  {pocketCard.stampsAndCopies.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs font-semibold text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 3. Cash & POS Backup Box + Google Maps Pin */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-4">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-amber-900 mb-2">
                    <Banknote className="w-4 h-4 text-amber-600" />
                    <span>
                      {tx(
                        lang,
                        'Cash & POS Backup (الكاش المطلوب للطوارئ)',
                        'الكاش المطلوب للطوارئ'
                      )}
                    </span>
                  </div>
                  <div className="text-xs text-slate-700 space-y-1">
                    <div>
                      <span className="text-slate-500">
                        {tx(lang, 'Official Fee:', 'الرسوم الرسمية:')}
                      </span>{' '}
                      <strong className="text-[#0B1F3A]">
                        {roadmap.formattedCost}
                      </strong>
                    </div>
                    <div>
                      <span className="text-slate-500">
                        {tx(lang, 'Emergency Cash:', 'كاش احتياطي:')}
                      </span>{' '}
                      <strong className="text-amber-900">
                        {pocketCard.emergencyCash[lang]}
                      </strong>
                    </div>
                  </div>
                  <p className="text-[11px] font-bold text-amber-800 mt-2 bg-white/80 px-2.5 py-1.5 rounded-lg border border-amber-200">
                    💡{' '}
                    {tx(
                      lang,
                      'Tip: Bring small denominations (20s & 50s EGP) in case the POS machine is offline.',
                      'نصيحة: أحضر فكة (٢٠ و٥٠ جنيه) تحسباً لتعطل ماكينة الدفع بالبطاقة.'
                    )}
                  </p>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-extrabold text-[#0B1F3A] mb-2">
                      <Navigation className="w-4 h-4 text-emerald-600" />
                      <span>
                        {tx(
                          lang,
                          'Google Maps Pin & Arrival',
                          'موقع المصلحة على الخريطة'
                        )}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-slate-700">
                      {roadmap.matchedBranch.name[lang]}
                    </p>
                    <p className="text-[11px] font-mono text-slate-400 mt-1">
                      GPS: {pocketCard.gps}
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      triggerToast(
                        tx(
                          lang,
                          `Google Maps Pin opened (${pocketCard.gps})`,
                          `تم فتح موقع المصلحة على خرائط جوجل (${pocketCard.gps})`
                        )
                      )
                    }
                    className="mt-3 w-full py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold flex items-center justify-center gap-1.5"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{tx(lang, 'Open Pin', 'فتح الموقع')}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Action Footer */}
            <div className="px-6 py-4 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={() => {
                  const summaryText = `Khotwa (خطوة) — ${
                    roadmap.proc.name[lang]
                  }\nOffice: ${roadmap.matchedBranch.name[lang]}\nArrival: ${
                    pocketCard.arrivalTime[lang]
                  }\nWindows:\n${pocketCard.windows
                    .map((w, i) => `${i + 1}. ${w[lang]}`)
                    .join('\n')}\nEmergency Cash: ${
                    pocketCard.emergencyCash[lang]
                  }`;
                  navigator.clipboard?.writeText(summaryText);
                  setCopiedPocketCard(true);
                  triggerToast(
                    tx(
                      lang,
                      'Pocket Card copied for WhatsApp!',
                      'تم نسخ بطاقة يوم المصلحة للواتساب!'
                    )
                  );
                  setTimeout(() => setCopiedPocketCard(false), 2500);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
              >
                {copiedPocketCard ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                <span>
                  {copiedPocketCard
                    ? tx(lang, 'Copied!', 'تم النسخ!')
                    : tx(lang, 'Copy for WhatsApp', 'نسخ للواتساب')}
                </span>
              </button>
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B1F3A] hover:bg-[#132E52] text-white text-xs font-bold"
              >
                <Printer className="w-4 h-4" />
                <span>
                  {tx(lang, 'Print / Save PDF', 'طباعة البطاقة / PDF')}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL H (NEW): OFFICIAL STAMPED GOVERNMENT RECEIPT VERIFICATION      */}
      {/* ==================================================================== */}
      {showReceiptModal && activeOrder && activeOrderAgent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/65 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden border border-slate-200">
            <div className="px-6 py-4 bg-[#0B1F3A] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Receipt className="w-5 h-5 text-amber-400" />
                <span className="font-extrabold text-sm">
                  {tx(
                    lang,
                    'Official Stamped Receipt Verification (إيصال تحصيل إلكتروني)',
                    'توثيق إيصال السداد الحكومي المختوم'
                  )}
                </span>
              </div>
              <button
                onClick={() => setShowReceiptModal(false)}
                className="p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 bg-slate-100 space-y-4">
              {/* Authentic Official Egyptian Receipt Paper Card */}
              <div className="bg-[#FFFDF9] border-2 border-slate-300 rounded-2xl p-5 shadow-inner relative overflow-hidden">
                <div className="flex items-start justify-between border-b-2 border-slate-800 pb-3 mb-4 gap-3">
                  <div>
                    <div className="text-[11px] font-bold text-slate-500">
                      جمهورية مصر العربية • إيصال تحصيل إلكتروني / خزينة حكومية
                    </div>
                    <div className="font-extrabold text-sm text-[#0B1F3A] mt-0.5">
                      {activeOrderProc?.category[lang]} —{' '}
                      {activeOrderProc?.name[lang]}
                    </div>
                    <div className="text-[11px] font-mono text-slate-500 mt-0.5">
                      Serial: {activeOrder.receiptSerial} • Order: #
                      {activeOrder.id}
                    </div>
                  </div>

                  {/* Custom Circular Official Stamped Seal SVG */}
                  <svg
                    width="74"
                    height="74"
                    viewBox="0 0 80 80"
                    className="shrink-0 -rotate-12"
                  >
                    <circle
                      cx="40"
                      cy="40"
                      r="36"
                      fill="none"
                      stroke="#059669"
                      strokeWidth="2.5"
                      strokeDasharray="4 2"
                    />
                    <circle
                      cx="40"
                      cy="40"
                      r="30"
                      fill="#ECFDF5"
                      stroke="#059669"
                      strokeWidth="1.5"
                    />
                    <text
                      x="40"
                      y="33"
                      textAnchor="middle"
                      fill="#065F46"
                      fontSize="8"
                      fontWeight="800"
                    >
                      خاتم الخزينة
                    </text>
                    <text
                      x="40"
                      y="45"
                      textAnchor="middle"
                      fill="#059669"
                      fontSize="8.5"
                      fontWeight="900"
                    >
                      PAID &amp; STAMPED
                    </text>
                    <text
                      x="40"
                      y="56"
                      textAnchor="middle"
                      fill="#065F46"
                      fontSize="7.5"
                      fontWeight="800"
                    >
                      تم السداد رسمياً
                    </text>
                  </svg>
                </div>

                {/* Itemized Details */}
                <div className="grid grid-cols-2 gap-2.5 text-xs mb-4">
                  <div className="p-2.5 rounded-lg bg-white border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 block">
                      {tx(lang, 'Date & Timestamp', 'التاريخ والوقت')}
                    </span>
                    <span className="font-bold text-[#0B1F3A]">
                      2026-12-05 • 11:42 AM
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 block">
                      {tx(lang, 'Licensed Agent', 'المندوب المعتمد')}
                    </span>
                    <span className="font-bold text-[#0B1F3A]">
                      {activeOrderAgent.name[lang]} (
                      {activeOrderAgent.licenseId})
                    </span>
                  </div>
                </div>

                <div className="space-y-2 text-xs border-t border-dashed border-slate-300 pt-3">
                  <div className="flex justify-between">
                    <span className="text-slate-600">
                      {tx(
                        lang,
                        'Official Government Tariff Paid',
                        'الرسوم الحكومية الرسمية المسددة'
                      )}
                    </span>
                    <span className="font-extrabold text-[#0B1F3A]">
                      {activeOrderProc?.currency === 'USD'
                        ? `$${activeOrderProc.baseCost} USD`
                        : `${activeOrderProc?.baseCost.toLocaleString()} EGP`}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">
                      {tx(
                        lang,
                        'Khotwa Agent Service Fee (In Escrow)',
                        'أتعاب المندوب (محجوزة بالضمان)'
                      )}
                    </span>
                    <span className="font-extrabold text-emerald-700">
                      {activeOrderAgent.feeDisplay[lang]}
                    </span>
                  </div>
                </div>
              </div>

              {/* Khotwa AI Receipt Verification Strip */}
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 flex flex-wrap items-center justify-center gap-3 text-[11px] font-extrabold text-emerald-900">
                <span>
                  ✅{' '}
                  {tx(
                    lang,
                    'Official Stamp Detected',
                    'تم التحقق من خاتم الخزينة'
                  )}
                </span>
                <span>•</span>
                <span>
                  ✅{' '}
                  {tx(
                    lang,
                    'Tariff Matches Official Gov Fee',
                    'الرسوم مطابقة للتعريفة الرسمية'
                  )}
                </span>
                <span>•</span>
                <span>
                  ✅ {tx(lang, 'Serial Cross-Checked', 'الرقم المسلسل موثّق')}
                </span>
              </div>
            </div>

            {/* Consumer Protection Footer Buttons */}
            <div className="p-5 bg-white border-t border-slate-200 flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleReleaseEscrow}
                disabled={activeOrder.escrowStatus === 'released'}
                className="flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-extrabold text-xs sm:text-sm shadow-sm flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {activeOrder.escrowStatus === 'released'
                    ? tx(
                        lang,
                        'Escrow Already Released ✓',
                        'تم تحرير المبلغ بالفعل ✓'
                      )
                    : tx(
                        lang,
                        'Confirm & Release Escrow Payment',
                        'تأكيد الاستلام وتحرير المبلغ'
                      )}
                </span>
              </button>
              <button
                onClick={handleFreezeEscrow}
                className="py-3 px-4 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5"
              >
                <ShieldAlert className="w-4 h-4" />
                <span>
                  {tx(
                    lang,
                    'Report Issue & Freeze Escrow',
                    'الإبلاغ وتجميد المبلغ'
                  )}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
