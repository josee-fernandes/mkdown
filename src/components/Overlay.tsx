interface IOverlayProps {
  children: React.ReactNode
  onClick?: () => void
}

export const Overlay: React.FC<IOverlayProps> = ({ children, onClick }) => {
  return (
    <div
      className="fixed left-0 top-0 w-screen h-screen bg-black/50 z-10 backdrop-blur grid place-items-center"
      onClick={onClick}
    >
      {children}
    </div>
  )
}

Overlay.displayName = 'Overlay'
