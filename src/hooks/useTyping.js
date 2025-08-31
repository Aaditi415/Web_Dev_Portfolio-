import { useState, useEffect } from 'react';

export function useTyping(texts = [], speed = 80, pause = 1200) {
  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [blink, setBlink] = useState(true)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (subIndex === texts[index].length) {
        setIsDeleting(true)
        setTimeout(() => {}, pause)
      }

      if (!isDeleting) setSubIndex(prev => prev + 1)
      else if (subIndex === 0) {
        setIsDeleting(false)
        setIndex(prev => (prev + 1) % texts.length)
      } else setSubIndex(prev => prev - 1)
    }, isDeleting ? speed / 2 : speed)

    return () => clearTimeout(timeout)
  }, [subIndex, index, isDeleting, texts, speed, pause])

  useEffect(() => {
    const t = setInterval(() => setBlink(b => !b), 500)
    return () => clearInterval(t)
  }, [])

  return { text: texts[index].slice(0, subIndex), blink }
}
