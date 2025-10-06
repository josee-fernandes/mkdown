import { BadgeAlert } from "lucide-react"

export const NoDocumentSelectedFallback: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col gap-2 items-center justify-center">
      <BadgeAlert className="size-10 dark:text-zinc-400 text-zinc-600" />
      <p className="text-xl font-bold text-zinc-600 dark:text-zinc-400">Nenhum documento selecionado</p>
    </div>
  )
}

NoDocumentSelectedFallback.displayName = 'NoDocumentSelectedFallback'
