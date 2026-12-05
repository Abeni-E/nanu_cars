import {createContext, type ReactNode, useContext, useEffect, useState} from 'react';

export type Language = 'en' | 'am';

interface Translations {
  nav: {
    home: string;
    browseCars: string;
    whyUs: string;
    contact: string;
    admin: string;
    adminPortal: string;
    callNow: string;
  };
  footer: {
    taglineSuffix: string;
    contactLocation: string;
    quickLinks: string;
    home: string;
    browseAvailable: string;
    contactInquiries: string;
    adminDashboard: string;
    hours: string;
    rightsReserved: string;
  };
  home: {
    heroTagline: string;
    heroTitle: string;
    heroSubtitle: string;
    browseCars: string;
    callUs: string;
    featuredTitle: string;
    featuredSubtitle: string;
    browseAllCars: string;
    noVehiclesTitle: string;
    noVehiclesSubtitle: string;
    goToAdmin: string;
    whyChoosePrefix: string;
    whyChooseSubtitle: string;
    pillars: {
      inspected: {title: string; summary: string; detail: string; ctaLabel: string};
      pricing: {title: string; summary: string; detail: string; ctaLabel: string};
      support: {title: string; summary: string; detail: string; ctaLabel: string};
    };
    selectedLabel: string;
    tapToInspect: string;
    contactTitle: string;
    contactSubtitle: string;
    phoneLabel: string;
    locationLabel: string;
    hoursLabel: string;
    hoursShort: string;
    callPrefix: string;
    openInquiryForm: string;
  };
  cars: {
    title: string;
    loading: string;
    vehicleSingular: string;
    vehiclePlural: string;
    readyForViewing: string;
    searchLabel: string;
    searchPlaceholder: string;
    makeLabel: string;
    allMakes: string;
    yearLabel: string;
    allYears: string;
    priceRangeLabel: string;
    minPlaceholder: string;
    maxPlaceholder: string;
    sortLabel: string;
    sortNewest: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    showingPrefix: string;
    of: string;
    availableVehiclesSuffix: string;
    resetFilters: string;
    emptyTitle: string;
    emptyMatchingTitle: string;
    emptyDesc: string;
    emptyMatchingDesc: string;
    clearFilters: string;
    viewDetails: string;
  };
  detail: {
    backToCars: string;
    errorTitle: string;
    notFoundTitle: string;
    notFoundDesc: string;
    browseAvailable: string;
    overview: string;
    defaultOverview: string;
    keyFeatures: string;
    available: string;
    sold: string;
    makeModel: string;
    year: string;
    mileage: string;
    fuelType: string;
    transmission: string;
    color: string;
    condition: string;
    callNowPrefix: string;
    sendInquiryTitle: string;
    sendInquirySubtitle: string;
    inquirySuccessTitle: string;
    inquirySuccessDesc: string;
    sendAnother: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    emailLabel: string;
    messageLabel: string;
    sending: string;
    sendInquiryBtn: string;
    defaultMessagePrefix: string;
    defaultMessageMiddle: string;
    defaultMessageSuffix: string;
    requiredError: string;
  };
  admin: {
    signInTitle: string;
    emailLabel: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    signingIn: string;
    signInBtn: string;
    dashboardTitle: string;
    signedInAs: string;
    availableWord: string;
    soldWord: string;
    inquirySingular: string;
    inquiryPlural: string;
    addCar: string;
    logout: string;
    tabVehicles: string;
    tabInquiries: string;
    loadingInventory: string;
    noCarsYet: string;
    noCarsSubtitle: string;
    addFirstCar: string;
    edit: string;
    markSold: string;
    markAvailable: string;
    updating: string;
    delete: string;
    noInquiriesYet: string;
    noInquiriesSubtitle: string;
    colPhoto: string;
    colVehicle: string;
    colPrice: string;
    colStatus: string;
    colActions: string;
    colCustomer: string;
    colContact: string;
    colMessage: string;
    colDate: string;
    statusAvailable: string;
    statusSold: string;
  };
}

