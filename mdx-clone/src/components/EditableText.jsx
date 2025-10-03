import { useState, useRef, useEffect } from 'react'

const EditableText = ({ 
  initialText, 
  className = '', 
  tag = 'span',
  placeholder = 'Click to edit...'
}) => {
  const [text, setText] = useState(initialText)
  const [isEditing, setIsEditing] = useState(false)
  const [originalText, setOriginalText] = useState(initialText)
  const elementRef = useRef(null)

  useEffect(() => {
    if (isEditing && elementRef.current) {
      elementRef.current.focus()
      // Select all text when starting to edit
      const range = document.createRange()
      range.selectNodeContents(elementRef.current)
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
    }
  }, [isEditing])

  const handleClick = (e) => {
    e.stopPropagation()
    if (!isEditing) {
      setOriginalText(text)
      setIsEditing(true)
    }
  }

  const handleBlur = () => {
    setIsEditing(false)
    const newText = elementRef.current?.textContent?.trim() || ''
    if (newText) {
      setText(newText)
    } else {
      setText(originalText)
      if (elementRef.current) {
        elementRef.current.textContent = originalText
      }
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      elementRef.current?.blur()
    }
    if (e.key === 'Escape') {
      if (elementRef.current) {
        elementRef.current.textContent = originalText
      }
      setText(originalText)
      elementRef.current?.blur()
    }
  }

  const handleInput = () => {
    const newText = elementRef.current?.textContent || ''
    setText(newText)
  }

  const Tag = tag

  return (
    <Tag
      ref={elementRef}
      className={`editable ${className} ${isEditing ? 'editing' : ''}`}
      contentEditable={isEditing}
      suppressContentEditableWarning={true}
      onClick={handleClick}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      onInput={handleInput}
      data-placeholder={placeholder}
      title={isEditing ? 'Press Enter to save, Escape to cancel' : 'Click to edit'}
      style={{
        minWidth: text ? 'auto' : '100px',
        display: 'inline-block'
      }}
    >
      {text}
    </Tag>
  )
}

export default EditableText