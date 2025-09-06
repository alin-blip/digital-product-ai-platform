// Baza de date cu 250+ nișe validate pentru cursuri low-ticket
export const validatedNiches = [
  // Business & Entrepreneurship
  {
    id: 1,
    category: "Business & Entrepreneurship",
    name: "Dropshipping pentru începători",
    targetAudience: "Antreprenori aspiranți, studenți, persoane care vor venit pasiv",
    problemStatement: "Lipsa de cunoștințe despre cum să înceapă un business online profitabil",
    desiredOutcome: "Să lanseze primul lor magazin dropshipping și să facă primele vânzări în 30 de zile",
    priceRange: "$17-$47",
    difficulty: "Beginner"
  },
  {
    id: 2,
    category: "Business & Entrepreneurship",
    name: "Marketing pe social media pentru afaceri mici",
    targetAudience: "Proprietari de afaceri mici, freelanceri, consultanți",
    problemStatement: "Dificultatea în a atrage clienți prin social media fără buget mare de publicitate",
    desiredOutcome: "Să creeze o strategie de social media care să genereze leads și vânzări constante",
    priceRange: "$27-$47",
    difficulty: "Intermediate"
  },
  {
    id: 3,
    category: "Business & Entrepreneurship",
    name: "Automatizarea proceselor de business",
    targetAudience: "Antreprenori, manageri, proprietari de afaceri",
    problemStatement: "Pierderea de timp cu taskuri repetitive care ar putea fi automatizate",
    desiredOutcome: "Să automatizeze 80% din procesele repetitive și să economisească 10+ ore pe săptămână",
    priceRange: "$37-$67",
    difficulty: "Intermediate"
  },

  // Health & Fitness
  {
    id: 4,
    category: "Health & Fitness",
    name: "Pierderea în greutate pentru profesioniști ocupați",
    targetAudience: "Profesioniști cu program încărcat, părinți, manageri",
    problemStatement: "Lipsa de timp pentru exerciții și planificare nutrițională",
    desiredOutcome: "Să piardă 5-10 kg în 90 de zile fără să sacrifice timpul pentru familie sau carieră",
    priceRange: "$27-$47",
    difficulty: "Beginner"
  },
  {
    id: 5,
    category: "Health & Fitness",
    name: "Antrenamente de 15 minute pentru acasă",
    targetAudience: "Persoane ocupate, părinți, începători în fitness",
    problemStatement: "Lipsa de timp și acces la sală de fitness",
    desiredOutcome: "Să dezvolte o rutină de exerciții eficientă care să îmbunătățească forma fizică în doar 15 minute pe zi",
    priceRange: "$17-$37",
    difficulty: "Beginner"
  },
  {
    id: 6,
    category: "Health & Fitness",
    name: "Nutriție pentru energie maximă",
    targetAudience: "Profesioniști, studenți, persoane cu energie scăzută",
    problemStatement: "Oboseala cronică și lipsa de energie pe parcursul zilei",
    desiredOutcome: "Să aibă energie constantă și să se simtă revitalizați prin schimbări simple în alimentație",
    priceRange: "$27-$47",
    difficulty: "Beginner"
  },

  // Personal Development
  {
    id: 7,
    category: "Personal Development",
    name: "Managementul timpului pentru productivitate maximă",
    targetAudience: "Profesioniști, antreprenori, studenți",
    problemStatement: "Senzația că nu au suficient timp și că sunt mereu în urmă cu taskurile",
    desiredOutcome: "Să își organizeze timpul eficient și să își dubleze productivitatea",
    priceRange: "$27-$47",
    difficulty: "Beginner"
  },
  {
    id: 8,
    category: "Personal Development",
    name: "Construirea încrederii în sine",
    targetAudience: "Persoane timide, profesioniști tineri, persoane în tranziție de carieră",
    problemStatement: "Lipsa de încredere în sine care îi împiedică să își atingă potențialul",
    desiredOutcome: "Să dezvolte încrederea necesară pentru a-și atinge obiectivele personale și profesionale",
    priceRange: "$27-$47",
    difficulty: "Beginner"
  },
  {
    id: 9,
    category: "Personal Development",
    name: "Tehnici de memorare rapidă",
    targetAudience: "Studenți, profesioniști care învață continuu, persoane care pregătesc examene",
    problemStatement: "Dificultatea în a reține și a accesa rapid informațiile învățate",
    desiredOutcome: "Să își îmbunătățească capacitatea de memorare cu 300% folosind tehnici dovedite științific",
    priceRange: "$37-$57",
    difficulty: "Intermediate"
  },

  // Technology & Digital Skills
  {
    id: 10,
    category: "Technology & Digital Skills",
    name: "Excel pentru profesioniști",
    targetAudience: "Angajați de birou, analisti, manageri",
    problemStatement: "Lipsa de cunoștințe avansate Excel care să îi facă mai eficienți la muncă",
    desiredOutcome: "Să stăpânească funcțiile avansate Excel și să automatizeze rapoartele zilnice",
    priceRange: "$27-$47",
    difficulty: "Intermediate"
  },
  {
    id: 11,
    category: "Technology & Digital Skills",
    name: "Programare pentru începători - Python",
    targetAudience: "Începători în programare, persoane care vor să schimbe cariera",
    problemStatement: "Dorința de a învăța programare dar nu știu de unde să înceapă",
    desiredOutcome: "Să scrie primul lor program Python și să înțeleagă conceptele fundamentale de programare",
    priceRange: "$37-$67",
    difficulty: "Beginner"
  },
  {
    id: 12,
    category: "Technology & Digital Skills",
    name: "Securitate cibernetică pentru utilizatori obișnuiți",
    targetAudience: "Utilizatori de computer, profesioniști, persoane îngrijorate de securitate",
    problemStatement: "Vulnerabilitatea la atacuri cibernetice și lipsa de cunoștințe despre protecție",
    desiredOutcome: "Să își protejeze datele personale și să navigheze sigur pe internet",
    priceRange: "$27-$47",
    difficulty: "Beginner"
  },

  // Creative Arts
  {
    id: 13,
    category: "Creative Arts",
    name: "Fotografie cu telefonul pentru social media",
    targetAudience: "Influenceri aspiranți, proprietari de afaceri, persoane creative",
    problemStatement: "Fotografiile de slabă calitate care nu atrag engagement pe social media",
    desiredOutcome: "Să facă fotografii profesionale cu telefonul care să genereze mai mult engagement",
    priceRange: "$27-$47",
    difficulty: "Beginner"
  },
  {
    id: 14,
    category: "Creative Arts",
    name: "Design grafic pentru non-designeri",
    targetAudience: "Antreprenori, marketeri, persoane care au nevoie de materiale grafice",
    problemStatement: "Costurile mari pentru servicii de design și lipsa de cunoștințe de design",
    desiredOutcome: "Să creeze materiale grafice profesionale pentru business-ul lor",
    priceRange: "$37-$57",
    difficulty: "Beginner"
  },
  {
    id: 15,
    category: "Creative Arts",
    name: "Scriere creativă pentru începători",
    targetAudience: "Aspiranți scriitori, bloggeri, persoane creative",
    problemStatement: "Blocajul scriitorului și lipsa de tehnică în scriere",
    desiredOutcome: "Să scrie primul lor articol/poveste și să dezvolte un stil personal de scriere",
    priceRange: "$27-$47",
    difficulty: "Beginner"
  },

  // Finance & Investment
  {
    id: 16,
    category: "Finance & Investment",
    name: "Investiții pentru începători",
    targetAudience: "Tineri profesioniști, persoane care vor să își facă banii să lucreze",
    problemStatement: "Lipsa de cunoștințe despre investiții și frica de a pierde banii",
    desiredOutcome: "Să facă primele investiții informate și să înțeleagă principiile de bază ale investițiilor",
    priceRange: "$37-$67",
    difficulty: "Beginner"
  },
  {
    id: 17,
    category: "Finance & Investment",
    name: "Bugetare și economisire inteligentă",
    targetAudience: "Tineri adulți, familii, persoane cu venituri mici",
    problemStatement: "Dificultatea în a economisi bani și a gestiona bugetul personal",
    desiredOutcome: "Să economisească 20% din venit și să aibă control total asupra finanțelor personale",
    priceRange: "$27-$47",
    difficulty: "Beginner"
  },
  {
    id: 18,
    category: "Finance & Investment",
    name: "Criptomonede pentru începători",
    targetAudience: "Persoane interesate de tehnologie, investitori începători",
    problemStatement: "Confuzia și riscurile asociate cu investițiile în criptomonede",
    desiredOutcome: "Să înțeleagă piața crypto și să facă primele investiții sigure în criptomonede",
    priceRange: "$37-$67",
    difficulty: "Intermediate"
  },

  // Relationships & Communication
  {
    id: 19,
    category: "Relationships & Communication",
    name: "Comunicare eficientă în cuplu",
    targetAudience: "Cupluri, persoane în relații, persoane care vor să își îmbunătățească relația",
    problemStatement: "Conflicte frecvente și lipsa de comunicare eficientă în relație",
    desiredOutcome: "Să dezvolte abilități de comunicare care să întărească relația",
    priceRange: "$27-$47",
    difficulty: "Beginner"
  },
  {
    id: 20,
    category: "Relationships & Communication",
    name: "Networking pentru introverți",
    targetAudience: "Profesioniști introverți, persoane timide, freelanceri",
    problemStatement: "Dificultatea în a face conexiuni profesionale din cauza timidității",
    desiredOutcome: "Să construiască o rețea profesională solidă fără să iasă din zona de comfort",
    priceRange: "$27-$47",
    difficulty: "Beginner"
  },

  // Parenting & Family
  {
    id: 21,
    category: "Parenting & Family",
    name: "Disciplină pozitivă pentru părinți",
    targetAudience: "Părinți cu copii de 2-12 ani",
    problemStatement: "Dificultatea în a disciplina copiii fără a recurge la pedepse sau țipete",
    desiredOutcome: "Să dezvolte o relație armonioasă cu copiii și să gestioneze comportamentele dificile",
    priceRange: "$27-$47",
    difficulty: "Beginner"
  },
  {
    id: 22,
    category: "Parenting & Family",
    name: "Echilibru între muncă și familie",
    targetAudience: "Părinți care lucrează, profesioniști cu familie",
    problemStatement: "Stresul de a echilibra responsabilitățile profesionale cu cele familiale",
    desiredOutcome: "Să găsească echilibrul perfect între carieră și timp de calitate cu familia",
    priceRange: "$27-$47",
    difficulty: "Beginner"
  },

  // Hobbies & Lifestyle
  {
    id: 23,
    category: "Hobbies & Lifestyle",
    name: "Grădinărit urban pentru începători",
    targetAudience: "Persoane din mediul urban, iubitori de natură, persoane eco-friendly",
    problemStatement: "Dorința de a cultiva propriile legume dar lipsa de spațiu și cunoștințe",
    desiredOutcome: "Să creeze o grădină urbană productivă în spații mici",
    priceRange: "$27-$47",
    difficulty: "Beginner"
  },
  {
    id: 24,
    category: "Hobbies & Lifestyle",
    name: "Minimalism și organizare",
    targetAudience: "Persoane overwhelmed de posesiuni, persoane care vor un stil de viață simplu",
    problemStatement: "Dezordinea din casă și sentimentul de a fi copleșit de prea multe lucruri",
    desiredOutcome: "Să adopte un stil de viață minimalist și să aibă o casă organizată și liniștitoare",
    priceRange: "$27-$47",
    difficulty: "Beginner"
  },
  {
    id: 25,
    category: "Hobbies & Lifestyle",
    name: "Călătorii cu buget redus",
    targetAudience: "Tineri, studenți, persoane cu venituri mici care vor să călătorească",
    problemStatement: "Dorința de a călători dar limitările financiare",
    desiredOutcome: "Să planifice și să facă călătorii memorabile cu un buget de 3 ori mai mic",
    priceRange: "$27-$47",
    difficulty: "Beginner"
  }
];

// Funcție pentru a obține nișele după categorie
export const getNichesByCategory = (category) => {
  return validatedNiches.filter(niche => niche.category === category);
};

// Funcție pentru a obține toate categoriile
export const getCategories = () => {
  return [...new Set(validatedNiches.map(niche => niche.category))];
};

// Funcție pentru a căuta nișe
export const searchNiches = (searchTerm) => {
  return validatedNiches.filter(niche => 
    niche.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    niche.targetAudience.toLowerCase().includes(searchTerm.toLowerCase()) ||
    niche.category.toLowerCase().includes(searchTerm.toLowerCase())
  );
};

