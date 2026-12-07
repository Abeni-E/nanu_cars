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
    telegramChannel: string;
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
    contactTitleMobile: string;
    contactSubtitle: string;
    contactSubtitleMobile: string;
    phoneLabel: string;
    hoursLabel: string;
    hoursShort: string;
    callPrefix: string;
    openInquiryForm: string;
    telegramChannel: string;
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
    sendInquirySubtitleMobile: string;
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
  setup: {
    title: string;
    subtitle: string;
    progressPrefix: string;
    of: string;
    stepsCompleted: string;
    openSupabase: string;
    step1Title: string;
    step1Desc: string;
    copySchemaBtn: string;
    copiedLabel: string;
    viewSql: string;
    hideSql: string;
    step2Title: string;
    step2Desc: string;
    copySeedBtn: string;
    step3Title: string;
    step3Desc: string;
    step4Title: string;
    step4Desc: string;
    step4SecurityNote: string;
    copyUrlVar: string;
    copyKeyVar: string;
    copiedVar: string;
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
      contactLocation: 'Contact',
      telegramChannel: 'Telegram Channel',
      quickLinks: 'Quick Links',
      home: 'Home',
      browseAvailable: 'Browse Available Cars',
      contactInquiries: 'Contact & Inquiries',
      adminDashboard: 'Admin Dashboard',
      hours: 'Monday – Saturday, 8:30 AM – 6:00 PM',
      rightsReserved: 'All rights reserved.',
    },
    home: {
      heroTagline: 'Inspected Imported Vehicles',
      heroTitle: 'Quality Imported Cars.',
      heroSubtitle: 'Inspected sedans, SUVs, and trucks with clear ETB pricing.',
      browseCars: 'Browse Cars',
      callUs: 'Call Us',
      featuredTitle: 'Featured Vehicles',
      featuredSubtitle: 'Newest imported vehicles currently available at our showroom.',
      browseAllCars: 'Browse All Cars',
      noVehiclesTitle: 'No vehicles are listed yet.',
      noVehiclesSubtitle: 'Sign in to the Admin Dashboard to publish your first imported vehicle.',
      goToAdmin: 'Go to Admin Portal',
      whyChoosePrefix: 'Why Choose',
      whyChooseSubtitle: 'Verified imports, clear ETB pricing, and smooth handover.',
      pillars: {
        inspected: {
          title: '01. Inspected Imports',
          summary: 'Checked for mechanical health and verified mileage.',
          detail:
            'Chassis verification, fluid checks, and condition notes ready before you visit.',
          ctaLabel: 'Browse cars',
        },
        pricing: {
          title: '02. Transparent ETB Pricing',
          summary: 'Clear Ethiopian Birr prices with duties explained upfront.',
          detail:
            'No hidden surcharges—every listed ETB price reflects clear terms upfront.',
          ctaLabel: 'Compare prices',
        },
        support: {
          title: '03. Buyer Support',
          summary: 'Guided help from inspection through ownership transfer.',
          detail:
            'Schedule a showroom test drive or review transfer documents with our team.',
          ctaLabel: 'Contact us',
        },
      },
      selectedLabel: 'Selected',
      tapToInspect: 'Tap to inspect',
      contactTitle: 'Speak With Sales',
      contactTitleMobile: 'Contact Sales',
      contactSubtitle:
        'Call or message us to schedule an inspection, request documents, or ask about any vehicle.',
      contactSubtitleMobile: 'Call or message us about any vehicle.',
      phoneLabel: 'Phone',
      hoursLabel: 'Hours',
      hoursShort: 'Mon – Sat, 8:30 AM – 6:00 PM',
      callPrefix: 'Call',
      openInquiryForm: 'Open Vehicle Inquiry Form',
      telegramChannel: 'Telegram Channel',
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
      sendInquirySubtitle: 'Ask about pricing, inspection reports, or schedule a viewing.',
      sendInquirySubtitleMobile: 'Ask about pricing or schedule a viewing.',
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
    setup: {
      title: 'Connect Your Supabase Project',
      subtitle:
        'Follow these 4 steps to link your Supabase database, starter inventory, and admin login in AI Studio preview.',
      progressPrefix: 'Checklist progress:',
      of: 'of',
      stepsCompleted: 'steps completed',
      openSupabase: 'Open Supabase Dashboard',
      step1Title: '01. Run Database & Storage Schema',
      step1Desc:
        'In Supabase, open SQL Editor -> New Query, paste the schema script below, and click Run to create the cars table, inquiries table, Row Level Security, and car-images storage bucket.',
      copySchemaBtn: 'Copy Schema SQL',
      copiedLabel: 'Copied',
      viewSql: 'Preview SQL',
      hideSql: 'Hide SQL',
      step2Title: '02. Load Sample Imported Vehicles (Optional)',
      step2Desc:
        'Copy and run the sample seed SQL in the same SQL Editor to add 3 inspected vehicles priced in ETB so your showroom has live listings immediately.',
      copySeedBtn: 'Copy Sample Cars SQL',
      step3Title: '03. Create Your Admin Login',
      step3Desc:
        'Open Authentication -> Users -> Add user -> Create new user in Supabase and save an email and password to sign in at the Admin page.',
      step4Title: '04. Add Keys to AI Studio Secrets',
      step4Desc:
        'In Supabase Project Settings -> API, copy your Project URL and anon public key. Open Settings -> Secrets in AI Studio, add both keys below, and reload the preview.',
      step4SecurityNote:
        'Security note: Only use the anon public key—never paste your service_role secret into client environment variables.',
      copyUrlVar: 'Copy VITE_SUPABASE_URL',
      copyKeyVar: 'Copy VITE_SUPABASE_ANON_KEY',
      copiedVar: 'Name copied',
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
      contactLocation: 'ያግኙን',
      telegramChannel: 'የቴሌግራም ቻናል',
      quickLinks: 'ፈጣን ማስፈንጠሪያዎች',
      home: 'መነሻ',
      browseAvailable: 'ያሉ መኪናዎችን ይመልከቱ',
      contactInquiries: 'ጥያቄ እና አድራሻ',
      adminDashboard: 'የአስተዳዳሪ ዳሽቦርድ',
      hours: 'ሰኞ – ቅዳሜ፣ ከ2:30 – 12:00',
      rightsReserved: 'መብቱ በህግ የተጠበቀ ነው።',
    },
    home: {
      heroTagline: 'የተፈተሹ ከውጭ የገቡ መኪናዎች',
      heroTitle: 'ጥራት ያላቸው መኪናዎች።',
      heroSubtitle: 'የተፈተሹ ሴዳኖች፣ ኤስዩቪዎች እና የጭነት መኪናዎች በግልጽ የብር ዋጋ።',
      browseCars: 'መኪናዎችን ይመልከቱ',
      callUs: 'ይደውሉልን',
      featuredTitle: 'ተመራጭ መኪናዎች',
      featuredSubtitle: 'በማሳያ ቤታችን ውስጥ ያሉ አዲስ የገቡ መኪናዎች።',
      browseAllCars: 'ሁሉንም መኪናዎች ይመልከቱ',
      noVehiclesTitle: 'እስካሁን የተመዘገበ መኪና የለም።',
      noVehiclesSubtitle: 'የመጀመሪያውን መኪና ለመጨመር ወደ አስተዳዳሪ ገጽ ይግቡ።',
      goToAdmin: 'ወደ አስተዳዳሪ ገጽ ይሂዱ',
      whyChoosePrefix: 'ለምን',
      whyChooseSubtitle: 'የተረጋገጡ መኪናዎች፣ ግልጽ የብር ዋጋ እና ቀላል ርክክብ።',
      pillars: {
        inspected: {
          title: '01. የተፈተሹ መኪናዎች',
          summary: 'ለሜካኒካል ብቃት እና ትክክለኛ ኪሎ ሜትር የተፈተሹ።',
          detail: 'የሻሲ ማረጋገጫ፣ የዘይት ፍተሻ እና የሁኔታ ማስታወሻ ዝግጁ ነው።',
          ctaLabel: 'መኪናዎችን ይመልከቱ',
        },
        pricing: {
          title: '02. ግልጽ የብር ዋጋ',
          summary: 'ጉምሩክ እና ቀረጥ በግልጽ ተብራርተው የቀረበ ዋጋ።',
          detail: 'ድብቅ ክፍያ የለም—እያንዳንዱ ዋጋ ግልጽ ውልን ያሳያል።',
          ctaLabel: 'ዋጋዎችን ያነጻጽሩ',
        },
        support: {
          title: '03. የግዢ ድጋፍ',
          summary: 'ከፍተሻ እስከ ስም ማዞር እና ርክክብ ድረስ ሙሉ ድጋፍ።',
          detail: 'የሙከራ መንዳት ቀጠሮ ይያዙ ወይም ሰነዶችን ከቡድናችን ጋር ይገምግሙ።',
          ctaLabel: 'ያግኙን',
        },
      },
      selectedLabel: 'ተመርጧል',
      tapToInspect: 'ለመመልከት ይንኩ',
      contactTitle: 'ከሽያጭ ክፍል ጋር ይነጋገሩ',
      contactTitleMobile: 'ሽያጭ ክፍልን ያግኙ',
      contactSubtitle:
        'ፍተሻ ለመያዝ፣ ሰነዶችን ለመጠየቅ ወይም ስለ ማንኛውም መኪና ለመጠየቅ ይደውሉልን።',
      contactSubtitleMobile: 'ስለ ማንኛውም መኪና ይደውሉ ወይም ይጠይቁ።',
      phoneLabel: 'ስልክ',
      hoursLabel: 'የሥራ ሰዓት',
      hoursShort: 'ሰኞ – ቅዳሜ፣ ከ2:30 – 12:00',
      callPrefix: 'ይደውሉ',
      openInquiryForm: 'የመኪና መጠየቂያ ቅጽ ይክፈቱ',
      telegramChannel: 'የቴሌግራም ቻናል',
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
      sendInquirySubtitle: 'ስለ ዋጋ፣ የፍተሻ ሪፖርት ወይም የእይታ ቀጠሮ ይጠይቁ።',
      sendInquirySubtitleMobile: 'ስለ ዋጋ ወይም የእይታ ቀጠሮ ይጠይቁ።',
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
    setup: {
      title: 'የSupabase ፕሮጀክትዎን ያገናኙ',
      subtitle:
        'በAI Studio ቅድመ-እይታ ውስጥ የSupabase ዳታቤዝ፣ የመነሻ መኪናዎች እና የአስተዳዳሪ መግቢያ ለማገናኘት እነዚህን 4 ደረጃዎች ይከተሉ።',
      progressPrefix: 'የሂደት ሁኔታ፡',
      of: 'ከ',
      stepsCompleted: 'ደረጃዎች ተጠናቀዋል',
      openSupabase: 'Supabase Dashboard ይክፈቱ',
      step1Title: '01. የዳታቤዝ እና የማከማቻ ቅንብር SQL ያስኪዱ',
      step1Desc:
        'በSupabase ውስጥ SQL Editor -> New Query ይክፈቱ፤ ከታች ያለውን Schema SQL ገልብጠው Run የሚለውን ይጫኑ (cars፣ inquiries፣ RLS እና car-images ይፈጠራሉ)።',
      copySchemaBtn: 'Schema SQL ቅዳ',
      copiedLabel: 'ተቀድቷል',
      viewSql: 'SQL አሳይ',
      hideSql: 'SQL ደብቅ',
      step2Title: '02. የናሙና መኪናዎችን ያስገቡ (አማራጭ)',
      step2Desc:
        'በማሳያ ቤቱ ላይ ወዲያውኑ 3 በብር የተተመኑ መኪናዎችን ለማየት ከታች ያለውን የናሙና SQL በSQL Editor ውስጥ ገልብጠው ያስኪዱ።',
      copySeedBtn: 'የናሙና መኪና SQL ቅዳ',
      step3Title: '03. የአስተዳዳሪ መለያ ይፍጠሩ',
      step3Desc:
        'በSupabase Authentication -> Users -> Add user -> Create new user በመግባት በአስተዳዳሪ ገጹ መግቢያ የሚጠቀሙበትን ኢሜይል እና የይለፍ ቃል ይፍጠሩ።',
      step4Title: '04. ቁልፎቹን በAI Studio Secrets ያስቀምጡ',
      step4Desc:
        'በSupabase Project Settings -> API ውስጥ Project URL እና anon public ቁልፍን ይቅዱ። ከዚያ በAI Studio Settings -> Secrets ውስጥ ሁለቱንም ስሞች ጨምረው ገጹን ያድሱ።',
      step4SecurityNote:
        'የደህንነት ማሳሰቢያ፡ anon public ቁልፍን ብቻ ይጠቀሙ፤ service_role ሚስጥራዊ ቁልፍን በፍጹም አያስገቡ።',
      copyUrlVar: 'VITE_SUPABASE_URL ቅዳ',
      copyKeyVar: 'VITE_SUPABASE_ANON_KEY ቅዳ',
      copiedVar: 'ስሙ ተቀድቷል',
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
