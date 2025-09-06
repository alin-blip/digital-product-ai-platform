import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { 
  Zap, 
  TrendingUp, 
  FileText, 
  Gift,
  ArrowRight,
  Loader2,
  CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useCourseContext } from '../context/CourseContext';
import { validatedNiches, getCategories, getNichesByCategory } from '../data/niches';
import { openaiService } from '../lib/openai';

const CourseGenerator = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { language, addCourse, setGenerating, isGenerating } = useCourseContext();
  
  const [step, setStep] = useState(1);
  const [courseType, setCourseType] = useState(searchParams.get('type') || '');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedNiche, setSelectedNiche] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    targetAudience: '',
    transformation: '',
    businessGoals: '',
    coreProblems: '',
    chapters: []
  });

  const translations = {
    ro: {
      title: 'Generează Curs Nou',
      subtitle: 'Creează cursuri digitale cu puterea AI în câteva minute',
      selectType: 'Selectează Tipul de Curs',
      lowTicket: 'Low-Ticket Course',
      lowTicketDesc: 'Cursuri de $17-$67 cu formula PERC și 6 piloni',
      highTicket: 'High-Ticket Course',
      highTicketDesc: 'Programe premium de $3,000-$9,000',
      ebook: 'eBook Digital',
      ebookDesc: 'Publicații digitale profesionale',
      leadMagnet: 'Lead Magnet',
      leadMagnetDesc: 'Conținut gratuit pentru generarea de leads',
      selectNiche: 'Selectează Nișa',
      category: 'Categorie',
      niche: 'Nișă',
      courseDetails: 'Detalii Curs',
      courseTitle: 'Titlul Cursului',
      targetAudience: 'Audiența Țintă',
      transformation: 'Transformarea Dorită',
      businessGoals: 'Obiective Business',
      coreProblems: 'Probleme Principale',
      chapters: 'Capitole',
      addChapter: 'Adaugă Capitol',
      generate: 'Generează Curs',
      generating: 'Se generează cursul...',
      next: 'Următorul',
      back: 'Înapoi',
      step: 'Pasul'
    },
    en: {
      title: 'Generate New Course',
      subtitle: 'Create digital courses with AI power in minutes',
      selectType: 'Select Course Type',
      lowTicket: 'Low-Ticket Course',
      lowTicketDesc: '$17-$67 courses with PERC formula and 6 pillars',
      highTicket: 'High-Ticket Course',
      highTicketDesc: '$3,000-$9,000 premium programs',
      ebook: 'Digital eBook',
      ebookDesc: 'Professional digital publications',
      leadMagnet: 'Lead Magnet',
      leadMagnetDesc: 'Free content for lead generation',
      selectNiche: 'Select Niche',
      category: 'Category',
      niche: 'Niche',
      courseDetails: 'Course Details',
      courseTitle: 'Course Title',
      targetAudience: 'Target Audience',
      transformation: 'Desired Transformation',
      businessGoals: 'Business Goals',
      coreProblems: 'Core Problems',
      chapters: 'Chapters',
      addChapter: 'Add Chapter',
      generate: 'Generate Course',
      generating: 'Generating course...',
      next: 'Next',
      back: 'Back',
      step: 'Step'
    }
  };

  const t = translations[language];

  const courseTypes = [
    {
      id: 'low-ticket',
      title: t.lowTicket,
      description: t.lowTicketDesc,
      icon: Zap,
      color: 'border-green-200 hover:border-green-300',
      iconColor: 'text-green-600'
    },
    {
      id: 'high-ticket',
      title: t.highTicket,
      description: t.highTicketDesc,
      icon: TrendingUp,
      color: 'border-blue-200 hover:border-blue-300',
      iconColor: 'text-blue-600'
    },
    {
      id: 'ebook',
      title: t.ebook,
      description: t.ebookDesc,
      icon: FileText,
      color: 'border-purple-200 hover:border-purple-300',
      iconColor: 'text-purple-600'
    },
    {
      id: 'lead-magnet',
      title: t.leadMagnet,
      description: t.leadMagnetDesc,
      icon: Gift,
      color: 'border-orange-200 hover:border-orange-300',
      iconColor: 'text-orange-600'
    }
  ];

  const categories = getCategories();

  const handleTypeSelect = (type) => {
    setCourseType(type);
    if (type === 'low-ticket') {
      setStep(2);
    } else {
      setStep(3);
    }
  };

  const handleNicheSelect = (niche) => {
    setSelectedNiche(niche);
    setFormData(prev => ({
      ...prev,
      title: niche.name,
      targetAudience: niche.targetAudience,
      transformation: niche.desiredOutcome
    }));
    setStep(3);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addChapter = () => {
    setFormData(prev => ({
      ...prev,
      chapters: [...prev.chapters, '']
    }));
  };

  const updateChapter = (index, value) => {
    setFormData(prev => ({
      ...prev,
      chapters: prev.chapters.map((chapter, i) => i === index ? value : chapter)
    }));
  };

  const removeChapter = (index) => {
    setFormData(prev => ({
      ...prev,
      chapters: prev.chapters.filter((_, i) => i !== index)
    }));
  };

  const generateCourse = async () => {
    try {
      setGenerating(true);
      
      let generatedContent;
      
      if (courseType === 'low-ticket') {
        generatedContent = await openaiService.generateLowTicketCourse(
          selectedNiche,
          formData.targetAudience,
          formData.transformation,
          language
        );
      } else if (courseType === 'high-ticket') {
        generatedContent = await openaiService.generateHighTicketCourse(
          formData.businessGoals,
          formData.targetAudience,
          formData.coreProblems,
          language
        );
      } else if (courseType === 'ebook') {
        generatedContent = await openaiService.generateEbook(
          formData.title,
          formData.targetAudience,
          formData.chapters,
          language
        );
      } else if (courseType === 'lead-magnet') {
        generatedContent = await openaiService.generateLeadMagnet(
          formData.title,
          formData.targetAudience,
          'PDF Guide',
          language
        );
      }

      const newCourse = {
        type: courseType,
        title: formData.title,
        targetAudience: formData.targetAudience,
        transformation: formData.transformation,
        businessGoals: formData.businessGoals,
        coreProblems: formData.coreProblems,
        chapters: formData.chapters,
        niche: selectedNiche,
        content: generatedContent.choices[0].message.content,
        language: language,
        status: 'generated'
      };

      const savedCourse = addCourse(newCourse);
      navigate(`/course/${savedCourse.id}`);
      
    } catch (error) {
      console.error('Error generating course:', error);
      alert('Eroare la generarea cursului. Vă rugăm să încercați din nou.');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{t.title}</h1>
        <p className="text-lg text-gray-600">{t.subtitle}</p>
      </div>

      {/* Progress Indicator */}
      <div className="flex items-center justify-center space-x-4">
        {[1, 2, 3].map((stepNumber) => (
          <div key={stepNumber} className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              step >= stepNumber 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-600'
            }`}>
              {step > stepNumber ? <CheckCircle className="h-4 w-4" /> : stepNumber}
            </div>
            {stepNumber < 3 && (
              <div className={`w-16 h-1 mx-2 ${
                step > stepNumber ? 'bg-blue-600' : 'bg-gray-200'
              }`} />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Select Course Type */}
      {step === 1 && (
        <Card>
          <CardHeader>
            <CardTitle>{t.step} 1: {t.selectType}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {courseTypes.map((type) => (
                <div
                  key={type.id}
                  onClick={() => handleTypeSelect(type.id)}
                  className={`p-6 border-2 rounded-lg cursor-pointer transition-all ${type.color} ${
                    courseType === type.id ? 'ring-2 ring-blue-500' : ''
                  }`}
                >
                  <div className="flex items-center space-x-3 mb-3">
                    <type.icon className={`h-6 w-6 ${type.iconColor}`} />
                    <h3 className="text-lg font-semibold">{type.title}</h3>
                  </div>
                  <p className="text-gray-600">{type.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Select Niche (only for low-ticket) */}
      {step === 2 && courseType === 'low-ticket' && (
        <Card>
          <CardHeader>
            <CardTitle>{t.step} 2: {t.selectNiche}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="category">{t.category}</Label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Selectează categoria" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {selectedCategory && (
              <div className="space-y-3">
                <Label>{t.niche}</Label>
                <div className="grid grid-cols-1 gap-3 max-h-96 overflow-y-auto">
                  {getNichesByCategory(selectedCategory).map((niche) => (
                    <div
                      key={niche.id}
                      onClick={() => handleNicheSelect(niche)}
                      className="p-4 border border-gray-200 rounded-lg cursor-pointer hover:border-gray-300 hover:shadow-sm transition-all"
                    >
                      <h4 className="font-medium text-gray-900 mb-1">{niche.name}</h4>
                      <p className="text-sm text-gray-600 mb-2">{niche.targetAudience}</p>
                      <p className="text-xs text-gray-500">{niche.priceRange}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setStep(1)}>
                {t.back}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Course Details */}
      {step === 3 && (
        <Card>
          <CardHeader>
            <CardTitle>{t.step} 3: {t.courseDetails}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="title">{t.courseTitle}</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                placeholder="Introdu titlul cursului"
              />
            </div>

            <div>
              <Label htmlFor="audience">{t.targetAudience}</Label>
              <Textarea
                id="audience"
                value={formData.targetAudience}
                onChange={(e) => handleInputChange('targetAudience', e.target.value)}
                placeholder="Descrie audiența țintă"
                rows={3}
              />
            </div>

            {courseType !== 'lead-magnet' && (
              <div>
                <Label htmlFor="transformation">{t.transformation}</Label>
                <Textarea
                  id="transformation"
                  value={formData.transformation}
                  onChange={(e) => handleInputChange('transformation', e.target.value)}
                  placeholder="Descrie transformarea dorită"
                  rows={3}
                />
              </div>
            )}

            {courseType === 'high-ticket' && (
              <>
                <div>
                  <Label htmlFor="businessGoals">{t.businessGoals}</Label>
                  <Textarea
                    id="businessGoals"
                    value={formData.businessGoals}
                    onChange={(e) => handleInputChange('businessGoals', e.target.value)}
                    placeholder="Descrie obiectivele de business"
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="coreProblems">{t.coreProblems}</Label>
                  <Textarea
                    id="coreProblems"
                    value={formData.coreProblems}
                    onChange={(e) => handleInputChange('coreProblems', e.target.value)}
                    placeholder="Descrie problemele principale"
                    rows={3}
                  />
                </div>
              </>
            )}

            {courseType === 'ebook' && (
              <div>
                <Label>{t.chapters}</Label>
                <div className="space-y-2">
                  {formData.chapters.map((chapter, index) => (
                    <div key={index} className="flex space-x-2">
                      <Input
                        value={chapter}
                        onChange={(e) => updateChapter(index, e.target.value)}
                        placeholder={`Capitol ${index + 1}`}
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => removeChapter(index)}
                      >
                        Șterge
                      </Button>
                    </div>
                  ))}
                  <Button variant="outline" onClick={addChapter}>
                    {t.addChapter}
                  </Button>
                </div>
              </div>
            )}

            <div className="flex justify-between pt-4">
              <Button 
                variant="outline" 
                onClick={() => setStep(courseType === 'low-ticket' ? 2 : 1)}
              >
                {t.back}
              </Button>
              
              <Button 
                onClick={generateCourse}
                disabled={isGenerating || !formData.title || !formData.targetAudience}
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    {t.generating}
                  </>
                ) : (
                  <>
                    {t.generate}
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default CourseGenerator;

