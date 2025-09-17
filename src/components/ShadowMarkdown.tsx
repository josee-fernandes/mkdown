import { useEffect, useRef } from "react"
import DOMPurify from "dompurify"

export const ShadowMarkdown = ({ html }: { html: string }) => {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!hostRef.current) return
    const host = hostRef.current
    if (!host.shadowRoot) host.attachShadow({ mode: 'open' })
    const root = host.shadowRoot

    // sanitize (dupla segurança)
    const safe = DOMPurify.sanitize(html)

    // conteúdo e estilos dentro do shadow root — isto NÃO será afetado pelo Tailwind
    root!.innerHTML = `
      <div style="color: white; width: 100%;">${safe}</div>
    `
  }, [html])

  return <div ref={hostRef} />
}