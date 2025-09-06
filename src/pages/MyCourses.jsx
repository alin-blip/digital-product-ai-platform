import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, 
  Search, 
  Filter,
  MoreVertical,
  Edit,
  Download,
  Trash2,
  Zap,
  TrendingUp,
  FileText,
  Gift,
  Calendar,
  Eye
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useCourseContext } from '../context/CourseContext';

const MyCourses = () => {
  const { courses, language, deleteCourse } = useCourseContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const translations = {
    ro: {
      title: 'Cursurile Mele',
      subtitle: 'Gestionează și editează cursurile create',
      search: 'Caută cursuri...',
      filter: 'Filtrează',
      sort: 'Sortează',
      all: 'Toate',
      lowTicket: 'Low-Ticket',
      highTicket: 'High-Ticket',
      ebook: 'eBook',
      leadMagnet: 'Lead Magnet',
      newest: 'Cel mai nou',
      oldest: 'Cel mai vechi',
      alphabetical: 'Alfabetic',
      noCourses: 'Nu ai cursuri create încă',
      createFirst: 'Creează primul tău curs',
      edit: 'Editează',
      download: 'Descarcă',
      delete: 'Șterge',
      view: 'Vezi',
      createdOn: 'Creat pe',
      lastModified: 'Modificat ultima dată',
      confirmDelete: 'Ești sigur că vrei să ștergi acest curs?'
    },
    en: {
      title: 'My Courses',
      subtitle: 'Manage and edit your created courses',
      search: 'Search courses...',
      filter: 'Filter',
      sort: 'Sort',
      all: 'All',
      lowTicket: 'Low-Ticket',
      highTicket: 'High-Ticket',
      ebook: 'eBook',
      leadMagnet: 'Lead Magnet',
      newest: 'Newest',
      oldest: 'Oldest',
      alphabetical: 'Alphabetical',
      noCourses: 'You haven\'t created any courses yet',
      createFirst: 'Create your first course',
      edit: 'Edit',
      download: 'Download',
      delete: 'Delete',
      view: 'View',
      createdOn: 'Created on',
      lastModified: 'Last modified',
      confirmDelete: 'Are you sure you want to delete this course?'
    }
  };

  const t = translations[language];

  // Filter and sort courses
  const filteredCourses = courses
    .filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           course.targetAudience.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filterType === 'all' || course.type === filterType;
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'oldest':
          return new Date(a.createdAt) - new Date(b.createdAt);
        case 'alphabetical':
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });

  const getTypeIcon = (type) => {
    switch (type) {
      case 'low-ticket':
        return <Zap className="h-5 w-5 text-green-600" />;
      case 'high-ticket':
        return <TrendingUp className="h-5 w-5 text-blue-600" />;
      case 'ebook':
        return <FileText className="h-5 w-5 text-purple-600" />;
      case 'lead-magnet':
        return <Gift className="h-5 w-5 text-orange-600" />;
      default:
        return <BookOpen className="h-5 w-5 text-gray-600" />;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'low-ticket':
        return 'bg-green-100 text-green-800';
      case 'high-ticket':
        return 'bg-blue-100 text-blue-800';
      case 'ebook':
        return 'bg-purple-100 text-purple-800';
      case 'lead-magnet':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleDelete = (courseId) => {
    if (window.confirm(t.confirmDelete)) {
      deleteCourse(courseId);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString(language === 'ro' ? 'ro-RO' : 'en-US');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{t.title}</h1>
        <p className="text-lg text-gray-600">{t.subtitle}</p>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder={t.search}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Filter by Type */}
            <div className="w-full md:w-48">
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger>
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t.all}</SelectItem>
                  <SelectItem value="low-ticket">{t.lowTicket}</SelectItem>
                  <SelectItem value="high-ticket">{t.highTicket}</SelectItem>
                  <SelectItem value="ebook">{t.ebook}</SelectItem>
                  <SelectItem value="lead-magnet">{t.leadMagnet}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Sort */}
            <div className="w-full md:w-48">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">{t.newest}</SelectItem>
                  <SelectItem value="oldest">{t.oldest}</SelectItem>
                  <SelectItem value="alphabetical">{t.alphabetical}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Courses Grid */}
      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <Card key={course.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2">
                    {getTypeIcon(course.type)}
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(course.type)}`}>
                      {course.type}
                    </span>
                  </div>
                  
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link to={`/course/${course.id}`} className="flex items-center">
                          <Eye className="h-4 w-4 mr-2" />
                          {t.view}
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link to={`/course/${course.id}/edit`} className="flex items-center">
                          <Edit className="h-4 w-4 mr-2" />
                          {t.edit}
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Download className="h-4 w-4 mr-2" />
                        {t.download}
                      </DropdownMenuItem>
                      <DropdownMenuItem 
                        onClick={() => handleDelete(course.id)}
                        className="text-red-600"
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        {t.delete}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                
                <CardTitle className="text-lg line-clamp-2">{course.title}</CardTitle>
                <CardDescription className="line-clamp-2">
                  {course.targetAudience}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4" />
                    <span>{t.createdOn}: {formatDate(course.createdAt)}</span>
                  </div>
                  
                  {course.updatedAt !== course.createdAt && (
                    <div className="flex items-center space-x-2">
                      <Edit className="h-4 w-4" />
                      <span>{t.lastModified}: {formatDate(course.updatedAt)}</span>
                    </div>
                  )}
                </div>
                
                <div className="mt-4 flex space-x-2">
                  <Button asChild size="sm" className="flex-1">
                    <Link to={`/course/${course.id}`}>
                      <Eye className="h-4 w-4 mr-2" />
                      {t.view}
                    </Link>
                  </Button>
                  
                  <Button asChild variant="outline" size="sm">
                    <Link to={`/course/${course.id}/edit`}>
                      <Edit className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="text-center py-12">
            <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">{t.noCourses}</h3>
            <p className="text-gray-600 mb-6">{t.createFirst}</p>
            <Button asChild>
              <Link to="/generate-course">
                <BookOpen className="h-4 w-4 mr-2" />
                {t.createFirst}
              </Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default MyCourses;

