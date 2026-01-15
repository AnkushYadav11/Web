import React from 'react';
import Image from 'next/image';
import Logo_Fotter from '@/public/logo_footer.svg';
import Facebook from '@/public/facebook.svg';
import Twitter from '@/public/twitter.svg';
import Linkedin from '@/public/linkedin.svg';
import Youtube from '@/public/youtube.svg';
import Mlogo from '@/public/mlogo.svg';
import Pintereset from '@/public/pinterest.svg';

const Footer = () => {
    return (
        <>
            <div className='bg-[#202221] text-white flex'>

                <div className='flex flex-col pl-[80px] pt-[64px] gap-8 fl'>
                    <span className='border-2 border-[#2E302F] rounded-[15px] pl-3 p-1 mr-70 flex justify-between w-[440px] h-[55px]'>
                        <input type="text" placeholder='Enter Your Email Here' className='border-0 rounded-xl border-[#43ffa1ff]'/>
                        <button className='rounded-[15px] pl-5 pr-5 bg-[#2E302F] Urbanist-Blod text-[12px]'>Subscribe To Newsletter</button>
                    </span>
                    <p className='w-[440px] text-[24px] Urbanist-ExtraBold'>Signup and start enjoying the benifits today!</p>
                    <button className='bg-[#7C5AC7] rounded-[23px] h-[60px] w-[200px] Urbanist-ExtraBold hover:bg-white hover:text-[#7C5AC7]'>Sign Up To Lilypads</button>

                    <div className='flex mt-[15px]'>
                        <Image height={70} width={70} src={Facebook} alt='facebook' />
                        <Image height={70} width={70} src={Twitter} alt='facebook' />
                        <Image height={70} width={70} src={Linkedin} alt='facebook' />
                        <Image height={70} width={70} src={Youtube} alt='facebook' />
                        <Image height={70} width={70} src={Mlogo} alt='facebook' />
                        <Image height={70} width={70} src={Pintereset} alt='facebook' />
                    </div>
                </div>
                <div className='border-1 opacity-25 mt-15 mb-10'></div>
                <div className='fr pt-[70px] pl-[74px]'>
                    <div className='flex gap-25'>
                        <Image height={120} width={120} src={Logo_Fotter} alt='logo fotter' />
                        <span className='w-[180px] [&>*]:text-[13px]'>
                            <p className='Urbanist-Semibold mb-2'>Reach Us At</p>
                            <p className='Urbanist-Medium text-[ #FFFFFF] opacity-60'>6751 Columbia Gateway Dr.,
                                3rd floor, Columbia,
                                MD 21046</p>
                        </span>
                    </div>

                    <div className='grid grid-cols-3 gap-5 mt-15'>
                        <ul className='[&>*]:mb-3 [&>*]:text-[13px]'>
                            <li className='Urbanist-Semibold'>Network</li>
                            <li className='Urbanist-Medium text-[ #FFFFFF] opacity-60'>Community</li>
                            <li className='Urbanist-Medium text-[ #FFFFFF] opacity-60'>Investor</li>
                            <li className='Urbanist-Medium text-[ #FFFFFF] opacity-60'>Broker</li>
                        </ul>
                        <ul className='[&>*]:mb-3 [&>*]:text-[13px]'>
                            <li className='Urbanist-Semibold'>Product</li>
                            <li className='Urbanist-Medium text-[ #FFFFFF] opacity-60'>Invest</li>
                            <li className='Urbanist-Medium text-[ #FFFFFF] opacity-60'>Discover</li>
                            <li className='Urbanist-Medium text-[ #FFFFFF] opacity-60'>Transact</li>
                            <li className='Urbanist-Medium text-[ #FFFFFF] opacity-60'>Manage</li>
                        </ul>
                        <ul className='[&>*]:mb-3 [&>*]:text-[13px]'>
                            <li className='Urbanist-Semibold'>Our Story</li>
                            <li className='Urbanist-Medium text-[ #FFFFFF] opacity-60'>Approch</li>
                            <li className='Urbanist-Medium text-[ #FFFFFF] opacity-60'>AboutUs</li>
                        </ul>
                    </div>
                    <div className='grid grid-cols-3 gap-5 mt-3'>
                        <ul className='[&>*]:mb-3 [&>*]:text-[13px]'>
                            <li className='Urbanist-Semibold'>Technology</li>
                            <li className='Urbanist-Medium text-[ #FFFFFF] opacity-60'>Artificial Intelligence</li>
                            <li className='Urbanist-Medium text-[ #FFFFFF] opacity-60'>Block Chain</li>
                        </ul>
                        <ul className='[&>*]:mb-3 [&>*]:text-[13px]'>
                            <li className='Urbanist-Semibold'>Our Story</li>
                            <li className='Urbanist-Medium text-[ #FFFFFF] opacity-60'>Impact of COVID-19 on the food and
                                beverage industry and the retail sector</li>
                            <li className='Urbanist-Medium text-[ #FFFFFF] opacity-60'>Commercial lending during COVID-19:
                                navigating the impact</li>
                        </ul>
                        <ul className='[&>*]:mb-3 [&>*]:text-[13px]'>
                            <li className='Urbanist-Semibold'>Knowledge Center</li>
                            <li className='Urbanist-Medium text-[ #FFFFFF] opacity-60'>Resource</li>
                            <li className='Urbanist-Medium text-[ #FFFFFF] opacity-60'>Blog</li>
                        </ul>
                    </div>
                </div>


            </div>
        </>
    );
}

export default Footer;