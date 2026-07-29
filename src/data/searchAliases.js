const searchAliases = [
  {
    id: "janm-pramaanpatra",
    aliases: ["જન્મ પ્રમાણપત્ર", "જન્મ", "birth certificate", "birth", "janm", "janma certificate", "બાળક જન્મ", "જન્મ સર્ટીફિકેટ", "બાળક નોંધણી", "જન્મ નોંધણી"]
  },
  {
    id: "mrutyu-pramaanpatra",
    aliases: ["મૃત્યુ પ્રમાણપત્ર", "મૃત્યુ", "death certificate", "death", "mrutyu", "મરણ પ્રમાણપત્ર", "ડેથ સર્ટીફિકેટ", "મરણ નોંધણી", "ડેથ રજિસ્ટ્રેશન", "મૃત્યુ નોંધણી"]
  },
  {
    id: "lagna-pramaanpatra",
    aliases: ["લગ્ન પ્રમાણપત્ર", "લગ્ન", "marriage certificate", "marriage", "lagna", "લગ્ન નોંધણી", "મેરેજ સર્ટીફિકેટ", "court marriage", "લગ્ન નોંધણી પ્રમાણપત્ર", "વિવાહ નોંધણી"]
  },
  {
    id: "parivar-nondhni",
    aliases: ["પરિવાર નોંધણી", "પરિવાર", "family registration", "parivar", "family", "ફેમિલી રજિસ્ટ્રેશન", "કુટુંબ નોંધણી", "family register", "પરિવાર રજિસ્ટર", "સંયુક્ત પરિવાર"]
  },
  {
    id: "aavakno-dakhalo",
    aliases: ["આવકનો દાખલો", "આવક", "income certificate", "income", "aavak", "aavak no dakhlo", "આવકનું પ્રમાણપત્ર", "આવક દાખલો", "ઇન્કમ સર્ટીફિકેટ", "ઇન્કમ"]
  },
  {
    id: "jatin-dakhalo",
    aliases: ["જાતિનો દાખલો", "જાતિ", "caste certificate", "caste", "jatin", "jati", "જાતિ પ્રમાણપત્ર", "જાતિ દાખલો", "કાસ્ટ સર્ટીફિકેટ", "જાતિ નોંધણી"]
  },
  {
    id: "non-creamy-layer",
    aliases: ["નોન ક્રીમી લેયર", "NCL", "non creamy layer", "noni creamy layer", "creamy layer", "એનસીએલ", "નોન ક્રીમી", "ઉત્પન્ન", "NCL certificate", "નોન ક્રીમી લેયર પ્રમાણપત્ર"]
  },
  {
    id: "ews",
    aliases: ["EWS", "ews certificate", "economically weaker", "ईडब्ल्यूएस", "આર્થિક રીતે નબળા", "EWS પ્રમાણપત્ર", "આર્થિક નબળા વર્ગ", "EWS સર્ટીફિકેટ", "economically weaker section", "10% અનામત"]
  },
  {
    id: "bonafide",
    aliases: ["બોનાફાઈડ", "bonafide", "bonafide certificate", "બોનાફાઈડ પ્રમાણપત્ર", "અભ્યાસ પ્રમાણપત્ર", "study certificate", "શાળા પ્રમાણપત્ર", "બોનાફાઇડ", "શાળા ચારિત્ર્ય પ્રમાણપત્ર", "બોનાફાઈડ સર્ટીફિકેટ"]
  },
  {
    id: "scholarship",
    aliases: ["સ્કોલરશીપ", "scholarship", "શિષ્યવૃત્તિ", "વિદ્યાર્થી સ્કોલરશીપ", "students scholarship", "શિષ્યવૃત્તિ અરજી", "post matric", "NSP", "રાષ્ટ્રીય શિષ્યવૃત્તિ", "અભ્યાસ અનુદાન"]
  },
  {
    id: "aadhar-card",
    aliases: ["આધાર કાર્ડ", "આધાર", "aadhar", "aadhaar", "aadhar card", "aadhaar card", "UIDAI", "આધાર કાર્ડ ડાઉનલોડ", "e-aadhar", "આધાર અપડેટ", "આધાર નંબર", "બાયોમેટ્રિક"]
  },
  {
    id: "pan-card",
    aliases: ["PAN કાર્ડ", "PAN", "pan card", "pan", "આવકવેરો", "income tax", "e-pan", "પાન કાર્ડ", "પર્મેનન્ટ અકાઉન્ટ નંબર", "PAN નંબર", "આવકવેરા વિભાગ"]
  },
  {
    id: "matdar-card",
    aliases: ["મતદાર કાર્ડ", "મતદાર", "voter id", "voter card", "matdar", "voter", "ઇપિક", "EPIC", "મતદાર યાદી", "ચૂંટણી કાર્ડ", "મતદાર ઓળખપત્ર"]
  },
  {
    id: "passport",
    aliases: ["પાસપોર્ટ", "passport", "પાસપોર્ટ બનાવવો", "passport seva", "ઇન્ટરનેશનલ પાસપોર્ટ", "international passport", "PSK", "પાસપોર્ટ સેવા કેન્દ્ર", "વિદેશ મુસાફરી", "passport renewal"]
  },
  {
    id: "driving-licence",
    aliases: ["ડ્રાઇવિંગ લાઇસન્સ", "driving licence", "driving license", "DL", "ડીએલ", "transport licence", "લર્નિંગ લાઇસન્સ", "driving", "RTO", "વાહન ચલાવવાનો લાઇસન્સ", "ડ્રાઇવિંગ લાયસન્સ"]
  },
  {
    id: "7-12-utaro",
    aliases: ["7/12 ઉતારો", "7/12", "સાત-બાર", "7 12", "sataro", "satbaro", "જમીન રેકોર્ડ", "land record", "anyror", "એનીરોર", "જમીન ઉતારો", "જમાબંધી ઉતારો"]
  },
  {
    id: "8a",
    aliases: ["8A", "8a", "8-A", "આઠ-એ", "8A નકશો", "જમીન નકશો", "land map", "eight a", "field map", "પ્લોટ નકશો", "સર્વે નકશો"]
  },
  {
    id: "vf6",
    aliases: ["VF6", "vf6", "વીએફ-6", "જમીન ફોર્મ", "land form", "ખેડૂત ફોર્મ", "વિલેજ ફોર્મ 6", "village form 6", "નામાંતરણ ફોર્મ", "જમીન નામાંતરણ"]
  },
  {
    id: "property-card",
    aliases: ["પ્રોપર્ટી કાર્ડ", "property card", "મિલકત કાર્ડ", "property", "મિલકતનો દાખલો", "prop card", "મિલકત રેકોર્ડ", "પ્રોપર્ટી રેકોર્ડ", "મકાન દાખલો", "મિલકતનો રેકોર્ડ"]
  },
  {
    id: "jantri-rate",
    aliases: ["જાંત્રી રેટ", "jantri", "જાંત્રી", "jantri rate", "જમીન દર", "land rate", "ready reckoner", "government land rate", "સરકારી જમીન દર", "જાંત્રી મૂલ્ય", "મિલકત મૂલ્ય"]
  },
  {
    id: "pm-kisan",
    aliases: ["PM કિસાન", "pm kisan", "પીએમ કિસાન", "kisan samman", "ખેડૂત સન્માન", "kisan", "6000", "ખેડૂત", "farmer scheme", "PMKISAN", "ખેડૂત સન્માન નિધિ"]
  },
  {
    id: "kcc",
    aliases: ["KCC", "kcc", "kisan credit card", "ખેડૂત ક્રેડિટ કાર્ડ", "farm loan", "ખેતી લોન", "agriculture loan", "ખેડૂત કાર્ડ", "કિસાન ક્રેડિટ કાર્ડ", "ખેતી ધિરાણ"]
  },
  {
    id: "crop-insurance",
    aliases: ["પાક વીમો", "crop insurance", "Fasal Bima", "ફસલ બીમા", "પાક", "crop", "ખેતી વીમો", "PMFBY", "પ્રધાનમંત્રી ફસલ બીમા", "ખેડૂત વીમો", "પાક સુરક્ષા"]
  },
  {
    id: "ayushman-card",
    aliases: ["આયુષ્માન કાર્ડ", "ayushman", "આયુષ્માન ભારત", "ayushman bharat", "PMJAY", "pmjay", "મફત સારવાર", "आयुष्मान कार्ड", "health card", "ગોલ્ડન કાર્ડ", "આરોગ્ય વીમો", "5 લાખ સારવાર"]
  },
  {
    id: "abha-card",
    aliases: ["ABHA કાર્ડ", "abha", "આભા કાર્ડ", "health id", "આયુષ્માન ભારત હેલ્થ અકાઉન્ટ", "digital health", "આભા હેલ્થ આઈડી", "ડિજિટલ હેલ્થ", "abha health id", "આરોગ્ય ખાતું"]
  },
  {
    id: "disability-certificate",
    aliases: ["અપંગતા પ્રમાણપત્ર", "disability", "અપંગ", "divyang", "દિવ્યાંગ", "disability certificate", "અપંગતા", "દિવ્યાંગ પ્રમાણપત્ર", "અપંગતા ઓળખपत्र", "40% અપંગતા"]
  },
  {
    id: "savings-account",
    aliases: ["બચત ખાતું", "savings account", "બેંક ખાતું", "bank account", "saving account", "ખાતું ખોલાવવું", "બેંક નોંધણી", "બેંક ખાતું ખોલાવવું", "બચત ખાતું ખોલાવવું", "નવું ખાતું"]
  },
  {
    id: "kyc",
    aliases: ["KYC", "kyc", "KYC અપડેટ", "know your customer", "બેંક KYC", "aadhaar KYC", "e-KYC", "KYC વેરિફિકેશન", "ઓળખ ચકાસણી", "ગ્રાહક ઓળખ"]
  },
  {
    id: "home-loan",
    aliases: ["ગૃહ લોન", "home loan", "મકાન લોન", "house loan", "ઘર લોન", "ગૃહ ધિરાણ", "હાઉસિંગ લોન", "મકાન ખરીદી લોન", "PM આવાસ લોન", "ગૃહ ધિરાણ યોજના"]
  },
  {
    id: "education-loan",
    aliases: ["શિક્ષણ લોન", "education loan", "study loan", "student loan", "વિદ્યાર્થી લોન", "અભ્યાસ લોન", "એજ્યુકેશન લોન", "કોલેજ લોન", "વિદેશ અભ્યાસ લોન", "શૈક્ષણિક ધિરાણ"]
  },
  {
    id: "gold-loan",
    aliases: ["ગોલ્ડ લોન", "gold loan", "સોનું લોન", "ગિરવે લોન", "gold", "સોના પર લોન", "બુલિયન લોન", "સોના ગિરવી", "જ્વેલરી લોન", "સોનાના દાગીના લોન"]
  },
  {
    id: "building-permission",
    aliases: ["બિલ્ડીંગ પરમિશન", "building permission", "building plan", "બાંધકામ પરવાનગી", "મકાન બાંધકામ", "construction permission", "બિલ્ડીંગ પ્લાન", "મકાન પરવાનગી", "બાંધકામ મંજૂરી", "હાઉસ કન્સ્ટ્રક્શન"]
  },
  {
    id: "property-tax",
    aliases: ["મિલકત વેરો", "property tax", "house tax", "ઘર વેરો", "મકાન વેરો", "નગરપાલિકા વેરો", "પ્રોપર્ટી ટેક્સ", "મિલકત કર", "નગરપાલિકા કર", "ટેક્સ ભરપાઈ"]
  },
  {
    id: "water-connection",
    aliases: ["પાણી જોડાણ", "water connection", "water supply", "પાણી કનેક્શન", "નળ જોડાણ", "પાણીનું જોડાણ", "નળનું પાણી", "પાણી કનેક્શન અરજી", "નવું પાણી જોડાણ", "વોટર કનેક્શન"]
  },
  {
    id: "electricity-connection",
    aliases: ["વીજળી જોડાણ", "electricity connection", "વીજ કનેક્શન", "light connection", "વીજળી", "બિજલી", "વીજ જોડાણ", "MGVCL", "PGVCL", "નવું વીજ જોડાણ"]
  },
  {
    id: "old-age-pension",
    aliases: ["વૃદ્ધાવસ્થા પેન્શન", "old age pension", "vrudhdhavastha", "બુઢાપાનું પેન્શન", "senior citizen pension", "ઓલ્ડ એજ પેન્શન", "વૃદ્ધ પેન્શન", "બુઢાપા પેન્શન", "IGNOAPS", "વયોવૃદ્ધ પેન્શન"]
  },
  {
    id: "widow-pension",
    aliases: ["વિધવા પેન્શન", "widow pension", "વિધવા", "vidhwa pension", "widow", "રાંડ પેન્શન", "વિધવા સહાય", "બેગમ પેન્શન", "વિધવા યોજના", "IGNWPS"]
  },
  {
    id: "disability-pension",
    aliases: ["અપંગ પેન્શન", "disability pension", "divyang pension", "દિવ્યાંગ પેન્શન", "અપંગતા પેન્શન", "દિવ્યાંગ સહાય", "અપંગ સહાય યોજના", "IGNDPS", "વિકલાંગ પેન્શન"]
  },
  {
    id: "atal-pension",
    aliases: ["અટલ પેન્શન યોજના", "atal pension", "APY", "apy", "pension yojana", "અટલ પેન્શન", "અટલ યોજના", "રાષ્ટ્રીય પેન્શન યોજના", "1000 પેન્શન", "5000 પેન્શન"]
  },
  {
    id: "gst-registration",
    aliases: ["GST", "gst registration", "જીએસટી", "gst નોંધણી", "જીએસટી રજિસ્ટ્રેશન", "goods and services tax", "જીએસટી નંબર", "GST નોંધણી", "ગુડ્સ એન્ડ સર્વિસ ટેક્સ", "GST રજિસ્ટ્રેશન"]
  },
  {
    id: "udyam-registration",
    aliases: ["ઉદ્યમ", "udyam", "udyam registration", "MSME", "udyog aadhaar", "વ્યવસાય નોંધણી", "ઉદ્યોગ", "ઉદ્યમ નોંધણી", "લઘુ ઉદ્યોગ", "MSME નોંધણી", "ઉદ્યોગ નોંધણી"]
  },
  {
    id: "shop-act",
    aliases: ["શોપ એક્ટ", "shop act", "દુકાન લાયસન્સ", "shop license", "દુકાન નોંધણી", "shop and establishment", "દુકાન અને સ્થાપના લાયસન્સ", "વ્યવસાય લાયસન્સ", "શોપ એન્ડ એસ્ટેબ્લિશમેન્ટ", "સ્થાપના લાયસન્સ"]
  },
  {
    id: "fssai",
    aliases: ["FSSAI", "fssai", "food license", "ફૂડ લાયસન્સ", "ખાદ્ય લાયસન્સ", "food safety", "FSSAI લાયસન્સ", "ખાદ્ય સલામતી લાયસન્સ", "ખાદ્ય પરવાનગી", "ફૂડ સેફ્ટી"]
  },
  {
    id: "affidavit",
    aliases: ["એફિડેવિટ", "affidavit", "સોગંદનામું", "જુરાંત", "એફિડેવિટ નોટરી", "શપથ પત્ર", "નોટરી", "નોટરી એફિડેવિટ", "સોગંદનામું નોટરી", "શપથ ઘોષણા"]
  },
  {
    id: "rent-agreement",
    aliases: ["ભાડા કરાર", "rent agreement", "rental agreement", "lease agreement", "કરાર", "lease", "ભાડા કરાર કરાર", "મકાન ભાડા કરાર", "રેન્ટ એગ્રીમેન્ટ", "ભાડા કરાર નોટરી"]
  },
  {
    id: "power-of-attorney",
    aliases: ["પાવર ઓફ એટર્ની", "power of attorney", "POA", "વકાલતનામું", "મુક્તિયારનામું", "પાવર ઓફ એટોર્ની", "POA નોટરી", "એટર્ની અધિકાર", "વકીલનામું", "મુક્તિઆરનામું"]
  },
  {
    id: "gift-deed",
    aliases: ["ગિફ્ટ ડીડ", "gift deed", "ગિફ્ટ ડીડ", "દાનપત્ર", "donation deed", "ભેટપત્ર", "ગિફ્ટ ડીડ રજિસ્ટ્રેશન", "ભેટ નોંધણી", "મિલકત ભેટ", "ગિફ્ટ ડીડ નોંધણી"]
  },
  {
    id: "will",
    aliases: ["વસીયતનામું", "will", "વિલ", "last will", "testament", "મૃત્યુપત્ર", "વસીયત", "છેલ્લી વસીયત", "વસિયતનામું", "વિલ નોટરી"]
  },
  {
    id: "rc-book",
    aliases: ["RC બુક", "rc book", "આરસી", "registration certificate", "vehicle registration", "વાહન નોંધણી", "number plate", "RC ડાઉનલોડ", "વાહન RC", "mParivahan", "વાહન રજિસ્ટ્રેશન"]
  },
  {
    id: "transfer-ownership",
    aliases: ["માલિકી હસ્તાંતર", "transfer ownership", "vehicle transfer", "વાહન ટ્રાન્સફર", "RC ટ્રાન્સફર", "transfer of ownership", "વાહન માલિકી ટ્રાન્સફર", "ફોર્મ 29", "ફોર્મ 30", "RTO ટ્રાન્સફર"]
  },
  {
    id: "vehicle-insurance",
    aliases: ["વાહન વીમો", "vehicle insurance", "car insurance", "motor insurance", "ગાડી વીમો", "two wheeler insurance", "third party insurance", "મોટર વીમો", "ઓટો વીમો", "વાહન વીમો રિન્યુ"]
  }
];

export default searchAliases;
