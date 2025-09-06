import React from 'react';
import { Bell, Globe, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCourseContext } from '../../context/CourseContext';

const Header = () => {
  const { language, setLanguage, isGenerating } = useCourseContext();

  const toggleLanguage = () => {
    setLanguage(language === 'ro' ? 'en' : 'ro');
  };

  const translations = {
    ro: {
      title: 'Digital Product AI',
      subtitle: 'Platformă Generare Cursuri',
      generating: 'Se generează...'
    },
    en: {
      title: 'Digital Product AI',
      subtitle: 'Course Generation Platform',
      generating: 'Generating...'
    }
  };

  const t = translations[language];

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{t.title}</h1>
            <p className="text-sm text-gray-600">{t.subtitle}</p>
          </div>
          {isGenerating && (
            <div className="flex items-center space-x-2 text-blue-600">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
              <span className="text-sm font-medium">{t.generating}</span>
            </div>
          )}
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Language Toggle */}
          <Button
            variant="outline"
            size="sm"
            onClick={toggleLanguage}
            className="flex items-center space-x-2"
          >
            <Globe className="h-4 w-4" />
            <span>{language.toUpperCase()}</span>
          </Button>
          
          {/* Notifications */}
          <Button variant="outline" size="sm">
            <Bell className="h-4 w-4" />
          </Button>
          
          {/* User Profile */}
          <Button variant="outline" size="sm">
            <User className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;

