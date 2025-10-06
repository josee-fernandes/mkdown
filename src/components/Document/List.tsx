import { useState, useEffect, useCallback } from 'react'

import { Overlay } from '../Overlay'

import { X } from 'lucide-react'

interface IDocumentListProps {
  onSelectedDoc: (doc: IDocument) => void
  onClose: () => void
}

export const DocumentList: React.FC<IDocumentListProps> = ({ onSelectedDoc, onClose }) => {
  const [documents, setDocuments] = useState<IDocument[]>([])

  const handleLoadDocs = () => {
    const documents = localStorage.getItem('@mkdown-1.0.0:docs')

    if (documents) {
      const documentsArray = JSON.parse(documents) as IDocument[]
      
      setDocuments(documentsArray)
    }
  }

  const handleCloseDocs = useCallback(() => {
    onClose()
  }, [onClose])

  const handleSelectedDocument = (document: IDocument) => {
    onSelectedDoc(document)

    handleCloseDocs()
  }

  useEffect(() => {
    handleLoadDocs()
  }, [])
  

  return (
    <Overlay onClick={handleCloseDocs}>
      <div className="z-10 dark:bg-zinc-950 dark:border-zinc-800 border py-4 px-8 rounded-lg max-w-lg w-[90%]">
        <header className="flex justify-between">
          <h3 className="dark:text-white text-lg font-bold">Documentos</h3>
          <div>
            <button
              className="bg-rose-500 hover:bg-rose-700 dark:text-white p-1 cursor-pointer rounded-lg transition-all"
              onClick={handleCloseDocs}>
              <X className="size-4" />
            </button>
          </div>
        </header>
        <div className="mt-4">
          <ul className="flex flex-col gap-2">
          {documents.map((document) => (
              <li
                key={document.id}
                role="button"
                className="bg-zinc-900 hover:bg-violet-500 text-white px-4 py-2 rounded cursor-pointer transition-all"
                onClick={() => handleSelectedDocument(document)}
              >
                {document.title}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Overlay>
  )
}

DocumentList.displayName = 'DocumentList'
