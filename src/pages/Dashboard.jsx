import React, { useEffect, useRef, useState } from 'react'
import Code_Editor from './Code_Editor'
import Terminal from './Terminal';
import axios from 'axios';

const Dash = () => {
    // Handling Dashboard Things here
    const options = ['Python', 'CPP', 'C', 'Java'];
    // UseState for Option Currently Selected
    const [selectedOption, setSelectedOption] = useState('Python')
    // UseState for Current Question Selected
    const [currentQuestionId, setCurrentQuestionId] = useState('');
    // About Current Question
    const [currentQuestion, setCurrentQuestion] = useState(null);


    // Handling Login Details
    const [participant, setParticipant] = useState(null);
    useEffect(() => {
        const participant_details = localStorage.getItem('participant');
        console.log(participant_details)
        if(participant_details)
            setParticipant(JSON.parse(participant_details));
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

                if (response.data.length > 0) {
                    setCurrentQuestionId(response.data[0].question_id);
                    setCurrentQuestion(response.data[0]);
                }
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

    return (
        <div className='flex justify-between h-screen w-full overflow-y-hidden overflow-x-auto'>
            <div className='w-1/2'>
                <div className='bg-neutral-900 text-white px-3 py-2'>
                    <div className='flex justify-between'>
                        <div>
                            IEEE CS
                        </div>
                        <div>
                            Time Left: 60:00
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
                        <div className='cursor-pointer'>
                            Run
                        </div>
                    </div>
                </div>
                <div className='h-full bg-neutral-900'>
                    <div className='text-xl text-neutral-50 p-5'>
                        {currentQuestion ? currentQuestion.title : "Question Loading"}
                    </div>
                </div>
            </div>
            <div className='w-1/2 flex flex-col'>
                <div className='h-3/4'>
                    <Code_Editor participant={participant} selectedLanguage={selectedOption} currentQuestion={currentQuestion} currentQuestionId={currentQuestionId} />
                </div>
                <div className='h-1/4'>
                    <Terminal />
                </div>
            </div>
        </div>
    )
}

export default Dash