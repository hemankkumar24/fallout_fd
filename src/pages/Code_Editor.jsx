import React, { useEffect, useRef } from 'react'
import { Editor } from '@monaco-editor/react'
import axios from 'axios';

const Code_Editor = ({ participant, selectedLanguage, currentQuestion, currentQuestionId }) => {
  // ref for the main monaco editor
  const editorRef = useRef(null) 
  // to track previous question
  const prevQuestionIdRef = useRef(null); 

  // useRef to get the current code
  const handleEditorMount = (editor, monaco) => {
    editorRef.current = editor
  }

  useEffect(() => {

    // save the previous code on currentQuestion change
    // will also trigger this for submit button
    const savePreviousCode = async () =>
    {
      const prevId = prevQuestionIdRef.current;
      const currentId = currentQuestionId;

      if (prevId && editorRef.current && participant) {
        const code = editorRef.current.getValue();

        // save code on question change
        try {
          await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/save_code`, {
            participant_id: participant.id, 
            question_id: prevId,
            code_submitted: code,
            language: selectedLanguage.toLowerCase(),
            is_replaced: false,
          });
        } catch (error) {
          console.error("Error saving code:", error);
        }
      }
      prevQuestionIdRef.current = currentId;

      // load previously saved code on question change
      if (currentId && participant) {
        try {
          const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/get_code`, {
            params: {
              participant_id: participant.id,
              question_id: currentId,
            },
          });

          const savedCode = res.data?.code || '';
          if (editorRef.current) {
            editorRef.current.setValue(savedCode);
          }
        } catch (error) {
          console.error("Error loading saved code:", error);
        }
      }
    }

    if (currentQuestion) {
      savePreviousCode();
    }
  }, [currentQuestion])

  return (
    <div className='h-full w-full'>
      <Editor
        height="100%"
        width="100%"
        theme="vs-dark"
        language={selectedLanguage.toLowerCase()}
        onMount={handleEditorMount}
      />
    </div>
  )
}

export default Code_Editor