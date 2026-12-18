import { BriefcaseBusiness, Building2, Landmark, Scale, ScrollText } from 'lucide-react'

export const mapUrl = 'https://www.google.com/maps/place/Jurise+Abogados/@-32.979835,-68.857878,880m/'
export const officeAddress = 'VistaPueblo, Edificio Alvear, San Martín 6371, Carrodilla, Mendoza'
export const instagramUrl = 'https://www.instagram.com/juriseabogados/'
export const whatsappUrl = 'https://wa.me/5492612791980?text=Hola%2C%20quisiera%20hacer%20una%20consulta.'

export const navigation = [
  { id: 'areas', label: 'Áreas de práctica' },
  { id: 'estudio', label: 'El estudio' },
  { id: 'equipo', label: 'Equipo' },
  { id: 'tecnologia', label: 'Tecnología' },
  { id: 'contenidos', label: 'Preguntas' },
  { id: 'campus', label: 'Campus' },
]

export const generalTopic = 'Consulta general'
export const campusTopic = 'Campus Virtual'

// Los ejemplos para validar se muestran con el componente Draft.
export const areas = [
  {
    id: 'laboral',
    name: 'Derecho laboral',
    icon: BriefcaseBusiness,
    description: 'Asesoramiento en situaciones del ámbito laboral.',
    example: 'Me despidieron y quiero revisar la liquidación final.',
  },
  {
    id: 'civil',
    name: 'Derecho civil',
    icon: Scale,
    description: 'Orientación en consultas y conflictos de derecho civil.',
    example: 'Firmé un contrato de alquiler y tengo dudas sobre una cláusula.',
  },
  {
    id: 'penal',
    name: 'Derecho penal',
    icon: Landmark,
    description: 'Asesoramiento en asuntos del ámbito penal.',
    example: 'Recibí una citación y necesito entender de qué se trata.',
  },
  {
    id: 'ejecuciones',
    name: 'Ejecuciones',
    icon: ScrollText,
    description: 'Representación y gestión de procesos de ejecución.',
    example: 'Tengo un pagaré vencido y quiero consultar cómo cobrarlo.',
  },
  {
    id: 'consorcios',
    name: 'Administración de consorcios',
    icon: Building2,
    description: 'Administración y asesoramiento para consorcios.',
    example: 'En el edificio necesitamos revisar la liquidación de expensas.',
  },
]

export const principles = [
  ['Escucha activa', 'Nos tomamos el tiempo para comprender tu situación.'],
  ['Comunicación directa', 'Hablamos claro y a tiempo, sin vueltas.'],
  ['Acompañamiento', 'Te explicamos los pasos y estamos presentes durante el proceso.'],
]

export const workflow = [
  {
    id: 'relato',
    label: 'Consulta',
    text: '“Ayer me avisaron que el mes que viene cambia mi horario de trabajo. ¿Qué opciones tengo?”',
  },
  {
    id: 'organizacion',
    label: 'Organización',
    text: 'La IA identifica que la consulta es laboral. En el resumen distingue cuándo recibiste el aviso y cuándo cambiaría tu horario.',
  },
  {
    id: 'revision',
    label: 'Revisión',
    text: 'El equipo revisa el resumen y pregunta cómo te comunicaron el cambio y qué horario tenías acordado.',
  },
]

export const proposals = {
  inicio: '¿Qué información llevo a la primera consulta?',
  documentacion: 'Traé las fechas que recordás y las comunicaciones relacionadas con tu consulta. Si tenés dudas sobre qué documentos llevar, podemos revisarlo juntos.',
  campus: '¿A quién está dirigido el Campus Virtual?',
  formacion: 'El Campus ofrece talleres para quienes buscan entender cómo se aplica el derecho en situaciones cotidianas.',
}


