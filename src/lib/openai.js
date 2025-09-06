// Biblioteca pentru integrarea cu OpenAI API
const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY || process.env.OPENAI_API_KEY;
const OPENAI_API_BASE = import.meta.env.VITE_OPENAI_API_BASE || process.env.OPENAI_API_BASE || 'https://api.openai.com/v1';

class OpenAIService {
  constructor() {
    this.apiKey = OPENAI_API_KEY;
    this.baseURL = OPENAI_API_BASE;
  }

  async makeRequest(endpoint, data) {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('OpenAI API Error:', error);
      throw error;
    }
  }

  async generateCourseContent(prompt, language = 'ro') {
    const systemPrompt = language === 'ro' 
      ? "Ești un expert în crearea de cursuri educaționale. Generezi conținut structurat, practic și ușor de înțeles în limba română."
      : "You are an expert in creating educational courses. Generate structured, practical, and easy-to-understand content in English.";

    const data = {
      model: "gpt-4",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: prompt }
      ],
      temperature: 0.7,
      max_tokens: 4000
    };

    return await this.makeRequest('/chat/completions', data);
  }

  async generateLowTicketCourse(niche, targetAudience, transformation, language = 'ro') {
    const prompt = language === 'ro' 
      ? `Creează un curs low-ticket (${niche.priceRange}) pentru nișa "${niche.name}" folosind formula PERC.

Audiența țintă: ${targetAudience}
Problema: ${niche.problemStatement}
Transformarea dorită: ${transformation}

Structura cursului trebuie să aibă 6 piloni, fiecare cu:
1. Focus Clar - obiectivul specific al pilonului
2. Quick Win Action - o acțiune imediată cu rezultat vizibil
3. Why It Works - știința și psihologia din spate
4. Step-by-Step Plan - plan detaliat de implementare
5. Plug-and-Play Resources - template-uri și instrumente
6. Real-Life Example - exemplu practic de aplicare

Pentru fiecare pilon, aplică formula PERC:
- P (Plan): Traseu simplu și clar
- E (Eliminate): Eliminarea obstacolelor
- R (Replace): Sisteme mai inteligente
- C (Create): Construirea de elemente noi

Generează conținutul complet pentru toți cei 6 piloni.`
      : `Create a low-ticket course (${niche.priceRange}) for the niche "${niche.name}" using the PERC formula.

Target Audience: ${targetAudience}
Problem: ${niche.problemStatement}
Desired Transformation: ${transformation}

The course structure must have 6 pillars, each with:
1. Clear Focus - specific objective of the pillar
2. Quick Win Action - immediate action with visible result
3. Why It Works - science and psychology behind it
4. Step-by-Step Plan - detailed implementation plan
5. Plug-and-Play Resources - templates and tools
6. Real-Life Example - practical application example

For each pillar, apply the PERC formula:
- P (Plan): Simple and clear path
- E (Eliminate): Remove obstacles
- R (Replace): Smarter systems
- C (Create): Build new elements

Generate complete content for all 6 pillars.`;

    return await this.generateCourseContent(prompt, language);
  }

  async generateHighTicketCourse(businessGoals, targetAvatar, coreProblems, language = 'ro') {
    const prompt = language === 'ro'
      ? `Creează un curs high-ticket premium ($3,000-$9,000) bazat pe modelul GrowthWorks.

Obiectivele business: ${businessGoals}
Avatar țintă: ${targetAvatar}
Probleme principale: ${coreProblems}

Structura cursului trebuie să includă 9 module:
1. Campaign Goals - Stabilirea obiectivelor clare
2. Target Avatars - Definirea profilurilor țintă
3. Ideal Client Profile - Profilul clientului perfect
4. Currency Calculator - Calcularea valorii oferite
5. Core Problems - Identificarea problemelor principale
6. Million Dollar Message - Mesajul de impact
7. Offer Architecture - Structura ofertei
8. Sales Psychology - Psihologia vânzărilor
9. Implementation Roadmap - Planul de implementare

Pentru fiecare modul, include:
- Obiectivele de învățare
- Conținutul detaliat
- Exerciții practice
- Template-uri și worksheets
- Studii de caz
- Resurse suplimentare

Generează conținutul complet pentru toate cele 9 module.`
      : `Create a premium high-ticket course ($3,000-$9,000) based on the GrowthWorks model.

Business Goals: ${businessGoals}
Target Avatar: ${targetAvatar}
Core Problems: ${coreProblems}

The course structure must include 9 modules:
1. Campaign Goals - Setting clear objectives
2. Target Avatars - Defining target profiles
3. Ideal Client Profile - Perfect client profile
4. Currency Calculator - Calculating value offered
5. Core Problems - Identifying main problems
6. Million Dollar Message - Impact message
7. Offer Architecture - Offer structure
8. Sales Psychology - Sales psychology
9. Implementation Roadmap - Implementation plan

For each module, include:
- Learning objectives
- Detailed content
- Practical exercises
- Templates and worksheets
- Case studies
- Additional resources

Generate complete content for all 9 modules.`;

    return await this.generateCourseContent(prompt, language);
  }

  async generateEbook(topic, targetAudience, chapters, language = 'ro') {
    const prompt = language === 'ro'
      ? `Creează un eBook complet despre "${topic}" pentru audiența: ${targetAudience}.

Structura eBook-ului:
${chapters.map((chapter, index) => `Capitolul ${index + 1}: ${chapter}`).join('\n')}

Pentru fiecare capitol, include:
- Introducere captivantă
- Conținut detaliat și practic
- Exemple concrete
- Exerciții sau întrebări de reflecție
- Concluzii și puncte cheie

Stilul de scriere trebuie să fie:
- Accesibil și ușor de înțeles
- Practic și orientat spre acțiune
- Captivant și motivant
- Profesional dar prietenos

Generează conținutul complet pentru toate capitolele.`
      : `Create a complete eBook about "${topic}" for the audience: ${targetAudience}.

eBook structure:
${chapters.map((chapter, index) => `Chapter ${index + 1}: ${chapter}`).join('\n')}

For each chapter, include:
- Engaging introduction
- Detailed and practical content
- Concrete examples
- Exercises or reflection questions
- Conclusions and key points

Writing style should be:
- Accessible and easy to understand
- Practical and action-oriented
- Engaging and motivating
- Professional but friendly

Generate complete content for all chapters.`;

    return await this.generateCourseContent(prompt, language);
  }

  async generateLeadMagnet(topic, targetAudience, format, language = 'ro') {
    const prompt = language === 'ro'
      ? `Creează un lead magnet în format "${format}" despre "${topic}" pentru audiența: ${targetAudience}.

Lead magnetul trebuie să:
- Rezolve o problemă specifică și imediată
- Ofere valoare instantanee
- Fie ușor de consumat (5-15 minute)
- Demonstreze expertiza
- Încurajeze audiența să vrea mai mult

Include:
- Titlu captivant
- Introducere care identifică problema
- Soluția pas cu pas
- Template-uri sau checklist-uri
- Call-to-action pentru următorul pas

Generează conținutul complet pentru lead magnet.`
      : `Create a lead magnet in "${format}" format about "${topic}" for the audience: ${targetAudience}.

The lead magnet must:
- Solve a specific and immediate problem
- Offer instant value
- Be easy to consume (5-15 minutes)
- Demonstrate expertise
- Encourage the audience to want more

Include:
- Captivating title
- Introduction that identifies the problem
- Step-by-step solution
- Templates or checklists
- Call-to-action for the next step

Generate complete content for the lead magnet.`;

    return await this.generateCourseContent(prompt, language);
  }

  async generateVideoScript(content, pillarTitle, language = 'ro') {
    const prompt = language === 'ro'
      ? `Creează un script pentru video bazat pe conținutul pilonului "${pillarTitle}".

Conținutul pilonului:
${content}

Scriptul trebuie să includă:
- Hook captivant (primele 15 secunde)
- Introducere clară a problemei
- Prezentarea soluției pas cu pas
- Exemple concrete și demonstrații
- Call-to-action puternic
- Indicații pentru prezentator (când să facă pauze, să sublinieze, etc.)

Durata estimată: 10-15 minute
Ton: Profesional dar accesibil, energic și motivant

Generează scriptul complet cu toate indicațiile pentru prezentator.`
      : `Create a video script based on the pillar content "${pillarTitle}".

Pillar content:
${content}

The script must include:
- Captivating hook (first 15 seconds)
- Clear introduction of the problem
- Step-by-step solution presentation
- Concrete examples and demonstrations
- Strong call-to-action
- Presenter instructions (when to pause, emphasize, etc.)

Estimated duration: 10-15 minutes
Tone: Professional but accessible, energetic and motivating

Generate the complete script with all presenter instructions.`;

    return await this.generateCourseContent(prompt, language);
  }

  async generateSlideContent(content, pillarTitle, language = 'ro') {
    const prompt = language === 'ro'
      ? `Creează conținutul pentru slide-uri bazat pe pilonul "${pillarTitle}".

Conținutul pilonului:
${content}

Creează 8-12 slide-uri cu:
- Slide de titlu
- Slide cu problema identificată
- Slide-uri cu soluția pas cu pas
- Slide-uri cu exemple
- Slide cu resurse
- Slide de încheiere cu call-to-action

Pentru fiecare slide, specifică:
- Titlul slide-ului
- Punctele cheie (maximum 5 per slide)
- Sugestii pentru imagini sau grafice
- Note pentru prezentator

Generează conținutul complet pentru toate slide-urile.`
      : `Create slide content based on the pillar "${pillarTitle}".

Pillar content:
${content}

Create 8-12 slides with:
- Title slide
- Problem identification slide
- Step-by-step solution slides
- Example slides
- Resources slide
- Closing slide with call-to-action

For each slide, specify:
- Slide title
- Key points (maximum 5 per slide)
- Suggestions for images or graphics
- Presenter notes

Generate complete content for all slides.`;

    return await this.generateCourseContent(prompt, language);
  }

  async generateChecklist(content, pillarTitle, language = 'ro') {
    const prompt = language === 'ro'
      ? `Creează un checklist de implementare pentru pilonul "${pillarTitle}".

Conținutul pilonului:
${content}

Checklistul trebuie să includă:
- Pași de pregătire
- Pași de implementare (în ordine cronologică)
- Verificări de calitate
- Resurse necesare
- Indicatori de succes
- Troubleshooting pentru probleme comune

Format: Listă cu checkbox-uri, fiecare pas clar și acționabil.

Generează checklistul complet pentru implementare.`
      : `Create an implementation checklist for the pillar "${pillarTitle}".

Pillar content:
${content}

The checklist must include:
- Preparation steps
- Implementation steps (in chronological order)
- Quality checks
- Required resources
- Success indicators
- Troubleshooting for common problems

Format: Checkbox list, each step clear and actionable.

Generate the complete implementation checklist.`;

    return await this.generateCourseContent(prompt, language);
  }
}

export const openaiService = new OpenAIService();

