import React, { useEffect, useRef, useState } from 'react'
import Code_Editor from './Code_Editor'
import Terminal from './Terminal';

const Dash = () => {
    {/* Handling Dashboard Things here */ }
    const options = ['Python', 'CPP', 'C', 'Java'];
    // UseState for Option Currently Selected
    const [selectedOption, setSelectedOption] = useState('Python')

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
                        TEAM NAME
                    </div>
                    <div className='flex gap-3 text-neutral-50 items-center'>
                        <div>
                            Score 0
                        </div>
                        <div>
                            <select className='bg-neutral-800'>
                                Option To Select
                            </select>
                        </div>
                        <select value={selectedOption} onChange={(e) => { setSelectedOption(e.target.value); }}
                            className='border-0 cursor-pointer p-1 bg-neutral-800 outline-0'> {
                                /* Select Language Idhar */}
                            {
                                options.map((option, index) => ( // idhar mapping all the options
                                    <option key={index} value={option}> {/* THIS IS FOR LANGUAGE */}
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
                        question_something_here
                    </div>
                </div>
            </div>
            <div className='w-1/2 flex flex-col'>
                <div className='h-3/4'>
                    <Code_Editor />
                </div>
                <div className='h-1/4'>
                    <Terminal />
                </div>
            </div>
        </div>
    )
}

export default Dash