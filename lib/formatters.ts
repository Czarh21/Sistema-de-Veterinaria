import { format, formatDistanceToNow, differenceInYears, differenceInMonths, parseISO, isValid } from "date-fns"
import { es } from "date-fns/locale"

/**
 * Formatea una fecha al formato largo en español
 */
export function formatDate(date: string | Date, formatStr: string = "d 'de' MMMM, yyyy"): string {
  const parsedDate = typeof date === "string" ? parseISO(date) : date
  if (!isValid(parsedDate)) return "Fecha inválida"
  return format(parsedDate, formatStr, { locale: es })
}

/**
 * Formatea una fecha corta
 */
export function formatShortDate(date: string | Date): string {
  return formatDate(date, "dd/MM/yyyy")
}

/**
 * Formatea fecha y hora
 */
export function formatDateTime(date: string | Date): string {
  return formatDate(date, "d 'de' MMMM, yyyy 'a las' HH:mm")
}

/**
 * Formatea tiempo relativo (hace X minutos, etc.)
 */
export function formatRelativeTime(date: string | Date): string {
  const parsedDate = typeof date === "string" ? parseISO(date) : date
  if (!isValid(parsedDate)) return "Fecha inválida"
  return formatDistanceToNow(parsedDate, { addSuffix: true, locale: es })
}

/**
 * Calcula la edad a partir de la fecha de nacimiento
 */
export function calculateAge(birthDate: string | Date): string {
  const parsedDate = typeof birthDate === "string" ? parseISO(birthDate) : birthDate
  if (!isValid(parsedDate)) return "Edad desconocida"
  
  const now = new Date()
  const years = differenceInYears(now, parsedDate)
  
  if (years === 0) {
    const months = differenceInMonths(now, parsedDate)
    return `${months} ${months === 1 ? "mes" : "meses"}`
  }
  
  return `${years} ${years === 1 ? "año" : "años"}`
}

/**
 * Formatea un número de teléfono
 */
export function formatPhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, "")
  if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`
  }
  return phone
}

/**
 * Formatea un peso en kg
 */
export function formatWeight(weight: number): string {
  return `${weight.toFixed(1)} kg`
}

/**
 * Formatea moneda (MXN)
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
  }).format(amount)
}

/**
 * Trunca texto con ellipsis
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).trim() + "..."
}

/**
 * Genera iniciales de un nombre
 */
export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

/**
 * Genera un ID único
 */
export function generateId(prefix: string = ""): string {
  const timestamp = Date.now().toString(36)
  const randomStr = Math.random().toString(36).substring(2, 8)
  return prefix ? `${prefix}-${timestamp}${randomStr}` : `${timestamp}${randomStr}`
}
