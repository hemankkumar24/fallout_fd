import React from 'react'
import { Editor } from '@monaco-editor/react'

const Code_Editor = () => {
  return (
    <div className='h-full w-full'>
      <Editor
        height="100%"
        width="100%"
        theme="vs-dark"
        language={'python'}
      />
    </div>
  )
}

export default Code_Editor