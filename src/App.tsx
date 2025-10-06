import { useState, useEffect, useCallback, useMemo } from 'react'

import { marked } from 'marked'
import DOMPurify from 'dompurify'
import { v4 as uuidv4 } from 'uuid'

import { Toaster, toast } from 'sonner'
import { Book, Plus, Save } from 'lucide-react'

import { useMediaQuery } from './hooks/use-media-query'

import { ShadowMarkdown } from './components/ShadowMarkdown'
import { Divisor } from './components/Divisor'
import { DocumentList, NoDocumentSelectedFallback } from './components/Document'

import './index.css'

export const App: React.FC = () => {
  const isLg = useMediaQuery('lg')

  const [id, setId] = useState('')
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const [parsed, setParsed] = useState('')
  const [showDocs, setShowDocs] = useState(false)
  const divisorOrientation = useMemo(() => isLg ? 'vertical' : 'horizontal', [isLg])

  const updateParsed = useCallback(async () => {
    const _parsed = await marked.parse(text)
    const purified = DOMPurify.sanitize(_parsed)

    setParsed(purified)
  }, [text])

  const handleNew = () => {
    setId(uuidv4())
    setTitle('Novo documento')
    setText('# Novo documento')
  }

  const handleSave = () => {
    const body = {
      id,
      title,
      text,
    }

    const documents = localStorage.getItem('@mkdown-1.0.0:docs')

    if (documents) {
      let documentsArray = JSON.parse(documents) as IDocument[]

      const docExists = documentsArray.find((doc: IDocument) => doc.id === body.id)

      if (docExists) {
        documentsArray = documentsArray.map((doc: IDocument) => doc.id === body.id ? body : doc)
      } else {
        documentsArray.push(body)
        setId(body.id)
      }

      localStorage.setItem('@mkdown-1.0.0:docs', JSON.stringify(documentsArray))
    } else {
      localStorage.setItem('@mkdown-1.0.0:docs', JSON.stringify([body]))
      setId(body.id)
    }

    toast.success('Documento salvo com sucesso')
  }

  const handleShowDocs = () => {
    setShowDocs(oldShowDocs => !oldShowDocs)
  }

  const handleCloseDocumentList = () => {
    setShowDocs(false)
  }

  const handleSelectedDoc = (document: IDocument) => {
    setId(document.id)
    setTitle(document.title)
    setText(document.text)

    handleShowDocs()
  }

  useEffect(() => {
    updateParsed()
  }, [text, updateParsed])

  return (
    <div className="relative flex p-10 w-screen min-h-screen bg-white dark:bg-black">
      <Toaster richColors position="top-right" expand={true} />
      {showDocs && <DocumentList onSelectedDoc={handleSelectedDoc} onClose={handleCloseDocumentList} />}
      <div className="flex flex-col lg:flex-row w-full gap-10">
        <div className="flex flex-col gap-4 flex-1">
          <div className="flex gap-4 justify-between">
          <button
            className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg cursor-pointer transition-all flex items-center gap-1 font-semibold"
            onClick={handleShowDocs}
          >
            <Book className="size-4" />
            Lista de Documentos
          </button>
          <div className="flex gap-4">
            <button
              className="border-2 border-indigo-500 hover:border-indigo-600 text-indigo-500 hover:text-indigo-600 px-4 py-2 rounded-lg cursor-pointer transition-all flex items-center gap-1 font-semibold"
              onClick={handleNew}
            >
              <Plus className="size-4" />
              Novo Documento
            </button>
            <button
              className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg cursor-pointer transition-all flex items-center gap-1 font-semibold"
              onClick={handleSave}
            >
              <Save className="size-4" />
              Salvar
            </button>
          </div>
          </div>
          <label htmlFor="title" className="text-black dark:text-white">Título</label>
          <input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border-2 border-indigo-500 rounded-lg text-black dark:text-white overflow-x-hidden overflow-y-auto p-4"
          />
          <label htmlFor="text" className="text-black dark:text-white">Conteúdo</label>
          <textarea
            id="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="border-2 border-indigo-500 rounded-lg flex-1 text-black dark:text-white overflow-x-hidden overflow-y-auto p-4 min-h-96 resize-none"
          />
        </div>
        <Divisor orientation={divisorOrientation} />
        <div className="flex flex-col gap-4 flex-1">
          <h1 className="text-2xl font-bold text-black dark:text-white">Pré-visualização</h1>
          <div className="border-y-2 border-indigo-500 h-full overflow-x-hidden overflow-y-auto">
            {!id && <NoDocumentSelectedFallback />}
            <ShadowMarkdown html={parsed} />
          </div>
        </div>
      </div>
    </div>
  )
}

App.displayName = 'App'
