import React, { useEffect, useRef } from 'react'
import { Editor } from '@monaco-editor/react'
import axios from 'axios';
import { useImperativeHandle } from 'react';
// participant : details of the participant
// selectedLanguage : details of the selected language
// currentQuestion : the current question details
// currentQuestionId : the id of the current question required for piston api test case
// questions : to send to the backend to crosscheck the test_case appropriately
const Code_Editor = ({ participant, selectedLanguage, currentQuestion, currentQuestionId, questions, ref, input, setInput, setOutput }) => {
  // ref for the main monaco editor
  const editorRef = useRef(null) 
  // to track previous question
  const prevQuestionIdRef = useRef(null);
  // to track version list for code execution 
  const version_list = { 'python': '3.10.0', 'java': '15.0.2', 'c': '10.2.0', 'cpp': '10.2.0' }
  // to track version suffix for code execution
  const options_suffix = { 'python': 'py', 'java': 'java', 'c': 'c', 'cpp': 'cpp' }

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

    // clear input and output when the question is changed
    setInput('');
    setOutput('');

    if (currentQuestion) {
      savePreviousCode();
    }
  }, [currentQuestion, participant?.id])
  // LOADING AND SAVING CODE ENDS HERE ---------------------

  const executeCode = async () => {
  try {

    const currentCode = editorRef.current.getValue() 

      const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/execute`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          selectedLanguage, // to get the current language for piston api
          version_list, // to get the current version for piston api
          options_suffix, // the suffix required by piston api 
          currentCode, // the current code written in the terminal
          questions, // to get its appropriate test case
          currentQuestionId, // to find the test case using the id
          input // the input to send
        })
      });

      const data = await response.json();

      if (!data || !data.run) {
        console.error("Unexpected API response:", data);
        // recieve_error("Unexpected response from backend. Please try again.");
        return;
      }

      if (data.run.stderr && data.run.stderr.trim() !== "") {
        setOutput(data.run.stderr)
      } else {
        setOutput(data.run.stdout)
      }
    }

    catch (err)
    {
      console.error("Execution error:", err);
      // recieve_error("Server error — please wait and try again.");
      // recieve_output("");
    }
  };

  useImperativeHandle(ref, () => ({
    executeCode
  }))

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