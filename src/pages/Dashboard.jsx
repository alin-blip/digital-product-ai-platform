import React from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, 
  TrendingUp, 
  Users, 
  DollarSign,
  PlusCircle,
  Zap,
  FileText,
  Gift,
  BarChart3,
  Clock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useCourseContext } from '../context/CourseContext';

const Dashboard = () => {
  const { courses, language, getStatistics } = useCourseContext();
  const stats = getStatistics();

  const translations = {
    ro: {
      welcome: 'Bun venit în Digital Product AI',
      subtitle: 'Creează cursuri digitale cu puterea inteligenței artificiale',
      totalCourses: 'Total Cursuri',
      lowTicketCourses: 'Cursuri Low-Ticket',
      highTicketCourses: 'Cursuri High-Ticket',
      ebooks: 'eBook-uri',
      leadMagnets: 'Lead Magnets',
      recentActivity: 'Activitate Recentă',
      quickActions: 'Acțiuni Rapide',
      createLowTicket: 'Creează Low-Ticket',
      createHighTicket: 'Creează High-Ticket',
      createEbook: 'Creează eBook',
      createLeadMagnet: 'Creează Lead Magnet',
      viewAllCourses: 'Vezi Toate Cursurile',
      noCourses: 'Nu ai cursuri create încă',
      getStarted: 'Începe prin a crea primul tău curs',
      createFirstCourse: 'Creează Primul Curs',
      revenue: 'Venit Estimat',
      students: 'Studenți Potențiali',
      conversionRate: 'Rata de Conversie'
    },
    en: {
      welcome: 'Welcome to Digital Product AI',
      subtitle: 'Create digital courses with the power of artificial intelligence',
      totalCourses: 'Total Courses',
      lowTicketCourses: 'Low-Ticket Courses',
      highTicketCourses: 'High-Ticket Courses',
      ebooks: 'eBooks',
      leadMagnets: 'Lead Magnets',
      recentActivity: 'Recent Activity',
      quickActions: 'Quick Actions',
      createLowTicket: 'Create Low-Ticket',
      createHighTicket: 'Create High-Ticket',
      createEbook: 'Create eBook',
      createLeadMagnet: 'Create Lead Magnet',
      viewAllCourses: 'View All Courses',
      noCourses: 'You haven\'t created any courses yet',
      getStarted: 'Get started by creating your first course',
      createFirstCourse: 'Create First Course',
      revenue: 'Estimated Revenue',
      students: 'Potential Students',
      conversionRate: 'Conversion Rate'
    }
  };

  const t = translations[language];

  const quickActions = [
    {
      title: t.createLowTicket,
      description: 'Cursuri de $17-$67 cu formula PERC',
      icon: Zap,
      color: 'bg-green-500',
      link: '/generate-course?type=low-ticket'
    },
    {
      title: t.createHighTicket,
      description: 'Programe premium de $3,000-$9,000',
      icon: TrendingUp,
      color: 'bg-blue-500',
      link: '/generate-course?type=high-ticket'
    },
    {
      title: t.createEbook,
      description: 'Publicații digitale profesionale',
      icon: FileText,
      color: 'bg-purple-500',
      link: '/generate-course?type=ebook'
    },
    {
      title: t.createLeadMagnet,
      description: 'Conținut gratuit pentru generarea de leads',
      icon: Gift,
      color: 'bg-orange-500',
      link: '/generate-course?type=lead-magnet'
    }
  ];

  const recentCourses = courses.slice(-3).reverse();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">{t.welcome}</h1>
        <p className="text-xl text-gray-600">{t.subtitle}</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t.totalCourses}</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalCourses}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t.lowTicketCourses}</CardTitle>
            <Zap className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.lowTicketCourses}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t.highTicketCourses}</CardTitle>
            <TrendingUp className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.highTicketCourses}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t.ebooks}</CardTitle>
            <FileText className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.ebooks}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t.leadMagnets}</CardTitle>
            <Gift className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.leadMagnets}</div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <PlusCircle className="h-5 w-5" />
            <span>{t.quickActions}</span>
          </CardTitle>
          <CardDescription>
            Creează rapid noi produse digitale cu AI
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <Link key={index} to={action.link}>
                <div className="p-4 border border-gray-200 rounded-lg hover:border-gray-300 hover:shadow-md transition-all cursor-pointer">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className={`p-2 rounded-lg ${action.color}`}>
                      <action.icon className="h-4 w-4 text-white" />
                    </div>
                    <h3 className="font-semibold text-gray-900">{action.title}</h3>
                  </div>
                  <p className="text-sm text-gray-600">{action.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="h-5 w-5" />
              <span>{t.recentActivity}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recentCourses.length > 0 ? (
              <div className="space-y-4">
                {recentCourses.map((course) => (
                  <div key={course.id} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
                    <div className="flex-shrink-0">
                      {course.type === 'low-ticket' && <Zap className="h-5 w-5 text-green-600" />}
                      {course.type === 'high-ticket' && <TrendingUp className="h-5 w-5 text-blue-600" />}
                      {course.type === 'ebook' && <FileText className="h-5 w-5 text-purple-600" />}
                      {course.type === 'lead-magnet' && <Gift className="h-5 w-5 text-orange-600" />}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{course.title}</h4>
                      <p className="text-sm text-gray-600">{course.type}</p>
                    </div>
                    <Link to={`/course/${course.id}`}>
                      <Button variant="outline" size="sm">
                        Vezi
                      </Button>
                    </Link>
                  </div>
                ))}
                <Link to="/my-courses">
                  <Button variant="outline" className="w-full">
                    {t.viewAllCourses}
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="text-center py-8">
                <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">{t.noCourses}</h3>
                <p className="text-gray-600 mb-4">{t.getStarted}</p>
                <Link to="/generate-course">
                  <Button>
                    <PlusCircle className="h-4 w-4 mr-2" />
                    {t.createFirstCourse}
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Analytics Preview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="h-5 w-5" />
              <span>Analytics</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{t.revenue}</span>
                <span className="font-semibold">$0</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{t.students}</span>
                <span className="font-semibold">0</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{t.conversionRate}</span>
                <span className="font-semibold">0%</span>
              </div>
              <div className="pt-4">
                <div className="h-32 bg-gray-100 rounded-lg flex items-center justify-center">
                  <p className="text-gray-500">Grafic Analytics</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;

