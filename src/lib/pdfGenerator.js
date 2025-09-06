// Biblioteca pentru generarea de PDF-uri din conținutul cursurilor
import jsPDF from 'jspdf';

export class PDFGenerator {
  constructor() {
    this.doc = null;
    this.currentY = 20;
    this.pageHeight = 280;
    this.margin = 20;
    this.lineHeight = 7;
  }

  createNewDocument() {
    this.doc = new jsPDF();
    this.currentY = 20;
    return this.doc;
  }

  addPage() {
    this.doc.addPage();
    this.currentY = 20;
  }

  checkPageBreak(height = 10) {
    if (this.currentY + height > this.pageHeight) {
      this.addPage();
    }
  }

  addTitle(text, fontSize = 20) {
    this.checkPageBreak(15);
    this.doc.setFontSize(fontSize);
    this.doc.setFont(undefined, 'bold');
    this.doc.text(text, this.margin, this.currentY);
    this.currentY += fontSize * 0.8;
  }

  addSubtitle(text, fontSize = 16) {
    this.checkPageBreak(12);
    this.doc.setFontSize(fontSize);
    this.doc.setFont(undefined, 'bold');
    this.doc.text(text, this.margin, this.currentY);
    this.currentY += fontSize * 0.8;
  }

  addText(text, fontSize = 12) {
    this.doc.setFontSize(fontSize);
    this.doc.setFont(undefined, 'normal');
    
    const pageWidth = 210 - (this.margin * 2);
    const lines = this.doc.splitTextToSize(text, pageWidth);
    
    for (let line of lines) {
      this.checkPageBreak(this.lineHeight);
      this.doc.text(line, this.margin, this.currentY);
      this.currentY += this.lineHeight;
    }
  }

  addBulletPoint(text, fontSize = 12) {
    this.doc.setFontSize(fontSize);
    this.doc.setFont(undefined, 'normal');
    
    const pageWidth = 210 - (this.margin * 2) - 10;
    const lines = this.doc.splitTextToSize(text, pageWidth);
    
    this.checkPageBreak(this.lineHeight);
    this.doc.text('•', this.margin, this.currentY);
    this.doc.text(lines[0], this.margin + 10, this.currentY);
    this.currentY += this.lineHeight;
    
    for (let i = 1; i < lines.length; i++) {
      this.checkPageBreak(this.lineHeight);
      this.doc.text(lines[i], this.margin + 10, this.currentY);
      this.currentY += this.lineHeight;
    }
  }

  addSpacer(height = 10) {
    this.currentY += height;
  }

  addHeader(courseTitle, pillarTitle = '') {
    this.doc.setFontSize(10);
    this.doc.setFont(undefined, 'normal');
    this.doc.text(courseTitle, this.margin, 10);
    
    if (pillarTitle) {
      this.doc.text(pillarTitle, 210 - this.margin - this.doc.getTextWidth(pillarTitle), 10);
    }
    
    this.doc.line(this.margin, 15, 210 - this.margin, 15);
  }

  addFooter(pageNumber) {
    this.doc.setFontSize(10);
    this.doc.setFont(undefined, 'normal');
    const pageText = `Pagina ${pageNumber}`;
    const textWidth = this.doc.getTextWidth(pageText);
    this.doc.text(pageText, (210 - textWidth) / 2, 290);
  }

  generateLowTicketCoursePDF(courseData) {
    this.createNewDocument();
    
    // Pagina de titlu
    this.addTitle(courseData.title, 24);
    this.addSpacer(10);
    this.addSubtitle(`Pentru: ${courseData.targetAudience}`, 14);
    this.addSpacer(20);
    
    this.addText(`Problema rezolvată: ${courseData.problemStatement}`);
    this.addSpacer(10);
    this.addText(`Transformarea dorită: ${courseData.desiredOutcome}`);
    this.addSpacer(20);
    
    // Cuprins
    this.addSubtitle('Cuprins');
    courseData.pillars.forEach((pillar, index) => {
      this.addText(`Pilonul ${index + 1}: ${pillar.title}`);
    });
    
    this.addPage();
    
    // Conținutul pilonilor
    courseData.pillars.forEach((pillar, index) => {
      this.addHeader(courseData.title, `Pilonul ${index + 1}`);
      this.addTitle(`Pilonul ${index + 1}: ${pillar.title}`);
      this.addSpacer(10);
      
      // Focus Clar
      this.addSubtitle('🎯 Focus Clar');
      this.addText(pillar.clearFocus);
      this.addSpacer(10);
      
      // Quick Win Action
      this.addSubtitle('⚡ Quick Win Action');
      this.addText(pillar.quickWinAction);
      this.addSpacer(10);
      
      // Why It Works
      this.addSubtitle('🧠 Why It Works');
      this.addText(pillar.whyItWorks);
      this.addSpacer(10);
      
      // Step-by-Step Plan
      this.addSubtitle('📋 Step-by-Step Plan');
      if (pillar.stepByStepPlan && Array.isArray(pillar.stepByStepPlan)) {
        pillar.stepByStepPlan.forEach(step => {
          this.addBulletPoint(step);
        });
      } else {
        this.addText(pillar.stepByStepPlan);
      }
      this.addSpacer(10);
      
      // Plug-and-Play Resources
      this.addSubtitle('🛠️ Plug-and-Play Resources');
      if (pillar.resources && Array.isArray(pillar.resources)) {
        pillar.resources.forEach(resource => {
          this.addBulletPoint(resource);
        });
      } else {
        this.addText(pillar.resources);
      }
      this.addSpacer(10);
      
      // Real-Life Example
      this.addSubtitle('💡 Real-Life Example');
      this.addText(pillar.realLifeExample);
      
      if (index < courseData.pillars.length - 1) {
        this.addPage();
      }
    });
    
    // Adaugă numerele paginilor
    const totalPages = this.doc.internal.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      this.doc.setPage(i);
      this.addFooter(i);
    }
    
