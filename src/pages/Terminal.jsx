import React from 'react'

const Terminal = ({ input, setInput, output }) => {
  
  return (
    <div className='flex h-full w-full border-t border-neutral-500'>
      <div className='bg-neutral-800 h-full w-1/2 border-r-2 border-neutral-500 flex flex-col'>
      {/* INPUT BOX  */}
        <div className='bg-neutral-700 text-white p-2'>
          INPUT:
        </div>
        <textarea className='flex-1 w-full h-full outline-none text-white p-2 bg-neutral-800 resize-none' placeholder='Type your input here'
        value={input} onChange={(e) => {setInput(e.target.value);}}> 
          
        </textarea>
      </div>
      <div className='bg-neutral-800 h-full w-1/2 flex flex-col'>
      {/* OUTPUT BOX  */}
        <div className='bg-neutral-700 text-white p-2'>
          OUTPUT:
        </div>
        <div className='flex-1 text-white h-full p-2 wrap-break-word overflow-y-auto'>
          {
            (output) ?
            (output) :
            (<div className='text-neutral-400'>Output Will Show Here</div>)
          }
        </div>  
      </div>
    </div>
  )
}

export default Terminal