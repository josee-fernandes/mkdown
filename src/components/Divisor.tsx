interface IDivisorProps {
  orientation?: 'vertical' | 'horizontal'
}

export const Divisor: React.FC<IDivisorProps> = ({ orientation = 'horizontal' }) => {
  if (orientation === 'vertical') {
    return <div className="w-[1px] h-full bg-gray-300 dark:bg-zinc-950" />
  }

  return <div className="w-full h-[1px] bg-gray-300 dark:bg-zinc-950" />
}

Divisor.displayName = 'Divisor'