const DICTIONARY: Record<Language, Translations> = {
  en: {
    nav: {
      home: 'Home',
      browseCars: 'Browse Cars',
      whyUs: 'Why Us',
      contact: 'Contact',
      admin: 'Admin',
      adminPortal: 'Admin Portal',
      callNow: 'Call Now',
    },
    footer: {
      taglineSuffix: 'with transparent ETB pricing and dedicated buyer support.',
      contactLocation: 'Contact & Location',
      quickLinks: 'Quick Links',
      home: 'Home',
      browseAvailable: 'Browse Available Cars',
      contactInquiries: 'Contact & Inquiries',
      adminDashboard: 'Admin Dashboard',
      hours: 'Monday – Saturday, 8:30 AM – 6:00 PM',
      rightsReserved: 'All rights reserved.',
    },
    home: {
      heroTagline: 'Inspected Imported Vehicles · Bole Road, Addis Ababa',
      heroTitle: 'Quality Imported Cars, Ready for the Road.',
      heroSubtitle:
        'We import carefully inspected sedans, SUVs, and commercial vehicles with clear ETB pricing and straightforward documentation from arrival to handover.',
      browseCars: 'Browse Cars',
      callUs: 'Call Us',
      featuredTitle: 'Featured Vehicles',
      featuredSubtitle: 'Newest imported vehicles currently available at our showroom.',
      browseAllCars: 'Browse All Cars',
      noVehiclesTitle: 'No vehicles are listed yet.',
      noVehiclesSubtitle: 'Sign in to the Admin Dashboard to publish your first imported vehicle.',
      goToAdmin: 'Go to Admin Portal',
      whyChoosePrefix: 'Why Choose',
      whyChooseSubtitle:
        'Buying an imported vehicle should feel clear, verifiable, and straightforward from your first call to registration.',
      pillars: {
        inspected: {
          title: '01. Inspected Imported Vehicles',
          summary:
            'Sourced from trusted international markets and checked for mechanical health and verified mileage.',
          detail:
            'Full chassis verification, fluid checks, and exterior/interior condition notes ready before you visit.',
          ctaLabel: 'Browse inspected cars',
        },
        pricing: {
          title: '02. Transparent ETB Pricing',
          summary:
            'Clear prices quoted in Ethiopian Birr with customs duties, taxes, and paperwork explained upfront.',
          detail:
            'No hidden port surcharges—every listed ETB price reflects clear terms upfront.',
          ctaLabel: 'Compare ETB prices',
        },
        support: {
          title: '03. Support Through Buying',
          summary:
            'Guided support from inspection and documentation review through ownership transfer and handover.',
          detail:
            'Schedule a showroom test drive or ask our team to walk through transfer documents with you.',
          ctaLabel: 'Contact our team',
        },
      },
      selectedLabel: 'Selected',
      tapToInspect: 'Tap to inspect',
      contactTitle: 'Visit Our Showroom or Speak With Sales',
      contactSubtitle:
        'Call us directly to schedule an inspection, request customs documentation, or ask about any imported vehicle in our inventory.',
      phoneLabel: 'Phone',
      locationLabel: 'Location',
      hoursLabel: 'Hours',
      hoursShort: 'Mon – Sat, 8:30 AM – 6:00 PM',
      callPrefix: 'Call',
      openInquiryForm: 'Open Vehicle Inquiry Form',
    },
    cars: {
      title: 'Available Vehicles',
      loading: 'Loading current inventory...',
      vehicleSingular: 'vehicle',
      vehiclePlural: 'vehicles',
      readyForViewing: 'ready for viewing',
      searchLabel: 'Search',
      searchPlaceholder: 'Make, model, color...',
      makeLabel: 'Make',
      allMakes: 'All Makes',
      yearLabel: 'Year',
      allYears: 'All Years',
      priceRangeLabel: 'Price Range (ETB)',
      minPlaceholder: 'Min',
      maxPlaceholder: 'Max',
      sortLabel: 'Sort By',
      sortNewest: 'Newest Listed',
      sortPriceAsc: 'Price: Low to High',
      sortPriceDesc: 'Price: High to Low',
      showingPrefix: 'Showing',
      of: 'of',
      availableVehiclesSuffix: 'available vehicles',
      resetFilters: 'Reset Filters',
      emptyTitle: 'No Available Cars Right Now',
      emptyMatchingTitle: 'No Matching Vehicles',
      emptyDesc: 'New imported vehicles are added regularly. Please check back soon or call our showroom.',
      emptyMatchingDesc: 'Try adjusting your search keywords, year, or price range.',
      clearFilters: 'Clear All Filters',
      viewDetails: 'View Details',
    },
    detail: {
      backToCars: 'Back to Available Cars',
      errorTitle: 'Error Loading Vehicle',
      notFoundTitle: 'Vehicle Not Found',
      notFoundDesc: 'This vehicle may have been sold or removed from our active listings.',
      browseAvailable: 'Browse Available Cars',
      overview: 'Vehicle Overview',
      defaultOverview:
        'Contact our showroom team for complete inspection history and import documentation for this vehicle.',
      keyFeatures: 'Key Features',
      available: 'Available',
      sold: 'Sold',
      makeModel: 'Make & Model',
      year: 'Year',
      mileage: 'Mileage',
      fuelType: 'Fuel Type',
      transmission: 'Transmission',
      color: 'Color',
      condition: 'Condition',
      callNowPrefix: 'Call Now',
      sendInquiryTitle: 'Send an Inquiry',
      sendInquirySubtitle: 'Ask about pricing, inspection reports, or schedule a viewing at',
      inquirySuccessTitle: 'Inquiry Sent Successfully',
      inquirySuccessDesc:
        'Thank you! Our sales team has received your inquiry and will contact you shortly.',
      sendAnother: 'Send another message',
      nameLabel: 'Your Name',
      namePlaceholder: 'Full name',
      phoneLabel: 'Phone Number',
      emailLabel: 'Email Address',
      messageLabel: 'Message',
      sending: 'Sending Inquiry...',
      sendInquiryBtn: 'Send Inquiry',
      defaultMessagePrefix: 'Hello, I am interested in the',
      defaultMessageMiddle: 'listed at',
      defaultMessageSuffix: 'Please share availability and viewing details.',
      requiredError: 'Please fill in your name, phone number, email, and message.',
    },
    admin: {
      signInTitle: 'Admin Sign In',
      emailLabel: 'Email Address',
      passwordLabel: 'Password',
      passwordPlaceholder: 'Enter your password',
      signingIn: 'Signing In...',
      signInBtn: 'Sign In',
      dashboardTitle: 'Admin Dashboard',
      signedInAs: 'Signed in as',
      availableWord: 'available',
      soldWord: 'sold',
      inquirySingular: 'inquiry',
      inquiryPlural: 'inquiries',
      addCar: 'Add Car',
      logout: 'Logout',
      tabVehicles: 'Vehicles',
      tabInquiries: 'Inquiries',
      loadingInventory: 'Loading inventory...',
      noCarsYet: 'No vehicles in inventory yet.',
      noCarsSubtitle: 'Add your first imported vehicle to publish it on the storefront.',
      addFirstCar: 'Add First Car',
      edit: 'Edit',
      markSold: 'Mark as Sold',
      markAvailable: 'Mark Available',
      updating: 'Updating...',
      delete: 'Delete',
      noInquiriesYet: 'No customer inquiries yet.',
      noInquiriesSubtitle: 'Inquiries submitted from vehicle detail pages will appear here.',
      colPhoto: 'Photo',
      colVehicle: 'Vehicle',
      colPrice: 'Price',
      colStatus: 'Status',
      colActions: 'Actions',
      colCustomer: 'Customer',
      colContact: 'Contact',
      colMessage: 'Message',
      colDate: 'Date',
      statusAvailable: 'Available',
      statusSold: 'Sold',
    },
  },
  am: {
    nav: {
      home: 'መነሻ',
      browseCars: 'መኪናዎች',
      whyUs: 'ለምን እኛ',
      contact: 'ያግኙን',
      admin: 'አስተዳዳሪ',
      adminPortal: 'የአስተዳዳሪ ገጽ',
      callNow: 'አሁን ይደውሉ',
    },
    footer: {
      taglineSuffix: 'ግልጽ የብር ዋጋ እና የተሟላ የግዢ ድጋፍ ጋር።',
      contactLocation: 'አድራሻ እና ስልክ',
      quickLinks: 'ፈጣን ማስፈንጠሪያዎች',
      home: 'መነሻ',
      browseAvailable: 'ያሉ መኪናዎችን ይመልከቱ',
      contactInquiries: 'ጥያቄ እና አድራሻ',
      adminDashboard: 'የአስተዳዳሪ ዳሽቦርድ',
      hours: 'ሰኞ – ቅዳሜ፣ ከ2:30 – 12:00',
      rightsReserved: 'መብቱ በህግ የተጠበቀ ነው።',
    },
    home: {
      heroTagline: 'የተፈተሹ ከውጭ የገቡ መኪናዎች · ቦሌ መንገድ፣ አዲስ አበባ',
      heroTitle: 'ጥራት ያላቸው ከውጭ የገቡ መኪናዎች፣ ለመንገድ ዝግጁ።',
      heroSubtitle:
        'በጥንቃቄ የተፈተሹ ሴዳኖችን፣ ኤስዩቪዎችን እና የንግድ ተሽከርካሪዎችን በግልጽ የብር ዋጋ እና የተሟላ ሰነድ ጋር እናቀርባለን።',
      browseCars: 'መኪናዎችን ይመልከቱ',
      callUs: 'ይደውሉልን',
      featuredTitle: 'ተመራጭ መኪናዎች',
      featuredSubtitle: 'በማሳያ ቤታችን ውስጥ ያሉ አዲስ የገቡ መኪናዎች።',
      browseAllCars: 'ሁሉንም መኪናዎች ይመልከቱ',
      noVehiclesTitle: 'እስካሁን የተመዘገበ መኪና የለም።',
      noVehiclesSubtitle: 'የመጀመሪያውን መኪና ለመጨመር ወደ አስተዳዳሪ ገጽ ይግቡ።',
      goToAdmin: 'ወደ አስተዳዳሪ ገጽ ይሂዱ',
      whyChoosePrefix: 'ለምን',
      whyChooseSubtitle:
        'ከውጭ የገባ መኪና መግዛት ከመጀመሪያው ጥሪ እስከ ባለቤትነት ማስተላለፍ ድረስ ግልጽ እና ቀላል መሆን አለበት።',
      pillars: {
        inspected: {
          title: '01. የተፈተሹ ከውጭ የገቡ መኪናዎች',
          summary:
            'ከታመኑ ዓለም አቀፍ ገበያዎች የመጡ እና ለሜካኒካል ብቃት እና ትክክለኛ ኪሎ ሜትር የተፈተሹ።',
          detail: 'ከመምጣትዎ በፊት የተሟላ የሻሲ ማረጋገጫ፣ የዘይት ፍተሻ እና የሁኔታ ማስታወሻ ዝግጁ ነው።',
          ctaLabel: 'የተፈተሹ መኪናዎችን ይመልከቱ',
        },
        pricing: {
          title: '02. ግልጽ የብር ዋጋ',
          summary:
            'ጉምሩክ፣ ቀረጥ እና የሰነድ ወጪዎች በግልጽ ተብራርተው በኢትዮጵያ ብር የቀረበ ዋጋ።',
          detail: 'ድብቅ ክፍያ የለም—እያንዳንዱ የተዘረዘረ ዋጋ ግልጽ የሆነ አጠቃላይ ውልን ያሳያል።',
          ctaLabel: 'ዋጋዎችን ያነጻጽሩ',
        },
        support: {
          title: '03. የግዢ ድጋፍ',
          summary:
            'ከመኪና ፍተሻ እና ሰነድ ግምገማ እስከ ስም ማዞር እና ርክክብ ድረስ ሙሉ ድጋፍ።',
          detail: 'የሙከራ መንዳት ቀጠሮ ይያዙ ወይም የባለቤትነት ሰነዶችን ከቡድናችን ጋር ይገምግሙ።',
          ctaLabel: 'ቡድናችንን ያግኙ',
        },
      },
      selectedLabel: 'ተመርጧል',
      tapToInspect: 'ለመመልከት ይንኩ',
      contactTitle: 'ማሳያ ቤታችንን ይጎብኙ ወይም ከሽያጭ ክፍል ጋር ይነጋገሩ',
      contactSubtitle:
        'ፍተሻ ለመያዝ፣ የጉምሩክ ሰነዶችን ለመጠየቅ ወይም ስለ ማንኛውም መኪና ለመጠየቅ በቀጥታ ይደውሉልን።',
      phoneLabel: 'ስልክ',
      locationLabel: 'አድራሻ',
      hoursLabel: 'የሥራ ሰዓት',
      hoursShort: 'ሰኞ – ቅዳሜ፣ ከ2:30 – 12:00',
      callPrefix: 'ይደውሉ',
      openInquiryForm: 'የመኪና መጠየቂያ ቅጽ ይክፈቱ',
    },
    cars: {
      title: 'ያሉ መኪናዎች',
      loading: 'ዝርዝር በመጫን ላይ...',
      vehicleSingular: 'መኪና',
      vehiclePlural: 'መኪናዎች',
      readyForViewing: 'ለእይታ ዝግጁ',
      searchLabel: 'ፈልግ',
      searchPlaceholder: 'ስም፣ ሞዴል፣ ቀለም...',
      makeLabel: 'አምራች',
      allMakes: 'ሁሉም አምራቾች',
      yearLabel: 'ዓመት',
      allYears: 'ሁሉም ዓመታት',
      priceRangeLabel: 'የዋጋ ክልል (ብር)',
      minPlaceholder: 'ዝቅተኛ',
      maxPlaceholder: 'ከፍተኛ',
      sortLabel: 'ቅደም ተከተል',
      sortNewest: 'አዲስ የገቡ',
      sortPriceAsc: 'ዋጋ፡ ከዝቅተኛ ወደ ከፍተኛ',
      sortPriceDesc: 'ዋጋ፡ ከከፍተኛ ወደ ዝቅተኛ',
      showingPrefix: 'በመታየት ላይ',
      of: 'ከ',
      availableVehiclesSuffix: 'ያሉ መኪናዎች',
      resetFilters: 'ማጣሪያ አጽዳ',
      emptyTitle: 'በአሁኑ ጊዜ የቀረበ መኪና የለም',
      emptyMatchingTitle: 'ተዛማጅ መኪና አልተገኘም',
      emptyDesc: 'አዳዲስ መኪናዎች በመደበኛነት ይጨመራሉ። እባክዎ ቆይተው ይመለሱ ወይም ይደውሉልን።',
      emptyMatchingDesc: 'የፍለጋ ቃላትን፣ ዓመትን ወይም የዋጋ ክልልን ቀይረው ይሞክሩ።',
      clearFilters: 'ሁሉንም ማጣሪያ አጽዳ',
      viewDetails: 'ዝርዝሩን ይመልከቱ',
    },
    detail: {
      backToCars: 'ወደ መኪናዎች ዝርዝር ተመለስ',
      errorTitle: 'መኪናውን መጫን አልተቻለም',
      notFoundTitle: 'መኪናው አልተገኘም',
      notFoundDesc: 'ይህ መኪና ተሽጦ ወይም ከዝርዝሩ ተወግዶ ሊሆን ይችላል።',
      browseAvailable: 'ያሉ መኪናዎችን ይመልከቱ',
      overview: 'የመኪናው አጠቃላይ መግለጫ',
      defaultOverview: 'ስለ መኪናው ፍተሻ እና የማስመጫ ሰነዶች ዝርዝር መረጃ ለማግኘት የሽያጭ ክፍላችንን ያግኙ።',
      keyFeatures: 'ዋና ባህሪያት',
      available: 'ይገኛል',
      sold: 'ተሽጧል',
      makeModel: 'አምራች እና ሞዴል',
      year: 'ዓመት',
      mileage: 'ኪሎ ሜትር',
      fuelType: 'የነዳጅ ዓይነት',
      transmission: 'ትራንስሚሽን',
      color: 'ቀለም',
      condition: 'ሁኔታ',
      callNowPrefix: 'አሁን ይደውሉ',
      sendInquiryTitle: 'ጥያቄ ይላኩ',
      sendInquirySubtitle: 'ስለ ዋጋ፣ የፍተሻ ሪፖርት ወይም የእይታ ቀጠሮ ይጠይቁ በ',
      inquirySuccessTitle: 'ጥያቄዎ በተሳካ ሁኔታ ተልኳል',
      inquirySuccessDesc: 'እናመሰግናለን! የሽያጭ ቡድናችን ጥያቄዎን ተቀብሏል፤ በቅርቡ ያገኝዎታል።',
      sendAnother: 'ሌላ መልእክት ይላኩ',
      nameLabel: 'ስምዎ',
      namePlaceholder: 'ሙሉ ስም',
      phoneLabel: 'ስልክ ቁጥር',
      emailLabel: 'ኢሜይል',
      messageLabel: 'መልእክት',
      sending: 'በመላክ ላይ...',
      sendInquiryBtn: 'ጥያቄ ይላኩ',
      defaultMessagePrefix: 'ሰላም፣ ስለ',
      defaultMessageMiddle: 'በ',
      defaultMessageSuffix: 'የተለጠፈውን መኪና ዝርዝር እና የእይታ ቀጠሮ መረጃ እፈልጋለሁ።',
      requiredError: 'እባክዎ ስምዎን፣ ስልክ ቁጥርዎን፣ ኢሜይልዎን እና መልእክትዎን ያስገቡ።',
    },
    admin: {
      signInTitle: 'የአስተዳዳሪ መግቢያ',
      emailLabel: 'ኢሜይል',
      passwordLabel: 'የይለፍ ቃል',
      passwordPlaceholder: 'የይለፍ ቃልዎን ያስገቡ',
      signingIn: 'በመግባት ላይ...',
      signInBtn: 'ግባ',
      dashboardTitle: 'የአስተዳዳሪ ዳሽቦርድ',
      signedInAs: 'የገቡት በ',
      availableWord: 'ያሉ',
      soldWord: 'የተሸጡ',
      inquirySingular: 'ጥያቄ',
      inquiryPlural: 'ጥያቄዎች',
      addCar: 'መኪና ጨምር',
      logout: 'ውጣ',
      tabVehicles: 'መኪናዎች',
      tabInquiries: 'ጥያቄዎች',
      loadingInventory: 'በመጫን ላይ...',
      noCarsYet: 'እስካሁን የተመዘገበ መኪና የለም።',
      noCarsSubtitle: 'በድረ-ገጹ ላይ ለማሳየት የመጀመሪያውን መኪና ይጨምሩ።',
      addFirstCar: 'የመጀመሪያውን መኪና ጨምር',
      edit: 'አስተካክል',
      markSold: 'ተሽጧል በል',
      markAvailable: 'ይገኛል በል',
      updating: 'በማዘመን ላይ...',
      delete: 'አጥፋ',
      noInquiriesYet: 'እስካሁን የደንበኛ ጥያቄ የለም።',
      noInquiriesSubtitle: 'ከመኪና ዝርዝር ገጾች የሚላኩ ጥያቄዎች እዚህ ይታያሉ።',
      colPhoto: 'ፎቶ',
      colVehicle: 'መኪና',
      colPrice: 'ዋጋ',
      colStatus: 'ሁኔታ',
      colActions: 'ተግባራት',
      colCustomer: 'ደንበኛ',
      colContact: 'አድራሻ',
      colMessage: 'መልእክት',
      colDate: 'ቀን',
      statusAvailable: 'ይገኛል',
      statusSold: 'ተሽጧል',
    },
  },
};

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = 'nanu_cars_language';

export function LanguageProvider({children}: {children: ReactNode}) {
  const [lang, setLangState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'am' || saved === 'en') {
        return saved;
      }
    }
    return 'en';
  });

  const setLang = (next: Language) => {
    setLangState(next);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, next);
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{lang, setLang, t: DICTIONARY[lang]}}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
