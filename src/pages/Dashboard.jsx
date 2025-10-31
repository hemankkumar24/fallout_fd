import React, { useEffect, useRef, useState } from 'react'
import Code_Editor from './Code_Editor'
import Terminal from './Terminal';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Dash = () => {
    // Handling Dashboard Things here
    const options = ['Python', 'CPP', 'C', 'Java'];
    // UseState for Option Currently Selected
    const [selectedOption, setSelectedOption] = useState('Python')
    // UseState for Current Question Selected
    const [currentQuestionId, setCurrentQuestionId] = useState('');
    // About Current Question
    const [currentQuestion, setCurrentQuestion] = useState(null);
    // Editor Ref to Execute Code
    const editorRef = useRef(null);
    // Input That Will be Fed While Executing Code
    const [input, setInput] = useState('');
    // Output After Executing Code
    const [output, setOutput] = useState('');

    const navigate = useNavigate('/');


    // Handling Login Details
    const [participant, setParticipant] = useState(null);
    useEffect(() => {
        const participant_details = localStorage.getItem('participant');
        console.log(participant_details)
        if(participant_details)
            setParticipant(JSON.parse(participant_details));
        else
            navig
    }, [])

    {/* Get Questions */}
    const [questions, setQuestions] = useState([]);
    useEffect(() => {
        const getQuestions = async () => {
            try
            {
                // this gets the question and sets it in the questions usestate
                const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/questions`)
                setQuestions(response.data)

                setCurrentQuestionId('')
                setCurrentQuestion('Choose a Question')
            }
            catch (error)
            {
                console.error("Error fetching questions:", error);
            }
        }

        getQuestions()
    }, [])

    // update current question when ID changes
    useEffect(() => {
        if (questions.length > 0 && currentQuestionId) {
        const q = questions.find(q => q.question_id === currentQuestionId);
        setCurrentQuestion(q);
        console.log("Selected question:", q);
        }
    }, [currentQuestionId, questions]);

    const handleRandomiser = () => {
        
    }

    return (
        <div className='flex justify-between h-screen w-full overflow-y-hidden overflow-x-auto'>
            <div className='w-1/2'>
                <div className='bg-neutral-900 text-white px-3 py-2'>
                    <div className='flex justify-between items-center'>
                        <div className='text-2xl'>
                            FALLOUT
                        </div>
                        <div className='flex gap-5 items-center'>
                            <div className='bg-green-700 border-2 border-green-800 text-white px-2 py-1 rounded text-xl
                            hover:bg-green-600 cursor-pointer'
                            onClick={handleRandomiser}>
                                Randomise
                            </div>
                            <div className='text-xl'>
                                Time Left: 60:00
                            </div>
                           
                        </div>
                    </div>
                </div>
                <div className='flex justify-between items-center p-3 bg-neutral-800'>
                    <div className='text-2xl text-neutral-50'>
                        {(participant) ? (<div>TEAM {participant.name}</div> ) :
                         (<div>TEAM Loading..</div>)
                        }
                    </div>
                    <div className='flex gap-3 text-neutral-50 items-center'>
                        <div>
                            {(participant) ? (<div>Score {participant.score}</div> ) :
                             (<div>Score Loading..</div>)
                            }
                        </div>
                        <div>
                            <select className='bg-neutral-800'
                            value={currentQuestionId}
                            onChange={(e) => 
                                {
                                const newId = Number(e.target.value); // on change get new id
                                setCurrentQuestionId(newId); // set in inside usestate
                                const currentQuestion = questions.find(q => q.question_id === newId); // get the current question information
                                setCurrentQuestion(currentQuestion); // set that question info
                            }}>
                                <option value="" disabled selected>
                                    Choose a Question
                                </option>
                                {/* Selection QUESTIONS idhar */}
                                {
                                    (
                                        questions && questions.length > 0) ? (
                                        questions.map((option, index) => (
                                            <option key={option.question_id}
                                            value={option.question_id}>
                                                Question {index + 1}
                                            </option>
                                        ))
                                    ):
                                    (
                                        <option>Loading</option>
                                    )
                                }
                            </select>
                        </div>
                        <select value={selectedOption} onChange={(e) => { setSelectedOption(e.target.value); }}
                            className='border-0 cursor-pointer p-1 bg-neutral-800 outline-0'> 
                            {/* Select Language Idhar */}
                            {

                                options.map((option, index) => ( 

                                    <option key={index} value={option}> 
                                        {option}
                                    </option>
                                ))
                            }
                        </select>
                        <div className='cursor-pointer' onClick=
                            {() => { editorRef.current.executeCode();} // ref used to execute code
                        }>
                            Run
                        </div>
                    </div>
                </div>
                <div className='h-full bg-neutral-900 text-neutral-50 p-5'>
                    <div className='text-xl '>
                        <div>
                            {currentQuestion ? currentQuestion.title : "Question Loading"}
                        </div>
                        <div className='text-neutral-200'>
                            <code>{
                            (currentQuestionId)?
                            (currentQuestion ? "Constraint: " + currentQuestion.constraint_text : "Question Constraint"):
                            ("Choose a Question")
                            }</code>
                        </div>
                    </div>
                    <div className='text-neutral-300 pt-5'>
                        Ensure that you only print the answer and nothing else, No extra input statements and no extra output statements.
                    </div>
                </div>
            </div>
            <div className='w-2/3 flex flex-col'>
                <div className='h-3/4'>
                    <Code_Editor participant={participant} selectedLanguage={selectedOption} currentQuestion={currentQuestion} currentQuestionId={currentQuestionId} questions={questions} ref={editorRef} 
                    input={input} output={output} setInput={setInput} setOutput={setOutput} />
                </div>
                <div className='h-1/4'>
                    <Terminal input={input} setInput={setInput} output={output} />
                </div>
            </div>
        </div>
    )
}

export default Dash