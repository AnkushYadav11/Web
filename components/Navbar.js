import React from 'react';
import Image from 'next/image';
import Logo from '@/public/logo.svg';
import '@/components/style.css';
const Navbar = () => {
    return (
        <>
            <div className='flex pl-[50px] pr-[50px] absolute sm:'>
                <div className='flex gap-10 pt-[30px] [&>*]:hover:text-[#7C5AC7]'>
                    <Image height={54} width={90} src={Logo} alt='logo'/>
                    <div className="relative group inline-block cursor-pointer">
                        <span className='fonts'>Home</span>
                        <span className="absolute left-1/2 -bottom-2 -translate-x-1/2 w-2 h-2 bg-[#7C5AC7] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    </div>
                    <div className="relative group inline-block cursor-pointer">
                        <span className='fonts'>Network</span>
                        <span className="absolute left-1/2 -bottom-2 -translate-x-1/2 w-2 h-2 bg-[#7C5AC7] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    </div>
                    <div className="relative group inline-block cursor-pointer">
                        <span className='fonts'>Product</span>
                        <span className="absolute left-1/2 -bottom-2 -translate-x-1/2 w-2 h-2 bg-[#7C5AC7] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    </div>
                    <div className="relative group inline-block cursor-pointer">
                        <span className='fonts'>Technology</span>
                        <span className="absolute left-1/2 -bottom-2 -translate-x-1/2 w-2 h-2 bg-[#7C5AC7] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    </div>
                    <div className="relative group inline-block cursor-pointer">
                        <span className='fonts'>Our Story</span>
                        <span className="absolute left-1/2 -bottom-2 -translate-x-1/2 w-2 h-2 bg-[#7C5AC7] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    </div>
                    <div className="relative group inline-block cursor-pointer">
                        <span className='fonts'>Knowledge Center</span>
                        <span className="absolute left-1/2 -bottom-2 -translate-x-1/2 w-2 h-2 bg-[#7C5AC7] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    </div>
                </div>

                <div className='flex gap-[10px] items-center ml-75'>
                    <button className='pt-[20px] pr-[40px] pb-[20px] pl-[40px] border-[1.5px] rounded-[20px] bg-[#7C5AC7] text-white hover:text-black hover:bg-white border-1 hover:border-none fonts'>Contact Us</button>
                    <button className='pt-[20px] pr-[40px] pb-[20px] pl-[40px] border-[1.5px] rounded-[20px] text-[#7C5AC7] bg-white fonts hover:bg-[#7C5AC7] hover:text-white'>Log In</button>
                </div>
            </div>
        </>
    );
}

export default Navbar;
