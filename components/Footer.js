import React from 'react';

const Footer = () => {
    return (
        <>
          <div className='bg-[#202221] text-white p-10'>
            
            <div className='flex flex-col gap-8 pr-69 fl'>
                <span className='border rounded-[15px] p-0.5 flex'>
                <input type="text" className='' placeholder='Enter Your Email Here'/>
                <button className='border rounded-[15px] p-3 ml-11.5'>Subscribe To Newsletter</button>
                </span>
                <p className='text-[24px]'>Signup and start enjoying the benifits today!</p>
                <button className='bg-[#7C5AC7] rounded-[20px]'>Sign Up To Lilypads</button>
            </div>
            
            <div className='fr'>

            </div>
            </div>  
        </>
    );
}

export default Footer;
