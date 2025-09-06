import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft,
  Download,
  FileText,
  Video,
  Presentation,
  CheckSquare,
  Save,
  Eye,
  Edit3,
  Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useCourseContext } from '../context/CourseContext';
import { openaiService } from '../lib/openai';
import { pdfGenerator } from '../lib/pdfGenerator';

const CourseEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getCourseById, updateCourse, language } = useCourseContext();
  
  const [course, setCourse] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState('');
  const [isGeneratingAssets, setIsGeneratingAssets] = useState(false);
  const [generatedAssets, setGeneratedAssets] = useState({
    videoScripts: {},
    slides: {},
    checklists: {}
  });

  const translations = {
    ro: {
      backToCourses: 'Înapoi la Cursuri',
      courseOverview: 'Prezentare Generală',
      content: 'Conținut',
      assets: 'Assets',
      settings: 'Setări',
      edit: 'Editează',
      save: 'Salvează',
      cancel: 'Anulează',
      downloadPDF: 'Descarcă PDF',
      generateAssets: 'Generează Assets',
      videoScript: 'Script Video',
      slides: 'Slide-uri',
      checklist: 'Checklist',
      generating: 'Se generează...',
      courseTitle: 'Titlul Cursului',
      targetAudience: 'Audiența Țintă',
      transformation: 'Transformarea Dorită',
      courseNotFound: 'Cursul nu a fost găsit',
      contentSaved: 'Conținutul a fost salvat',
      assetsGenerated: 'Assets-urile au fost generate cu succes'
    },
    en: {
      backToCourses: 'Back to Courses',
      courseOverview: 'Course Overview',
      content: 'Content',
      assets: 'Assets',
      settings: 'Settings',
      edit: 'Edit',
      save: 'Save',
      cancel: 'Cancel',
      downloadPDF: 'Download PDF',
      generateAssets: 'Generate Assets',
      videoScript: 'Video Script',
      slides: 'Slides',
      checklist: 'Checklist',
      generating: 'Generating...',
      courseTitle: 'Course Title',
      targetAudience: 'Target Audience',
      transformation: 'Desired Transformation',
      courseNotFound: 'Course not found',
      contentSaved: 'Content saved',
      assetsGenerated: 'Assets generated successfully'
    }
  };

  const t = translations[language];

  useEffect(() => {
    const foundCourse = getCourseById(id);
    if (foundCourse) {
      setCourse(foundCourse);
      setEditedContent(foundCourse.content || '');
    }
  }, [id, getCourseById]);

  const handleSave = () => {
    if (course) {
      updateCourse(course.id, { content: editedContent });
      setCourse(prev => ({ ...prev, content: editedContent }));
      setIsEditing(false);
      // Show success message
      alert(t.contentSaved);
    }
  };

  const handleCancel = () => {
    setEditedContent(course.content || '');
    setIsEditing(false);
  };

  const downloadPDF = () => {
    if (!course) return;

    try {
      let pdf;
      
      if (course.type === 'low-ticket') {
        // Parse content to extract pillars
        const pillars = parseLowTicketContent(course.content);
        const courseData = {
          title: course.title,
          targetAudience: course.targetAudience,
          problemStatement: course.niche?.problemStatement || '',
          desiredOutcome: course.transformation,
          pillars: pillars
        };
        pdf = pdfGenerator.generateLowTicketCoursePDF(courseData);
      } else if (course.type === 'high-ticket') {
        // Parse content to extract modules
        const modules = parseHighTicketContent(course.content);
        const courseData = {
          title: course.title,
          priceRange: '$3,000-$9,000',
          businessGoals: course.businessGoals,
          targetAvatar: course.targetAudience,
          coreProblems: course.coreProblems,
          modules: modules
        };
        pdf = pdfGenerator.generateHighTicketCoursePDF(courseData);
      } else if (course.type === 'ebook') {
        // Parse content to extract chapters
        const chapters = parseEbookContent(course.content);
        const ebookData = {
          title: course.title,
          targetAudience: course.targetAudience,
          chapters: chapters
        };
        pdf = pdfGenerator.generateEbookPDF(ebookData);
      }

      if (pdf) {
        pdf.save(`${course.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.pdf`);
      }
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Eroare la generarea PDF-ului');
    }
  };

  const generateAssets = async () => {
    if (!course) return;

    setIsGeneratingAssets(true);
    try {
      const assets = { videoScripts: {}, slides: {}, checklists: {} };

      if (course.type === 'low-ticket') {
        const pillars = parseLowTicketContent(course.content);
        
        for (let i = 0; i < pillars.length; i++) {
          const pillar = pillars[i];
          
          // Generate video script
          const videoScript = await openaiService.generateVideoScript(
            pillar.content,
            pillar.title,
            language
          );
          assets.videoScripts[`pillar_${i + 1}`] = videoScript.choices[0].message.content;

          // Generate slides
          const slides = await openaiService.generateSlideContent(
            pillar.content,
            pillar.title,
            language
          );
          assets.slides[`pillar_${i + 1}`] = slides.choices[0].message.content;

          // Generate checklist
          const checklist = await openaiService.generateChecklist(
            pillar.content,
            pillar.title,
            language
          );
          assets.checklists[`pillar_${i + 1}`] = checklist.choices[0].message.content;
        }
      }

      setGeneratedAssets(assets);
      updateCourse(course.id, { assets: assets });
      alert(t.assetsGenerated);
      
    } catch (error) {
      console.error('Error generating assets:', error);
      alert('Eroare la generarea assets-urilor');
    } finally {
      setIsGeneratingAssets(false);
    }
  };

  // Helper functions to parse content
  const parseLowTicketContent = (content) => {
    // Simple parsing - in a real app, this would be more sophisticated
    const sections = content.split(/Pilonul \d+:/);
    return sections.slice(1).map((section, index) => ({
      title: `Pilonul ${index + 1}`,
      content: section.trim(),
      clearFocus: extractSection(section, 'Focus Clar'),
      quickWinAction: extractSection(section, 'Quick Win Action'),
      whyItWorks: extractSection(section, 'Why It Works'),
      stepByStepPlan: extractSection(section, 'Step-by-Step Plan'),
      resources: extractSection(section, 'Plug-and-Play Resources'),
      realLifeExample: extractSection(section, 'Real-Life Example')
    }));
  };

  const parseHighTicketContent = (content) => {
    const sections = content.split(/Modulul \d+:/);
    return sections.slice(1).map((section, index) => ({
      title: `Modulul ${index + 1}`,
      detailedContent: section.trim(),
      learningObjectives: [],
      practicalExercises: '',
      templates: '',
      caseStudies: '',
      additionalResources: ''
    }));
  };

  const parseEbookContent = (content) => {
    const sections = content.split(/Capitolul \d+:/);
    return sections.slice(1).map((section, index) => ({
      title: `Capitolul ${index + 1}`,
      content: section.trim(),
      introduction: '',
      examples: '',
      exercises: '',
      conclusions: ''
    }));
  };

  const extractSection = (content, sectionName) => {
    const regex = new RegExp(`${sectionName}[:\\s]*([\\s\\S]*?)(?=\\n\\n|$)`, 'i');
    const match = content.match(regex);
    return match ? match[1].trim() : '';
  };

  if (!course) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">{t.courseNotFound}</h2>
          <Button onClick={() => navigate('/my-courses')}>
            {t.backToCourses}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" onClick={() => navigate('/my-courses')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            {t.backToCourses}
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{course.title}</h1>
            <p className="text-gray-600">{course.type}</p>
          </div>
        </div>
        
        <div className="flex space-x-2">
          <Button variant="outline" onClick={downloadPDF}>
            <Download className="h-4 w-4 mr-2" />
            {t.downloadPDF}
          </Button>
          
          <Button 
            onClick={generateAssets}
            disabled={isGeneratingAssets}
          >
            {isGeneratingAssets ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                {t.generating}
              </>
            ) : (
              <>
                <FileText className="h-4 w-4 mr-2" />
                {t.generateAssets}
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">{t.courseOverview}</TabsTrigger>
          <TabsTrigger value="content">{t.content}</TabsTrigger>
          <TabsTrigger value="assets">{t.assets}</TabsTrigger>
          <TabsTrigger value="settings">{t.settings}</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Detalii Curs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700">{t.courseTitle}</Label>
                  <p className="mt-1 text-gray-900">{course.title}</p>
                </div>
                
                <div>
                  <Label className="text-sm font-medium text-gray-700">{t.targetAudience}</Label>
                  <p className="mt-1 text-gray-900">{course.targetAudience}</p>
                </div>
                
                {course.transformation && (
                  <div>
                    <Label className="text-sm font-medium text-gray-700">{t.transformation}</Label>
                    <p className="mt-1 text-gray-900">{course.transformation}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Statistici</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    {course.content ? Math.ceil(course.content.length / 1000) : 0}k
                  </div>
                  <p className="text-sm text-gray-600">Caractere conținut</p>
                </div>
                
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {Object.keys(generatedAssets.videoScripts).length}
                  </div>
                  <p className="text-sm text-gray-600">Assets generate</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Content Tab */}
        <TabsContent value="content">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{t.content}</CardTitle>
                <div className="flex space-x-2">
                  {isEditing ? (
                    <>
                      <Button variant="outline" onClick={handleCancel}>
                        {t.cancel}
                      </Button>
                      <Button onClick={handleSave}>
                        <Save className="h-4 w-4 mr-2" />
                        {t.save}
                      </Button>
                    </>
                  ) : (
                    <Button onClick={() => setIsEditing(true)}>
                      <Edit3 className="h-4 w-4 mr-2" />
                      {t.edit}
                    </Button>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {isEditing ? (
                <Textarea
                  value={editedContent}
                  onChange={(e) => setEditedContent(e.target.value)}
                  rows={20}
                  className="font-mono text-sm"
                />
              ) : (
                <div className="prose max-w-none">
                  <pre className="whitespace-pre-wrap text-sm">{course.content}</pre>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Assets Tab */}
        <TabsContent value="assets">
          <div className="space-y-6">
            {Object.keys(generatedAssets.videoScripts).length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Video Scripts */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Video className="h-5 w-5 mr-2" />
                      {t.videoScript}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {Object.entries(generatedAssets.videoScripts).map(([key, script]) => (
                        <div key={key} className="p-3 border rounded-lg">
                          <h4 className="font-medium mb-2">{key.replace('_', ' ')}</h4>
                          <p className="text-sm text-gray-600 line-clamp-3">{script}</p>
                          <Button variant="outline" size="sm" className="mt-2">
                            <Eye className="h-4 w-4 mr-2" />
                            Vezi complet
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Slides */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Presentation className="h-5 w-5 mr-2" />
                      {t.slides}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {Object.entries(generatedAssets.slides).map(([key, slides]) => (
                        <div key={key} className="p-3 border rounded-lg">
                          <h4 className="font-medium mb-2">{key.replace('_', ' ')}</h4>
                          <p className="text-sm text-gray-600 line-clamp-3">{slides}</p>
                          <Button variant="outline" size="sm" className="mt-2">
                            <Eye className="h-4 w-4 mr-2" />
                            Vezi complet
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Checklists */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <CheckSquare className="h-5 w-5 mr-2" />
                      {t.checklist}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {Object.entries(generatedAssets.checklists).map(([key, checklist]) => (
                        <div key={key} className="p-3 border rounded-lg">
                          <h4 className="font-medium mb-2">{key.replace('_', ' ')}</h4>
                          <p className="text-sm text-gray-600 line-clamp-3">{checklist}</p>
                          <Button variant="outline" size="sm" className="mt-2">
                            <Eye className="h-4 w-4 mr-2" />
                            Vezi complet
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <Card>
                <CardContent className="text-center py-12">
                  <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Nu ai assets generate încă
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Generează scripturi video, slide-uri și checklist-uri pentru cursul tău
                  </p>
                  <Button onClick={generateAssets} disabled={isGeneratingAssets}>
                    {isGeneratingAssets ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        {t.generating}
                      </>
                    ) : (
                      <>
                        <FileText className="h-4 w-4 mr-2" />
                        {t.generateAssets}
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>{t.settings}</CardTitle>
              <CardDescription>
                Configurează setările cursului
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="title">{t.courseTitle}</Label>
                <Input
                  id="title"
                  value={course.title}
                  onChange={(e) => setCourse(prev => ({ ...prev, title: e.target.value }))}
                />
              </div>
              
              <div>
                <Label htmlFor="audience">{t.targetAudience}</Label>
                <Textarea
                  id="audience"
                  value={course.targetAudience}
                  onChange={(e) => setCourse(prev => ({ ...prev, targetAudience: e.target.value }))}
                  rows={3}
                />
              </div>
              
              <Button onClick={() => updateCourse(course.id, course)}>
                <Save className="h-4 w-4 mr-2" />
                Salvează Modificările
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CourseEditor;

