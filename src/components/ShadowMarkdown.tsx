import { useEffect, useRef } from 'react'

import DOMPurify from 'dompurify'

interface IShadowMarkdownProps {
  html: string
}

export const ShadowMarkdown: React.FC<IShadowMarkdownProps> = ({ html }) => {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!hostRef.current) return

    const host = hostRef.current

    if (!host.shadowRoot) host.attachShadow({ mode: 'open' })
      
    const root = host.shadowRoot

    const safe = DOMPurify.sanitize(html)

    root!.innerHTML = `
      <div style="color: white; width: 100%;">${safe}</div>
    `
  }, [html])

  return <div ref={hostRef} />
}

ShadowMarkdown.displayName = 'ShadowMarkdown'
