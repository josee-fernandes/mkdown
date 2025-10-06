import { useState, useEffect, useCallback } from 'react'

import { marked } from 'marked'
import DOMPurify from 'dompurify'
import { v4 as uuidv4 } from 'uuid'
import { Toaster, toast } from 'sonner'

import './index.css'
import { ShadowMarkdown } from './components/ShadowMarkdown'
import { Divisor } from './components/Divisor'

const str = `
- teste
- teste 2
  - teste 2.1
  - teste 2.2
  - teste 2.3
    - teste 2.3.1
- teste 3
`

// const renderer: Renderer = {
//   heading({ tokens, depth }) {
//     const text: string = this.parser.parseInline(tokens)
//     const escapedText: string = text.toLowerCase().replace(/[^\w]+/g, '-')
//     return `
//       <h${depth} class="text-2xl font-bold cursor-pointer mt-4">
//         <a name="${escapedText}" href="#${escapedText}">
//           <span class="header-link">🔗</span>
//           ${text}
//         </a>
//       </h${depth}>`
//   },
//   paragraph({ tokens }) {
//     const text: string = this.parser.parseInline(tokens)
//     return `<p class="text-base m-0">${text}</p>`
//   },
//   list(token: Tokens.List) {
//     const tag = token.ordered ? 'ol' : 'ul'
//     const items = (token.items || [])
//       .map((item) => this.listitem(item as Tokens.ListItem))
//       .join('')
//     return `<${tag} class="relative top-0 left-0 group group-first:ml-4 flex flex-col">${items}</${tag}>`
//   },
//   listitem(token: Tokens.ListItem) {
//     // const content = this.parser.parse(token.tokens || [])
//     const content = this.parser.parse(
//       token.tokens
//         .map(t => {
//           if (t.type === 'text') {
//             t.text = `➡️ ${t.text}`
//           }

//           // @ts-expect-error - TODO: fix since tokens can exist
//           if (t.tokens) {
//             // @ts-expect-error - TODO: fix since tokens can exist
//             t.tokens = t.tokens.map(t => {
//               if (t.type === 'text') {
//                 t.text = `➡️ ${t.text}`
//               }
//               return t
//             })
//           }

//           return t
//         })
//         .filter(t => t !== undefined)
//     )
//     return `<li class="text-base">${content}</li>`
//   },
//   code({ text }) {
//     return `<pre class="bg-gray-950 p-2 rounded-md">${text}</pre>`
//   },
// }

// marked.use({ renderer })

interface Doc {
  id: string
  title: string
  text: string
}

export const App = () => {
  const [id, setId] = useState('')
  const [title, setTitle] = useState('')
  const [text, setText] = useState(str)
  const [parsed, setParsed] = useState('')
  const [docs, setDocs] = useState<Doc[]>([])
  const [showDocs, setShowDocs] = useState(true)

  const updateParsed = useCallback(async () => {
    const _parsed = await marked.parse(text)
    const purified = DOMPurify.sanitize(_parsed)

    setParsed(purified)
  }, [text])

  const handleNew = () => {
    setId(uuidv4())
    setTitle('')
    setText('')
  }

  const handleSave = () => {
    const body = {
      id,
      title,
      text,
    }

    const docs = localStorage.getItem('@mkdown-1.0.0:docs')

    if (docs) {
      let docsArray = JSON.parse(docs) as Doc[]

      const docExists = docsArray.find((doc: Doc) => doc.id === body.id)

      if (docExists) {
        docsArray = docsArray.map((doc: Doc) => doc.id === body.id ? body : doc)
      } else {
        docsArray.push(body)
        setId(body.id)
      }

      localStorage.setItem('@mkdown-1.0.0:docs', JSON.stringify(docsArray))
    } else {
      localStorage.setItem('@mkdown-1.0.0:docs', JSON.stringify([body]))
      setId(body.id)
    }

    handleLoadDocs()

    toast.success('Documento salvo com sucesso')
  }

  const handleShowDocs = () => {
    setShowDocs(oldShowDocs => !oldShowDocs)
  }

  const handleLoadDocs = () => {
    const docs = localStorage.getItem('@mkdown-1.0.0:docs')

    if (docs) {
      const docsArray = JSON.parse(docs) as Doc[]
      
      setDocs(docsArray)
    }
  }

  const handleLoadDoc = ({ id, title, text }: Doc) => {
    setId(id)
    setTitle(title)
    setText(text)

    handleShowDocs()
  }

  const handleCloseDocs = () => {
    setShowDocs(false)
  }

  useEffect(() => {
    updateParsed()
  }, [text, updateParsed])

  useEffect(() => {
    handleLoadDocs()
  }, [])

  return (
    <div className="relative flex p-10 w-screen h-screen bg-white dark:bg-black">
      <Toaster richColors position="top-right" expand={true} />
      {showDocs && (
        <div
          className="fixed left-0 top-0 w-screen h-screen bg-black/50 z-10 backdrop-blur grid place-items-center"
          onClick={handleCloseDocs}
        >
          <div className="dark:bg-zinc-950 dark:border-zinc-800 border py-4 px-8 rounded-lg max-w-lg w-[90%]">
            <header className="flex justify-between">
              <h3 className="dark:text-white text-lg font-bold">Documentos</h3>
              <div>
                <button
                  className="bg-rose-500 hover:bg-rose-700 dark:text-white p-1 cursor-pointer rounded-lg transition-all"
                  onClick={handleCloseDocs}>
                  Close
                </button>
              </div>
            </header>
            <div className="mt-4">
              <ul className="flex flex-col gap-2">
              {docs.map((doc) => (
                  <li key={doc.id} role="button" className="bg-zinc-900 hover:bg-violet-500 text-white px-4 py-2 rounded cursor-pointer transition-all" onClick={() => handleLoadDoc({ id: doc.id, title: doc.title, text: doc.text })}>
                    {doc.title}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
      <div className="flex w-full gap-10">
        <div className="flex flex-col gap-4 flex-1">
          <div className="flex gap-4 justify-between">
          <button className="bg-violet-500 hover:bg-violet-600 text-white px-4 py-2 rounded cursor-pointer transition-all" onClick={handleShowDocs}>
              Documentos
            </button>
            <div className="flex gap-4">
              <button className="bg-violet-500 hover:bg-violet-600 text-white px-4 py-2 rounded cursor-pointer transition-all" onClick={handleNew}>
                Novo
              </button>
              <button className="bg-violet-500 hover:bg-violet-600 text-white px-4 py-2 rounded cursor-pointer transition-all" onClick={handleSave}>
                Salvar
              </button>
            </div>
          </div>
          <label htmlFor="title" className="text-black dark:text-white">Título</label>
          <input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border-2 border-violet-500 rounded text-black dark:text-white overflow-x-hidden overflow-y-auto p-4"
          />
          <label htmlFor="text" className="text-black dark:text-white">Conteúdo</label>
          <textarea
            id="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="border-2 border-violet-500 rounded flex-1 text-black dark:text-white overflow-x-hidden overflow-y-auto p-4"
          />
        </div>
        <Divisor />
        <div className="flex flex-col gap-4 flex-1">
          <h1 className="text-2xl font-bold text-black dark:text-white">Pré-visualização</h1>
          <div className="border-y-2 border-violet-500 h-full overflow-x-hidden overflow-y-auto">
            <ShadowMarkdown html={parsed} />
          </div>
        </div>
      </div>
    </div>
  )
}
