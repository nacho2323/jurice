import whatsappIcon from './assets/whatsapp-icon.png'
import { whatsappUrl } from './content'

export function WhatsAppButton() {
  return (
    <a
      className="whatsapp-floating"
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
    >
      <img src={whatsappIcon} alt="" width="1024" height="1024" />
    </a>
  )
}
