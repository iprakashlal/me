'use client'

import { useState, useEffect } from 'react'

export function CommentBox() {
  const [isOpen, setIsOpen] = useState(false)
  const [heroFilter, setHeroFilter] = useState('none')

  useEffect(() => {
    // Initialize commentbox.io
    const script = document.createElement('script')
    script.src = 'https://unpkg.com/commentbox.io/dist/commentBox.min.js'
    script.async = true
    script.onload = () => {
      // @ts-ignore
      if (window.commentBox) {
        // @ts-ignore
        window.commentBox('5650207056330752-proj')
      }
    }
    document.body.appendChild(script)
  }, [])

  const toggleCommentBox = () => {
    setIsOpen(!isOpen)
    if (!isOpen) {
      setHeroFilter('greyscale(100%)')
    } else {
      setHeroFilter('none')
    }
  }

  useEffect(() => {
    const heroSection = document.querySelector('.hero-section')
    if (heroSection) {
      ;(heroSection as HTMLElement).style.filter = heroFilter
    }
  }, [heroFilter])

  return (
    <>
      <div className="commentbox"></div>
      <div 
        className="comment-btn"
        onClick={toggleCommentBox}
      >
        {isOpen ? 'Back' : 'Comment'}
      </div>
    </>
  )
}
