'use client'

import { useState, useEffect } from 'react'
import { Search, BookOpen, Users, Award, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'

const teachers = [
  {
    id: 1,
    name: 'María González',
    subjects: ['Matemáticas', 'Física'],
    level: 'Secundaria y Preparatoria',
    experience: '8 años de experiencia',
    price: 25,
    image: '/female-teacher-professional.jpg',
    rating: 4.9
  },
  {
    id: 2,
    name: 'Carlos Rodríguez',
    subjects: ['Inglés', 'Literatura'],
    level: 'Todos los niveles',
    experience: '10 años de experiencia',
    price: 30,
    image: '/male-teacher-professional.jpg',
    rating: 5.0
  },
  {
    id: 3,
    name: 'Ana Martínez',
    subjects: ['Química', 'Biología'],
    level: 'Preparatoria y Universidad',
    experience: '6 años de experiencia',
    price: 28,
    image: '/female-teacher-young.jpg',
    rating: 4.8
  },
  {
    id: 4,
    name: 'Luis Hernández',
    subjects: ['Historia', 'Geografía'],
    level: 'Secundaria',
    experience: '12 años de experiencia',
    price: 22,
    image: '/male-teacher-glasses.jpg',
    rating: 4.7
  },
  {
    id: 5,
    name: 'Patricia López',
    subjects: ['Piano', 'Teoría Musical'],
    level: 'Principiante e Intermedio',
    experience: '15 años de experiencia',
    price: 35,
    image: '/female-teacher-senior.jpg',
    rating: 5.0
  },
  {
    id: 6,
    name: 'Roberto Sánchez',
    subjects: ['Programación', 'Matemáticas'],
    level: 'Universidad',
    experience: '5 años de experiencia',
    price: 40,
    image: '/male-teacher-casual.jpg',
    rating: 4.9
  },
  {
    id: 7,
    name: 'Elena Torres',
    subjects: ['Francés', 'Español'],
    level: 'Todos los niveles',
    experience: '9 años de experiencia',
    price: 27,
    image: '/female-teacher-smile.jpg',
    rating: 4.8
  },
  {
    id: 8,
    name: 'Diego Ramírez',
    subjects: ['Arte', 'Diseño'],
    level: 'Secundaria y Preparatoria',
    experience: '7 años de experiencia',
    price: 24,
    image: '/male-teacher-professional.jpg',
    rating: 4.6
  },
  {
    id: 9,
    name: 'Carmen Vargas',
    subjects: ['Economía', 'Contabilidad'],
    level: 'Universidad',
    experience: '11 años de experiencia',
    price: 32,
    image: '/female-teacher-professional.jpg',
    rating: 4.9
  }
]

export default function TeachersPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSubject, setSelectedSubject] = useState('all')
  const [selectedLevel, setSelectedLevel] = useState('all')
  const [maxPrice, setMaxPrice] = useState(50)
  const [filteredTeachers, setFilteredTeachers] = useState(teachers)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    let filtered = teachers.filter(teacher => {
      const matchesSearch = teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.subjects.some(subject => subject.toLowerCase().includes(searchTerm.toLowerCase()))
      
      const matchesSubject = selectedSubject === 'all' || 
        teacher.subjects.some(subject => subject.toLowerCase().includes(selectedSubject.toLowerCase()))
      
      const matchesLevel = selectedLevel === 'all' || 
        teacher.level.toLowerCase().includes(selectedLevel.toLowerCase())
      
      const matchesPrice = teacher.price <= maxPrice

      return matchesSearch && matchesSubject && matchesLevel && matchesPrice
    })
    
    setFilteredTeachers(filtered)
  }, [searchTerm, selectedSubject, selectedLevel, maxPrice])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-green-50">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-amber-600 to-orange-600 p-2 rounded-xl">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-amber-700 to-orange-700 bg-clip-text text-transparent">
                EduMaestros
              </span>
            </div>
            
            <nav className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('inicio')} className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                Inicio
              </button>
              <button onClick={() => scrollToSection('profesores')} className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                Profesores
              </button>
              <button onClick={() => scrollToSection('sobre-nosotros')} className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                Sobre nosotros
              </button>
              <button onClick={() => scrollToSection('contacto')} className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                Contacto
              </button>
            </nav>

            <Button className="hidden md:flex bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white">
              Únete ahora
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-amber-700 via-orange-700 to-green-700 bg-clip-text text-transparent leading-tight">
              Encuentra el profesor perfecto para ti
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Conecta con profesores expertos en todas las materias. Aprende a tu ritmo, desde la comodidad de tu hogar.
            </p>
          </div>

          {/* Search and Filters */}
          <Card className="p-6 md:p-8 bg-white/80 backdrop-blur-sm border-amber-200 shadow-xl max-w-5xl mx-auto">
            <div className="space-y-6">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Buscar por nombre o materia..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 h-14 text-lg border-gray-300 focus:border-amber-500 focus:ring-amber-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Materia</label>
                  <select
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value)}
                    className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-white"
                  >
                    <option value="all">Todas las materias</option>
                    <option value="matemáticas">Matemáticas</option>
                    <option value="inglés">Inglés</option>
                    <option value="química">Química</option>
                    <option value="historia">Historia</option>
                    <option value="programación">Programación</option>
                    <option value="música">Música</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nivel educativo</label>
                  <select
                    value={selectedLevel}
                    onChange={(e) => setSelectedLevel(e.target.value)}
                    className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-white"
                  >
                    <option value="all">Todos los niveles</option>
                    <option value="primaria">Primaria</option>
                    <option value="secundaria">Secundaria</option>
                    <option value="preparatoria">Preparatoria</option>
                    <option value="universidad">Universidad</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Precio máximo: ${maxPrice}/hora
                  </label>
                  <input
                    type="range"
                    min="15"
                    max="50"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full h-12 accent-amber-600"
                  />
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Teachers Section */}
      <section id="profesores" className="py-20 px-4 sm:px-6 lg:px-8 bg-white/40">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Nuestros profesores</h2>
            <p className="text-xl text-gray-600">
              {filteredTeachers.length} {filteredTeachers.length === 1 ? 'profesor encontrado' : 'profesores encontrados'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTeachers.map((teacher) => (
              <Card key={teacher.id} className="group overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white border-amber-100">
                <div className="relative h-64 overflow-hidden bg-gradient-to-br from-amber-100 to-orange-100">
                  <img
                    src={teacher.image || "/placeholder.svg"}
                    alt={teacher.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full shadow-lg">
                    <span className="text-amber-600 font-bold">★ {teacher.rating}</span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 text-gray-900">{teacher.name}</h3>
                  
                  <div className="space-y-3 mb-4">
                    <div className="flex flex-wrap gap-2">
                      {teacher.subjects.map((subject, index) => (
                        <span key={index} className="px-3 py-1 bg-gradient-to-r from-amber-100 to-orange-100 text-amber-800 rounded-full text-sm font-medium">
                          {subject}
                        </span>
                      ))}
                    </div>
                    
                    <p className="text-gray-600 flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-amber-600" />
                      {teacher.level}
                    </p>
                    
                    <p className="text-gray-600 flex items-center gap-2">
                      <Award className="w-4 h-4 text-green-600" />
                      {teacher.experience}
                    </p>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                      <span className="text-3xl font-bold text-green-600">
                        ${teacher.price}
                        <span className="text-lg text-gray-600">/hora</span>
                      </span>
                    </div>
                  </div>

                  <Button className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white h-12 text-base font-semibold">
                    Contactar
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {filteredTeachers.length === 0 && (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600">No se encontraron profesores con estos criterios. Intenta ajustar los filtros.</p>
            </div>
          )}
        </div>
      </section>

      {/* About Section */}
      <section id="sobre-nosotros" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">¿Por qué elegirnos?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Somos la plataforma líder en educación personalizada, conectando estudiantes con los mejores profesores
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card className="p-8 text-center hover:shadow-xl transition-shadow bg-white border-amber-100">
              <div className="bg-gradient-to-br from-amber-500 to-orange-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">500+</h3>
              <p className="text-gray-600 text-lg">Profesores certificados</p>
            </Card>

            <Card className="p-8 text-center hover:shadow-xl transition-shadow bg-white border-green-100">
              <div className="bg-gradient-to-br from-green-500 to-emerald-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">10,000+</h3>
              <p className="text-gray-600 text-lg">Clases impartidas</p>
            </Card>

            <Card className="p-8 text-center hover:shadow-xl transition-shadow bg-white border-amber-100">
              <div className="bg-gradient-to-br from-amber-600 to-yellow-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">98%</h3>
              <p className="text-gray-600 text-lg">Satisfacción estudiantil</p>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="p-8 bg-white border-amber-100 hover:shadow-xl transition-shadow">
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Nuestra misión</h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                Democratizar la educación de calidad, facilitando el acceso a profesores expertos en cualquier materia. 
                Creemos que cada estudiante merece la oportunidad de alcanzar su máximo potencial académico.
              </p>
            </Card>

            <Card className="p-8 bg-white border-green-100 hover:shadow-xl transition-shadow">
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Nuestra visión</h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                Ser la plataforma educativa más confiable y efectiva, transformando la manera en que las personas 
                aprenden y conectan con el conocimiento a través de experiencias personalizadas.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-20 px-4 sm:px-6 lg:px-8 bg-white/40">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Contáctanos</h2>
            <p className="text-xl text-gray-600">¿Tienes preguntas? Estamos aquí para ayudarte</p>
          </div>

          <Card className="p-8 bg-white border-amber-100 shadow-xl">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nombre completo</label>
                  <Input type="text" placeholder="Tu nombre" className="h-12 border-gray-300" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Correo electrónico</label>
                  <Input type="email" placeholder="tu@email.com" className="h-12 border-gray-300" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Asunto</label>
                <Input type="text" placeholder="¿En qué podemos ayudarte?" className="h-12 border-gray-300" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Mensaje</label>
                <textarea
                  rows={6}
                  placeholder="Escribe tu mensaje aquí..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none"
                />
              </div>

              <Button className="w-full h-12 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white text-base font-semibold">
                Enviar mensaje
              </Button>
            </form>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div className="flex flex-col items-center">
                  <Phone className="w-6 h-6 text-amber-600 mb-2" />
                  <p className="text-gray-600">+52 55 1234 5678</p>
                </div>
                <div className="flex flex-col items-center">
                  <Mail className="w-6 h-6 text-amber-600 mb-2" />
                  <p className="text-gray-600">info@edumaestros.com</p>
                </div>
                <div className="flex flex-col items-center">
                  <MapPin className="w-6 h-6 text-amber-600 mb-2" />
                  <p className="text-gray-600">Ciudad de México, CDMX</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-amber-900 to-orange-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-white p-2 rounded-lg">
                  <BookOpen className="w-6 h-6 text-amber-600" />
                </div>
                <span className="text-2xl font-bold">EduMaestros</span>
              </div>
              <p className="text-amber-200 leading-relaxed">
                Tu plataforma de confianza para encontrar los mejores profesores particulares
              </p>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Enlaces rápidos</h3>
              <ul className="space-y-2">
                <li><button onClick={() => scrollToSection('inicio')} className="text-amber-200 hover:text-white transition-colors">Inicio</button></li>
                <li><button onClick={() => scrollToSection('profesores')} className="text-amber-200 hover:text-white transition-colors">Profesores</button></li>
                <li><button onClick={() => scrollToSection('sobre-nosotros')} className="text-amber-200 hover:text-white transition-colors">Sobre nosotros</button></li>
                <li><button onClick={() => scrollToSection('contacto')} className="text-amber-200 hover:text-white transition-colors">Contacto</button></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Legal</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-amber-200 hover:text-white transition-colors">Términos y condiciones</a></li>
                <li><a href="#" className="text-amber-200 hover:text-white transition-colors">Aviso de privacidad</a></li>
                <li><a href="#" className="text-amber-200 hover:text-white transition-colors">Política de cookies</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Síguenos</h3>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-amber-700 pt-8 text-center">
            <p className="text-amber-200">
              © 2025 EduMaestros. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
