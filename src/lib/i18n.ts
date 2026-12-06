import { Language } from '../types';

export const i18n: Record<
  Language,
  {
    appTitle: string;
    phcSubtitle: string;
    tagline: string;
    demoBadge: string;
    demoModeBtn: string;
    demoModeActive: string;
    resetDemoBtn: string;
    exportCsv: string;
    printVisitList: string;
    lastSynced: string;
    onlineLabel: string;
    offlineLabel: string;
    nav: {
      overview: string;
      map: string;
      mothers: string;
      referrals: string;
      analytics: string;
      ashaTeam: string;
      system: string;
    };
    risk: {
      red: string;
      yellow: string;
      green: string;
      redDesc: string;
      yellowDesc: string;
      greenDesc: string;
    };
    kpi: {
      mothersEnrolled: string;
      activeAshas: string;
      todayRiskSplit: string;
      openReferrals: string;
      avgResponseTime: string;
    };
    sections: {
      needsAttentionNow: string;
      needsAttentionSub: string;
      miniRiskMap: string;
      alertsTrend7d: string;
      whyThisMatters: string;
      viewMother: string;
      openFullMap: string;
      viewAllMothers: string;
    };
    safety: {
      screeningDisclaimer: string;
      pilotBanner: string;
      footerOrg: string;
      footerConsent: string;
    };
    stages: {
      flagged: string;
      referred_to_phc: string;
      seen_at_phc: string;
      referred_higher: string;
      closed: string;
    };
  }
> = {
  en: {
    appTitle: 'MaaRaksha PHC Dashboard',
    phcSubtitle: 'Demo PHC · Sehore District, Madhya Pradesh',
    tagline: 'MaaRaksha helps the ASHA reach the right mother first.',
    demoBadge: 'Demo data. All statistics are placeholders for reference only.',
    demoModeBtn: 'Demo mode: Simulate alert',
    demoModeActive: 'Live demo alert triggered',
    resetDemoBtn: 'Reset demo',
    exportCsv: 'Export CSV',
    printVisitList: 'Print visit-first list',
    lastSynced: 'Last synced',
    onlineLabel: 'PHC Hub Online',
    offlineLabel: 'Offline Cache',
    nav: {
      overview: 'Overview',
      map: 'Village Risk Map',
      mothers: 'Mothers',
      referrals: 'Referrals',
      analytics: 'Alert Analytics',
      ashaTeam: 'ASHA Team',
      system: 'System & About',
    },
    risk: {
      red: 'Visit first',
      yellow: 'Check soon',
      green: 'Routine',
      redDesc: 'Needs ASHA visit first today',
      yellowDesc: 'Follow up in next 24–48 hrs',
      greenDesc: 'Within her personal baseline',
    },
    kpi: {
      mothersEnrolled: 'Mothers enrolled',
      activeAshas: 'Active ASHAs',
      todayRiskSplit: 'Today: Red / Yellow / Green',
      openReferrals: 'Open referrals',
      avgResponseTime: 'Avg time to ASHA action',
    },
    sections: {
      needsAttentionNow: 'Needs attention now',
      needsAttentionSub: 'Mothers with active visit-first alerts, sorted by urgency',
      miniRiskMap: 'Village risk snapshot',
      alertsTrend7d: '7-day alert trend',
      whyThisMatters: 'Why early warning between visits matters',
      viewMother: 'View mother',
      openFullMap: 'Open full map',
      viewAllMothers: 'All mothers',
    },
    safety: {
      screeningDisclaimer:
        'MaaRaksha screens, it does not diagnose. The ASHA or ANM makes the final call.',
      pilotBanner: 'Pilot data shows usefulness and workload, not clinical outcomes.',
      footerOrg: 'MaaRaksha · Team Aethera · VIT Bhopal University',
      footerConsent: 'Data collected with consent; minimal by design',
    },
    stages: {
      flagged: 'Flagged by ASHA',
      referred_to_phc: 'Referred to PHC',
      seen_at_phc: 'Seen at PHC',
      referred_higher: 'Higher facility (CHC/DH)',
      closed: 'Closed',
    },
  },
  hi: {
    appTitle: 'माँरक्षा PHC डैशबोर्ड',
    phcSubtitle: 'डेमो PHC · सीहोर जिला, मध्य प्रदेश',
    tagline: 'माँरक्षा आशा दीदी को सही माँ तक सबसे पहले पहुँचने में मदद करता है।',
    demoBadge: 'डेमो डेटा। सभी आँकड़े केवल संदर्भ के लिए हैं।',
    demoModeBtn: 'डेमो मोड: नया अलर्ट दिखाएं',
    demoModeActive: 'लाइव डेमो अलर्ट सक्रिय',
    resetDemoBtn: 'डेमो रीसेट करें',
    exportCsv: 'CSV डाउनलोड',
    printVisitList: 'दैनिक विज़िट सूची प्रिंट',
    lastSynced: 'अंतिम सिंक',
    onlineLabel: 'PHC हब ऑनलाइन',
    offlineLabel: 'ऑफ़लाइन कैश',
    nav: {
      overview: 'सारांश (Overview)',
      map: 'गाँव जोखिम मानचित्र',
      mothers: 'माताएँ सूची',
      referrals: 'रेफरल ट्रैकर',
      analytics: 'अलर्ट विश्लेषण',
      ashaTeam: 'आशा टीम',
      system: 'सिस्टम और परिचय',
    },
    risk: {
      red: 'पहले जाएं',
      yellow: 'जल्द जांचें',
      green: 'सामान्य',
      redDesc: 'आज सबसे पहले गृह भेंट आवश्यक',
      yellowDesc: 'अगले 24–48 घंटों में फॉलो-अप',
      greenDesc: 'उनके सामान्य बेसलाइन के भीतर',
    },
    kpi: {
      mothersEnrolled: 'पंजीकृत माताएँ',
      activeAshas: 'सक्रिय आशा कार्यकर्ता',
      todayRiskSplit: 'आज: लाल / पीला / हरा',
      openReferrals: 'सक्रिय रेफरल',
      avgResponseTime: 'आशा कार्रवाई का औसत समय',
    },
    sections: {
      needsAttentionNow: 'तुरंत ध्यान आवश्यक',
      needsAttentionSub: 'सबसे अधिक प्राथमिकता वाली माताएँ',
      miniRiskMap: 'गाँव स्तर जोखिम झलक',
      alertsTrend7d: '7-दिन अलर्ट रुझान',
      whyThisMatters: 'जांचों के बीच समय पर चेतावनी क्यों ज़रूरी है',
      viewMother: 'विवरण देखें',
      openFullMap: 'पूरा मानचित्र खोलें',
      viewAllMothers: 'सभी माताएँ',
    },
    safety: {
      screeningDisclaimer:
        'माँरक्षा केवल स्क्रीनिंग करता है, निदान नहीं। अंतिम निर्णय आशा या एएनएम लेती हैं।',
      pilotBanner: 'पायलट डेटा उपयोगिता और कार्यभार दिखाता है, नैदानिक परिणाम नहीं।',
      footerOrg: 'माँरक्षा · टीम एथेरा · VIT भोपाल विश्वविद्यालय',
      footerConsent: 'डेटा सहमति से और न्यूनतम रूप से एकत्रित',
    },
    stages: {
      flagged: 'आशा द्वारा चिह्नित',
      referred_to_phc: 'PHC को रेफर',
      seen_at_phc: 'PHC में जांच हुई',
      referred_higher: 'उच्च केंद्र (CHC/जिला अस्पताल)',
      closed: 'पूर्ण / बंद',
    },
  },
};
