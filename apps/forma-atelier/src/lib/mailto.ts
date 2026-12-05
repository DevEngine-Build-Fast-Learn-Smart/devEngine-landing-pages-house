export interface ConsultationRequest {
  name: string
  email: string
  service: string
  location: string
  timeline: string
  message: string
}

/**
 * Build a mailto: URL with a structured subject and body.
 * This page is static — nothing is sent from the browser. The visitor's
 * own email app opens with the message ready to review and send.
 */
export function buildConsultationMailto(to: string, request: ConsultationRequest): string {
  const subject = `Private consultation — ${request.service || 'New project'}`
  const lines = [`Name: ${request.name}`, `Email: ${request.email}`, `Service: ${request.service || 'Not specified'}`]
  if (request.location) lines.push(`Project location: ${request.location}`)
  if (request.timeline) lines.push(`Timeline: ${request.timeline}`)
  lines.push('', request.message)

  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
}
