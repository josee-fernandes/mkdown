import { useState, useEffect, useCallback } from 'react'

const TAILWIND_BREAKPOINTS = {
  lg: '(min-width: 1024px)',
  md: '(min-width: 768px)',
  sm: '(min-width: 640px)',
  xs: '(min-width: 480px)',
  xxs: '(min-width: 320px)',
}

export const useMediaQuery = (breakpoint: keyof typeof TAILWIND_BREAKPOINTS) => {
  const [matches, setMatches] = useState(false)

  const handleResize = useCallback(() => {
    const media = window.matchMedia(TAILWIND_BREAKPOINTS[breakpoint])

    setMatches(media.matches)
  }, [breakpoint])

  useEffect(() => {
    handleResize()
  }, [handleResize])

  useEffect(() => {
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    } 
  }, [handleResize])

  return matches
}
