import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  PlusCircle, 
  BookOpen, 
  Zap,
  FileText,
  Gift,
  Settings,
  HelpCircle
} from 'lucide-react';
import { useCourseContext } from '../../context/CourseContext';

const Sidebar = () => {
  const { language } = useCourseContext();

  const translations = {
    ro: {
      dashboard: 'Dashboard',
      generateCourse: 'Generează Curs',
      myCourses: 'Cursurile Mele',
      lowTicket: 'Low-Ticket',
      highTicket: 'High-Ticket',
      ebook: 'eBook',
      leadMagnet: 'Lead Magnet',
      settings: 'Setări',
      help: 'Ajutor'
    },
    en: {
      dashboard: 'Dashboard',
      generateCourse: 'Generate Course',
      myCourses: 'My Courses',
      lowTicket: 'Low-Ticket',
      highTicket: 'High-Ticket',
      ebook: 'eBook',
      leadMagnet: 'Lead Magnet',
      settings: 'Settings',
      help: 'Help'
    }
  };

  const t = translations[language];

  const navItems = [
    {
      to: '/',
      icon: LayoutDashboard,
      label: t.dashboard,
      exact: true
    },
    {
      to: '/generate-course',
      icon: PlusCircle,
      label: t.generateCourse
    },
    {
      to: '/my-courses',
      icon: BookOpen,
      label: t.myCourses
    }
  ];

  const quickActions = [
    {
      to: '/generate-course?type=low-ticket',
      icon: Zap,
      label: t.lowTicket,
      color: 'text-green-600'
    },
    {
      to: '/generate-course?type=high-ticket',
      icon: Zap,
      label: t.highTicket,
      color: 'text-blue-600'
    },
    {
      to: '/generate-course?type=ebook',
      icon: FileText,
      label: t.ebook,
      color: 'text-purple-600'
    },
    {
      to: '/generate-course?type=lead-magnet',
      icon: Gift,
      label: t.leadMagnet,
      color: 'text-orange-600'
    }
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Zap className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold text-gray-900">Digital AI</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`
            }
          >
            <item.icon className="h-5 w-5" />
            <span>{item.label}</span>
          </NavLink>
        ))}

        {/* Quick Actions */}
        <div className="pt-6">
          <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Quick Actions
          </h3>
          {quickActions.map((action) => (
            <NavLink
              key={action.to}
              to={action.to}
              className="flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
            >
              <action.icon className={`h-4 w-4 ${action.color}`} />
              <span>{action.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-gray-200 space-y-2">
        <NavLink
          to="/settings"
          className="flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
        >
          <Settings className="h-4 w-4" />
          <span>{t.settings}</span>
        </NavLink>
        
        <NavLink
          to="/help"
          className="flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
        >
          <HelpCircle className="h-4 w-4" />
          <span>{t.help}</span>
        </NavLink>
      </div>
    </aside>
  );
};

export default Sidebar;

