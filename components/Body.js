import React from 'react';
import Image from 'next/image';
import Phone_1 from '@/public/phone1.svg';
import Phone_2 from '@/public/phone2.svg';
import Arrow from '@/public/arrow.svg';
import Welcomeline from '@/public/welcomeline.svg';
import './style.css';

const Body = () => {
    return (
        <>
            <div className='flex'>

                {/* Welcome side */}
                <div className='grow pt-[150px] pl-[75px]'>
                    <p className='flex gap-2 text-[#9E2349] fonts'><span className='pt-2'><Image width={20} height={10} src={Welcomeline} alt='welcomeline' /></span>Welcome to the</p>
                    <div className='w-[570px] h-[276px]'>
                        <p className='text-[71px] leading-snug font-serif text-[ #2F3130]'>Unprecedented Era of <span className='text-[#9E2349]'>Real Estate Investing</span></p>
                        <p className='text-[16px] w-[580px] opacity-50 h-[52px] fonts'>Lilypads uses sophisticated technologies for data-driven decisions
                            in investing, managing and funding commercial real estate assets</p>
                    </div>
                    <button className='flex text-[white] font-Lexend border bg-[#7D59C3] rounded-xl pt-[10px] pb-[10px] pl-[20px] pr-[20px] mt-25 fonts hover:bg-white hover:text-[#7C5AC7] shadow'>Start Investing Now <span className='pt-0.5 ml-1'><Image height={20} width={20} src={Arrow} alt='arrow' /></span> </button>

                    <div className='pt-15 pb-5'>
                        <table>
                            <thead>
                            <tr className='[&>*]:text-[36px] [&>*]:text-left [&>*]:text-[#7C5AC7]'>
                                <th className='fonts'>658+</th>
                                <th className='pr-25 fonts'>658+</th>
                                <th className='fonts'>255+</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr className='[&>*]:text-[16px] [&>*]:pr-10'>
                                <td className='fonts'>Properties Registered</td>
                                <td className='fonts'>Deals Cracked</td>
                                <td className='fonts'>Investors</td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </div>


                {/* Mobile preview images */}
                <div className='bg w-screen'>
                    <Image src={Phone_1} alt='phone1' className='img1' />
                    <Image width={285} height={100} src={Phone_2} alt='phone2' className='img2' />
                </div>
            </div>
        </>
    );
}

export default Body;