    return this.doc;
  }

  generateHighTicketCoursePDF(courseData) {
    this.createNewDocument();
    
    // Pagina de titlu
    this.addTitle(courseData.title, 24);
    this.addSpacer(10);
    this.addSubtitle(`Program Premium - ${courseData.priceRange}`, 14);
    this.addSpacer(20);
    
    this.addText(`Obiective business: ${courseData.businessGoals}`);
    this.addSpacer(10);
    this.addText(`Avatar țintă: ${courseData.targetAvatar}`);
    this.addSpacer(10);
    this.addText(`Probleme principale: ${courseData.coreProblems}`);
    this.addSpacer(20);
    
    // Cuprins
    this.addSubtitle('Cuprins');
    courseData.modules.forEach((module, index) => {
      this.addText(`Modulul ${index + 1}: ${module.title}`);
    });
    
    this.addPage();
    
    // Conținutul modulelor
    courseData.modules.forEach((module, index) => {
      this.addHeader(courseData.title, `Modulul ${index + 1}`);
      this.addTitle(`Modulul ${index + 1}: ${module.title}`);
      this.addSpacer(10);
      
      // Obiective de învățare
      this.addSubtitle('🎯 Obiective de Învățare');
      if (module.learningObjectives && Array.isArray(module.learningObjectives)) {
        module.learningObjectives.forEach(objective => {
          this.addBulletPoint(objective);
        });
      }
      this.addSpacer(10);
      
      // Conținut detaliat
      this.addSubtitle('📚 Conținut Detaliat');
      this.addText(module.detailedContent);
      this.addSpacer(10);
      
      // Exerciții practice
      if (module.practicalExercises) {
        this.addSubtitle('💪 Exerciții Practice');
        this.addText(module.practicalExercises);
        this.addSpacer(10);
      }
      
      // Template-uri și worksheets
      if (module.templates) {
        this.addSubtitle('📋 Template-uri și Worksheets');
        this.addText(module.templates);
        this.addSpacer(10);
      }
      
      // Studii de caz
      if (module.caseStudies) {
        this.addSubtitle('📊 Studii de Caz');
        this.addText(module.caseStudies);
        this.addSpacer(10);
      }
      
      // Resurse suplimentare
      if (module.additionalResources) {
        this.addSubtitle('🔗 Resurse Suplimentare');
        this.addText(module.additionalResources);
      }
      
      if (index < courseData.modules.length - 1) {
        this.addPage();
      }
    });
    
    // Adaugă numerele paginilor
    const totalPages = this.doc.internal.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      this.doc.setPage(i);
      this.addFooter(i);
    }
    
    return this.doc;
  }

  generateEbookPDF(ebookData) {
    this.createNewDocument();
    
    // Pagina de titlu
    this.addTitle(ebookData.title, 24);
    this.addSpacer(10);
    this.addSubtitle(`Pentru: ${ebookData.targetAudience}`, 14);
    this.addSpacer(20);
    
    if (ebookData.description) {
      this.addText(ebookData.description);
      this.addSpacer(20);
    }
    
    // Cuprins
    this.addSubtitle('Cuprins');
    ebookData.chapters.forEach((chapter, index) => {
      this.addText(`Capitolul ${index + 1}: ${chapter.title}`);
    });
    
    this.addPage();
    
    // Conținutul capitolelor
    ebookData.chapters.forEach((chapter, index) => {
      this.addHeader(ebookData.title, `Capitolul ${index + 1}`);
      this.addTitle(`Capitolul ${index + 1}: ${chapter.title}`);
      this.addSpacer(10);
      
      // Introducere
      if (chapter.introduction) {
        this.addText(chapter.introduction);
        this.addSpacer(10);
      }
      
      // Conținut principal
      this.addText(chapter.content);
      this.addSpacer(10);
      
      // Exemple
      if (chapter.examples) {
        this.addSubtitle('💡 Exemple');
        this.addText(chapter.examples);
        this.addSpacer(10);
      }
      
      // Exerciții
      if (chapter.exercises) {
        this.addSubtitle('📝 Exerciții');
        this.addText(chapter.exercises);
        this.addSpacer(10);
      }
      
      // Concluzii
      if (chapter.conclusions) {
        this.addSubtitle('🎯 Concluzii');
        this.addText(chapter.conclusions);
      }
      
      if (index < ebookData.chapters.length - 1) {
        this.addPage();
      }
    });
    
    // Adaugă numerele paginilor
    const totalPages = this.doc.internal.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      this.doc.setPage(i);
      this.addFooter(i);
    }
    
    return this.doc;
  }

  downloadPDF(filename) {
    if (this.doc) {
      this.doc.save(filename);
    }
  }
}

export const pdfGenerator = new PDFGenerator();

