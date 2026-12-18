import { useLayoutEffect, useRef, useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Copy,
  LockKeyhole,
  X,
} from 'lucide-react'
import { areas, campusTopic, generalTopic, mapUrl } from './content'
import { Draft } from './Draft'
import './consultation.css'

type ConsultationProps = {
  open: boolean
  initialTopic: string
  onOpenChange: (open: boolean) => void
}

const topics = [...areas.map((area) => area.name), generalTopic]

export function Consultation({ open, initialTopic, onOpenChange }: ConsultationProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="consult-overlay">
          <ConsultationPanel initialTopic={initialTopic} />
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

function ConsultationPanel({ initialTopic }: { initialTopic: string }) {
  const [step, setStep] = useState<1 | 2 | 3>(initialTopic ? 2 : 1)
  const [topic, setTopic] = useState(initialTopic)
  const [context, setContext] = useState('')
  const [question, setQuestion] = useState('')
  const [invalid, setInvalid] = useState(false)
  const [confirmClose, setConfirmClose] = useState(false)
  const [copiedText, setCopiedText] = useState('')
  const title = useRef<HTMLHeadingElement>(null)
  const trigger = useRef<HTMLElement | null>(null)
  const options = initialTopic && !topics.includes(initialTopic) ? [...topics, initialTopic] : topics
  const isCampus = topic === campusTopic
  const selectedArea = areas.find((area) => area.name === topic)
  const heading = ['¿Sobre qué querés consultar?', topic, 'Resumen de tu consulta'][step - 1]
  const summary = [
    `Tema: ${topic}`,
    context.trim() && `${isCampus ? 'Interés' : 'Situación'}: ${context.trim()}`,
    question.trim() && `Consulta: ${question.trim()}`,
  ]
    .filter(Boolean)
    .join('\n\n')
  const hasDetails = Boolean(context.trim() || question.trim())
  const unsaved = hasDetails && copiedText !== summary

  useLayoutEffect(() => {
    if (trigger.current) title.current?.focus()
  }, [step, confirmClose])

  return (
    <Dialog.Content
      className="consult-panel"
      onFocusCapture={(event) => {
        // Al ciclar el foco en el diálogo, Radix puede dejar el control fuera de la vista.
        if (event.target.matches(':focus-visible')) {
          event.target.scrollIntoView({ behavior: 'instant', block: 'nearest' })
        }
      }}
      onOpenAutoFocus={(event) => {
        event.preventDefault()
        if (document.activeElement instanceof HTMLElement) trigger.current = document.activeElement
        title.current?.focus()
      }}
      onCloseAutoFocus={(event) => {
        event.preventDefault()
        trigger.current?.focus({ preventScroll: true })
      }}
      onPointerDownOutside={(event) => {
        if (unsaved) event.preventDefault()
      }}
      onEscapeKeyDown={(event) => {
        if (!unsaved) return
        event.preventDefault()
        setConfirmClose(!confirmClose)
      }}
    >
      <div className="consult-head">
        <Dialog.Title className="consult-title" ref={title} tabIndex={-1}>
          {confirmClose ? '¿Descartar tu consulta?' : heading}
        </Dialog.Title>
        {!confirmClose && (
          <Dialog.Close
            className="consult-close"
            aria-label="Cerrar consulta"
            onClick={(event) => {
              if (!unsaved) return
              event.preventDefault()
              setConfirmClose(true)
            }}
          >
            <X size={23} aria-hidden="true" />
          </Dialog.Close>
        )}
      </div>
      {confirmClose ? (
        <>
          <Dialog.Description className="consult-privacy">
            Al cerrar se borra lo que escribiste. Si querés conservarlo, guardá una copia antes de salir.
          </Dialog.Description>
          <div className="consult-actions discard-actions">
            <button className="consult-primary" onClick={() => setConfirmClose(false)}>
              Seguir con la consulta
            </button>
            <Dialog.Close className="consult-back">Descartar</Dialog.Close>
          </div>
        </>
      ) : (
        <>
          <div className="consult-progress">
            Paso {step} de 3
            <span aria-hidden="true">
              <span style={{ transform: `scaleX(${step / 3})` }} />
            </span>
          </div>

          {step === 1 && (
            <div className="consult-topics">
              {options.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={option === generalTopic ? 'consult-general' : undefined}
                  onClick={() => {
                    setInvalid(false)
                    setTopic(option)
                    setStep(2)
                  }}
                >
                  {option === generalTopic ? 'No sé qué área elegir' : option}
                  <ChevronRight size={19} aria-hidden="true" />
                </button>
              ))}
            </div>
          )}

          {step === 2 && (
            <form
              className="consult-form"
              onSubmit={(event) => {
                event.preventDefault()
                if (!hasDetails) {
                  setInvalid(true)
                  event.currentTarget.querySelector('textarea')?.focus()
                  return
                }
                setStep(3)
              }}
              onChange={() => setInvalid(false)}
            >
              <p id="consult-instruction" className="consult-instruction">
                Completá al menos un campo. Evitá incluir nombres, DNI o datos sensibles.
              </p>
              {selectedArea && (
                <details className="consult-example">
                  <summary>Ver ejemplo de consulta</summary>
                  <p>
                    <Draft id={selectedArea.id}>“{selectedArea.example}”</Draft>
                  </p>
                </details>
              )}
              <label>
                <span>{isCampus ? '¿Qué te interesa estudiar?' : '¿Qué pasó?'}</span>
                <textarea
                  name="situacion"
                  aria-describedby={invalid ? 'consult-error' : 'consult-instruction'}
                  aria-invalid={invalid}
                  autoComplete="off"
                  spellCheck={false}
                  rows={3}
                  value={context}
                  onChange={(event) => setContext(event.target.value)}
                />
              </label>
              <label>
                <span>¿Qué querés saber?</span>
                <textarea
                  name="pregunta"
                  aria-describedby={invalid ? 'consult-error' : 'consult-instruction'}
                  aria-invalid={invalid}
                  autoComplete="off"
                  spellCheck={false}
                  rows={2}
                  value={question}
                  onChange={(event) => setQuestion(event.target.value)}
                />
              </label>
              {invalid && (
                <p className="consult-instruction" role="alert" id="consult-error">
                  Escribí una situación o una pregunta para armar el resumen.
                </p>
              )}
              <div className="consult-actions">
                <button type="button" className="consult-back" onClick={() => setStep(1)}>
                  <ArrowLeft size={18} aria-hidden="true" /> Volver
                </button>
                <button type="submit" className="consult-primary">
                  Ver resumen <ArrowRight size={18} aria-hidden="true" />
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            <Summary text={summary} onEdit={() => setStep(2)} onCopy={() => setCopiedText(summary)} />
          )}

          <Dialog.Description className="consult-privacy">
            <LockKeyhole size={17} aria-hidden="true" />
            {step === 3
              ? 'Guardá el resumen en tus notas. La consulta no se envió al estudio.'
              : 'Prepará un resumen para copiar. No se envía al estudio y se borra al cerrar.'}
          </Dialog.Description>
        </>
      )}
    </Dialog.Content>
  )
}

