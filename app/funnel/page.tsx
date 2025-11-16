'use client'

import { useState } from 'react'
import { BookOpen, ChevronRight, ChevronLeft, Check, Award, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'

const allTeachers = [
  {
    id: 1,
    name: 'María González',
    subjects: ['Matemáticas', 'Física'],
    levels: ['Secundaria', 'Preparatoria'],
    price: 25,
    image: '/female-teacher-professional.jpg',
    rating: 4.9,
    experience: '8 años'
  },
  {
    id: 2,
    name: 'Carlos Rodríguez',
    subjects: ['Inglés', 'Literatura'],
    levels: ['Primaria', 'Secundaria', 'Preparatoria', 'Universidad'],
    price: 30,
    image: '/male-teacher-professional.jpg',
    rating: 5.0,
    experience: '10 años'
  },
  {
    id: 3,
    name: 'Ana Martínez',
    subjects: ['Química', 'Biología'],
    levels: ['Preparatoria', 'Universidad'],
    price: 28,
    image: '/female-teacher-young.jpg',
    rating: 4.8,
    experience: '6 años'
  },
  {
    id: 4,
    name: 'Luis Hernández',
    subjects: ['Historia', 'Geografía'],
    levels: ['Secundaria'],
    price: 22,
    image: '/male-teacher-glasses.jpg',
    rating: 4.7,
    experience: '12 años'
  },
  {
    id: 5,
    name: 'Patricia López',
    subjects: ['Piano', 'Teoría Musical'],
    levels: ['Primaria', 'Secundaria'],
    price: 35,
    image: '/female-teacher-senior.jpg',
    rating: 5.0,
    experience: '15 años'
  },
  {
    id: 6,
    name: 'Roberto Sánchez',
    subjects: ['Programación', 'Matemáticas'],
    levels: ['Universidad'],
    price: 40,
    image: '/male-teacher-casual.jpg',
    rating: 4.9,
    experience: '5 años'
  },
  {
    id: 7,
    name: 'Elena Torres',
    subjects: ['Francés', 'Español'],
    levels: ['Primaria', 'Secundaria', 'Preparatoria', 'Universidad'],
    price: 27,
    image: '/female-teacher-smile.jpg',
    rating: 4.8,
    experience: '9 años'
  },
  {
    id: 8,
    name: 'Diego Ramírez',
    subjects: ['Arte', 'Diseño'],
    levels: ['Secundaria', 'Preparatoria'],
    price: 24,
    image: '/male-teacher-professional.jpg',
    rating: 4.6,
    experience: '7 años'
  }
]

const subjectCategories = [
  { id: 'matematicas', name: 'Matemáticas', icon: '📐', subjects: ['Matemáticas', 'Física'] },
  { id: 'idiomas', name: 'Idiomas', icon: '🌍', subjects: ['Inglés', 'Francés', 'Español', 'Literatura'] },
  { id: 'ciencias', name: 'Ciencias', icon: '🔬', subjects: ['Química', 'Biología', 'Física'] },
  { id: 'humanidades', name: 'Humanidades', icon: '📚', subjects: ['Historia', 'Geografía', 'Literatura'] },
  { id: 'tecnologia', name: 'Tecnología', icon: '💻', subjects: ['Programación'] },
  { id: 'arte', name: 'Arte y Música', icon: '🎨', subjects: ['Arte', 'Diseño', 'Piano', 'Teoría Musical'] }
]

const educationLevels = [
  { id: 'primaria', name: 'Primaria', description: 'De 6 a 12 años', icon: '🎒' },
  { id: 'secundaria', name: 'Secundaria', description: 'De 12 a 15 años', icon: '📖' },
  { id: 'preparatoria', name: 'Preparatoria', description: 'De 15 a 18 años', icon: '🎓' },
  { id: 'universidad', name: 'Universidad', description: 'Educación superior', icon: '🏛️' }
]

export default function FunnelPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedSubjectCategory, setSelectedSubjectCategory] = useState('')
  const [selectedLevel, setSelectedLevel] = useState('')
  const [filteredTeachers, setFilteredTeachers] = useState<typeof allTeachers>([])
  const [selectedTeacher, setSelectedTeacher] = useState<number | null>(null)
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [formErrors, setFormErrors] = useState({
    name: false,
    email: false,
    message: false
  })

  const filterTeachers = (categoryId: string, levelId: string) => {
    const category = subjectCategories.find(c => c.id === categoryId)
    if (!category) return []

    const filtered = allTeachers.filter(teacher => {
      const hasSubject = teacher.subjects.some(subject => 
        category.subjects.includes(subject)
      )
      const hasLevel = teacher.levels.some(level => 
        level.toLowerCase() === levelId.toLowerCase()
      )
      return hasSubject && hasLevel
    })

    return filtered.slice(0, 4)
  }

  const goToNextStep = () => {
    if (currentStep === 1 && selectedSubjectCategory) {
      setCurrentStep(2)
    } else if (currentStep === 2 && selectedLevel) {
      const teachers = filterTeachers(selectedSubjectCategory, selectedLevel)
      setFilteredTeachers(teachers)
      setCurrentStep(3)
    } else if (currentStep === 3 && selectedTeacher !== null) {
      setCurrentStep(4)
    } else if (currentStep === 4) {
      const errors = {
        name: formData.name.trim() === '',
        email: !formData.email.includes('@') || formData.email.trim() === '',
        message: formData.message.trim() === ''
      }
      setFormErrors(errors)
      
      if (!errors.name && !errors.email && !errors.message) {
        setCurrentStep(5)
      }
    }
  }

  const goToPreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubjectSelect = (categoryId: string) => {
    setSelectedSubjectCategory(categoryId)
  }

  const handleLevelSelect = (levelId: string) => {
    setSelectedLevel(levelId)
  }

  const handleTeacherSelect = (teacherId: number) => {
    setSelectedTeacher(teacherId)
  }

  const handleFormChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    setFormErrors(prev => ({ ...prev, [field]: false }))
  }

  const resetFunnel = () => {
    setCurrentStep(1)
    setSelectedSubjectCategory('')
    setSelectedLevel('')
    setFilteredTeachers([])
    setSelectedTeacher(null)
    setFormData({ name: '', email: '', message: '' })
    setFormErrors({ name: false, email: false, message: false })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-green-50">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-md shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <a href="/" className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-amber-600 to-orange-600 p-2 rounded-xl">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-amber-700 to-orange-700 bg-clip-text text-transparent">
                EduMaestros
              </span>
            </a>
            
            <a href="/">
              <Button variant="outline" className="border-amber-600 text-amber-700 hover:bg-amber-50">
                Volver al inicio
              </Button>
            </a>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            {[1, 2, 3, 4, 5].map((step) => (
              <div key={step} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                      step < currentStep
                        ? 'bg-green-500 text-white'
                        : step === currentStep
                        ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white scale-110'
                        : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    {step < currentStep ? <Check className="w-5 h-5" /> : step}
                  </div>
                  <span className={`text-xs mt-2 text-center hidden sm:block ${
                    step === currentStep ? 'text-amber-700 font-semibold' : 'text-gray-500'
                  }`}>
                    {step === 1 && 'Materia'}
                    {step === 2 && 'Nivel'}
                    {step === 3 && 'Profesor'}
                    {step === 4 && 'Contacto'}
                    {step === 5 && 'Confirmación'}
                  </span>
                </div>
                {step < 5 && (
                  <div className={`h-1 flex-1 transition-all duration-300 ${
                    step < currentStep ? 'bg-green-500' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 py-12">
        {/* Step 1: Subject Selection */}
        {currentStep === 1 && (
          <div className="animate-fade-in">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-amber-700 to-orange-700 bg-clip-text text-transparent">
                ¿Qué materia quieres aprender?
              </h1>
              <p className="text-xl text-gray-600">
                Selecciona el área de tu interés para encontrar el profesor perfecto
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {subjectCategories.map((category) => (
                <Card
                  key={category.id}
                  onClick={() => handleSubjectSelect(category.id)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSubjectSelect(category.id)}
                  tabIndex={0}
                  role="button"
                  aria-pressed={selectedSubjectCategory === category.id}
                  className={`p-8 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl ${
                    selectedSubjectCategory === category.id
                      ? 'border-2 border-amber-500 bg-gradient-to-br from-amber-50 to-orange-50 shadow-lg'
                      : 'bg-white border border-gray-200'
                  }`}
                >
                  <div className="text-center">
                    <div className="text-5xl mb-4">{category.icon}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{category.name}</h3>
                    <p className="text-sm text-gray-600">
                      {category.subjects.join(', ')}
                    </p>
                  </div>
                </Card>
              ))}
            </div>

            <div className="flex justify-end">
              <Button
                onClick={goToNextStep}
                disabled={!selectedSubjectCategory}
                className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white px-8 py-6 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continuar
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Level Selection */}
        {currentStep === 2 && (
          <div className="animate-fade-in">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-amber-700 to-orange-700 bg-clip-text text-transparent">
                ¿Cuál es tu nivel educativo?
              </h1>
              <p className="text-xl text-gray-600">
                Esto nos ayudará a mostrarte los profesores más adecuados
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {educationLevels.map((level) => (
                <Card
                  key={level.id}
                  onClick={() => handleLevelSelect(level.id)}
                  onKeyDown={(e) => e.key === 'Enter' && handleLevelSelect(level.id)}
                  tabIndex={0}
                  role="button"
                  aria-pressed={selectedLevel === level.id}
                  className={`p-10 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl ${
                    selectedLevel === level.id
                      ? 'border-2 border-amber-500 bg-gradient-to-br from-amber-50 to-orange-50 shadow-lg'
                      : 'bg-white border border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-6">
                    <div className="text-6xl">{level.icon}</div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-1">{level.name}</h3>
                      <p className="text-gray-600">{level.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <div className="flex justify-between">
              <Button
                onClick={goToPreviousStep}
                variant="outline"
                className="border-gray-300 px-8 py-6 text-lg"
              >
                <ChevronLeft className="mr-2 w-5 h-5" />
                Atrás
              </Button>
              <Button
                onClick={goToNextStep}
                disabled={!selectedLevel}
                className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white px-8 py-6 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Ver profesores
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Teacher Selection */}
        {currentStep === 3 && (
          <div className="animate-fade-in">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-amber-700 to-orange-700 bg-clip-text text-transparent">
                Profesores recomendados para ti
              </h1>
              <p className="text-xl text-gray-600">
                {filteredTeachers.length > 0 
                  ? `Encontramos ${filteredTeachers.length} ${filteredTeachers.length === 1 ? 'profesor perfecto' : 'profesores perfectos'} para ti`
                  : 'No encontramos profesores con estos criterios'}
              </p>
            </div>

            {filteredTeachers.length > 0 ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  {filteredTeachers.map((teacher) => (
                    <Card
                      key={teacher.id}
                      onClick={() => handleTeacherSelect(teacher.id)}
                      onKeyDown={(e) => e.key === 'Enter' && handleTeacherSelect(teacher.id)}
                      tabIndex={0}
                      role="button"
                      aria-pressed={selectedTeacher === teacher.id}
                      className={`cursor-pointer transition-all duration-300 hover:shadow-xl overflow-hidden ${
                        selectedTeacher === teacher.id
                          ? 'border-2 border-amber-500 shadow-lg transform scale-105'
                          : 'bg-white border border-gray-200'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row">
                        <div className="relative w-full sm:w-48 h-48 bg-gradient-to-br from-amber-100 to-orange-100">
                          <img
                            src={teacher.image || "/placeholder.svg"}
                            alt={teacher.name}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                            <span className="text-sm font-bold text-gray-900">{teacher.rating}</span>
                          </div>
                        </div>

                        <div className="p-6 flex-1">
                          <h3 className="text-2xl font-bold mb-3 text-gray-900">{teacher.name}</h3>
                          
                          <div className="space-y-2 mb-4">
                            <div className="flex flex-wrap gap-2">
                              {teacher.subjects.map((subject, index) => (
                                <span key={index} className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm font-medium">
                                  {subject}
                                </span>
                              ))}
                            </div>
                            
                            <div className="flex items-center gap-2 text-gray-600">
                              <Award className="w-4 h-4 text-green-600" />
                              <span>{teacher.experience} de experiencia</span>
                            </div>
                            
                            <div className="text-3xl font-bold text-green-600 mt-4">
                              ${teacher.price}
                              <span className="text-lg text-gray-600">/hora</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>

                <div className="flex justify-between">
                  <Button
                    onClick={goToPreviousStep}
                    variant="outline"
                    className="border-gray-300 px-8 py-6 text-lg"
                  >
                    <ChevronLeft className="mr-2 w-5 h-5" />
                    Atrás
                  </Button>
                  <Button
                    onClick={goToNextStep}
                    disabled={selectedTeacher === null}
                    className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white px-8 py-6 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Agendar clase
                    <ChevronRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </>
            ) : (
              <div className="text-center py-12">
                <p className="text-lg text-gray-600 mb-6">
                  Lo sentimos, no encontramos profesores disponibles para esta combinación.
                </p>
                <Button
                  onClick={goToPreviousStep}
                  variant="outline"
                  className="border-gray-300 px-8 py-6 text-lg"
                >
                  <ChevronLeft className="mr-2 w-5 h-5" />
                  Cambiar nivel
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Step 4: Contact Form */}
        {currentStep === 4 && (
          <div className="animate-fade-in">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-amber-700 to-orange-700 bg-clip-text text-transparent">
                ¡Casi listo!
              </h1>
              <p className="text-xl text-gray-600">
                Déjanos tus datos para contactarte
              </p>
            </div>

            <Card className="p-8 bg-white max-w-2xl mx-auto">
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Nombre completo *
                  </label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Tu nombre"
                    value={formData.name}
                    onChange={(e) => handleFormChange('name', e.target.value)}
                    className={`h-12 ${formErrors.name ? 'border-red-500 focus:ring-red-500' : 'border-gray-300'}`}
                    aria-required="true"
                    aria-invalid={formErrors.name}
                  />
                  {formErrors.name && (
                    <p className="text-red-600 text-sm mt-1">Por favor ingresa tu nombre</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Correo electrónico *
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="tu@email.com"
                    value={formData.email}
                    onChange={(e) => handleFormChange('email', e.target.value)}
                    className={`h-12 ${formErrors.email ? 'border-red-500 focus:ring-red-500' : 'border-gray-300'}`}
                    aria-required="true"
                    aria-invalid={formErrors.email}
                  />
                  {formErrors.email && (
                    <p className="text-red-600 text-sm mt-1">Por favor ingresa un correo válido</p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Mensaje (opcional)
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Cuéntanos más sobre lo que necesitas..."
                    value={formData.message}
                    onChange={(e) => handleFormChange('message', e.target.value)}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none ${
                      formErrors.message ? 'border-red-500' : 'border-gray-300'
                    }`}
                    aria-invalid={formErrors.message}
                  />
                  {formErrors.message && (
                    <p className="text-red-600 text-sm mt-1">Por favor escribe un mensaje</p>
                  )}
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <p className="text-sm text-gray-700">
                    📌 Al enviar este formulario, un asesor se pondrá en contacto contigo en las próximas 24 horas para coordinar tu primera clase.
                  </p>
                </div>
              </div>
            </Card>

            <div className="flex justify-between mt-8">
              <Button
                onClick={goToPreviousStep}
                variant="outline"
                className="border-gray-300 px-8 py-6 text-lg"
              >
                <ChevronLeft className="mr-2 w-5 h-5" />
                Atrás
              </Button>
              <Button
                onClick={goToNextStep}
                className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white px-8 py-6 text-lg"
              >
                Enviar solicitud
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 5: Thank You */}
        {currentStep === 5 && (
          <div className="animate-fade-in text-center">
            <div className="max-w-2xl mx-auto">
              <div className="bg-gradient-to-br from-green-500 to-emerald-500 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
                <Check className="w-12 h-12 text-white" />
              </div>

              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                ¡Gracias por tu interés!
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Hemos recibido tu solicitud correctamente. Un asesor de <span className="font-bold text-amber-700">EduMaestros</span> se pondrá en contacto contigo en las próximas 24 horas para coordinar tu primera clase.
              </p>

              <Card className="p-8 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200 mb-8">
                <h3 className="text-xl font-bold mb-4 text-gray-900">Próximos pasos:</h3>
                <ul className="space-y-3 text-left">
                  <li className="flex items-start gap-3">
                    <div className="bg-amber-600 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5">1</div>
                    <span className="text-gray-700">Recibirás un correo de confirmación en {formData.email}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="bg-amber-600 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5">2</div>
                    <span className="text-gray-700">Un asesor te contactará para agendar tu primera clase</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="bg-amber-600 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5">3</div>
                    <span className="text-gray-700">¡Comienza a aprender con tu profesor seleccionado!</span>
                  </li>
                </ul>
              </Card>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/">
                  <Button className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white px-8 py-6 text-lg">
                    Volver al inicio
                  </Button>
                </a>
                <Button
                  onClick={resetFunnel}
                  variant="outline"
                  className="border-amber-600 text-amber-700 hover:bg-amber-50 px-8 py-6 text-lg"
                >
                  Buscar otro profesor
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