function Summary({ text, onEdit, onCopy }: { text: string; onEdit: () => void; onCopy: () => void }) {
  const field = useRef<HTMLTextAreaElement>(null)
  const [status, setStatus] = useState<'idle' | 'copied' | 'manual'>('idle')

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(text)
      onCopy()
      setStatus('copied')
    } catch {
      field.current?.focus()
      field.current?.select()
      setStatus('manual')
    }
  }

  return (
    <div className="consult-summary">
      <textarea
        ref={field}
        name="resumen"
        aria-label="Texto del resumen"
        autoComplete="off"
        readOnly
        rows={6}
        value={text}
      />
      <div className="consult-actions">
        <button type="button" className="consult-back" onClick={onEdit}>
          <ArrowLeft size={18} aria-hidden="true" /> Editar
        </button>
        <button type="button" className="consult-primary" onClick={copySummary} aria-live="polite">
          {status === 'copied' ? (
            <>
              <Check size={18} aria-hidden="true" /> Copiado
            </>
          ) : (
            <>
              <Copy size={18} aria-hidden="true" /> Copiar resumen
            </>
          )}
        </button>
      </div>
      <div role="status">
        {status === 'manual' &&
          'No se pudo copiar automáticamente. Usá la opción Copiar sobre el texto seleccionado.'}
      </div>
      <a className="consult-map" href={mapUrl} target="_blank" rel="noreferrer">
        Ver ubicación en Google Maps <ArrowUpRight size={18} aria-hidden="true" />
      </a>
    </div>
  )
}
