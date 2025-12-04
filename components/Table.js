import React from 'react';
import Image from 'next/image';
import Line from '@/public/welcomeline.svg';
import Data from '@/public/datadriven.svg';
import Lilypads from '@/public/lilypads.svg';
import Manager from '@/public/manager.svg';
import Asset from '@/public/assets.svg';
import Subscribe from '@/public/subscribes.svg';

import '@/components/style.css';
const Table = () => {
    return (
        <>
        <div className='bg-[#e7e6e6ff] pt-10 pb-10'>  
            <div className="relative h-[550px] m-15 flex">
                
                {/* Content 1 */}
                <div className='h-[250px] w-[468px] pt-5 pl-15'>
                    <Image src={Line} className='image ' alt='line image' /><span className='fonts text-[16px]'>About Us</span>
                    <p className='serif text-[36px] h-[216px] w-[380px] text-[#2F3130]'>Lillypad is the only Real Estate Investment tool you need for your business</p>
                </div>

                {/* Content 4 */}
                <div className="flex absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-light via-black to-light">

                    <div className='h-[250px] w-[468px] pt-5 pl-15'>
                        <Image src={Manager} className='image' width={90} height={90} alt='manger logo' /><span className='fonts text-[18px]'>Manager Due Diligence</span>
                        <p className='fonts text-[16px] h-[216px] w-[380px] text-[#2F3130] Lexend-Light'>Evaluate managers against your objectives using traditional risk metrics with the addition of factor analysis. All it takes is a set of returns</p>
                    </div>


                    <div className='h-[250px] w-[468px] pt-5 pl-15'>
                        <Image src={Asset} className='image' width={90} height={90} alt='assets'/><span className='fonts text-[18px]'>Optimize Asset Allocation
                        </span>
                        <p className='fonts text-[16px] h-[216px] w-[380px] text-[#2F3130]  Lexend-Light'>Understand the underlying risk drivers in your portfolio using the Lilypads analysis factors  and then optimize that portfolio based on objectives</p>
                    </div>


                    <div className='h-[250px] w-[468px] pt-5 pl-15'>
                        <Image src={Subscribe} className='image' width={90} height={90} alt='subscribe' /><span className='fonts text-[18px]'>Our Subscribers</span>
                        <p className='fonts text-[16px] h-[216px] w-[380px] text-[#2F3130] Lexend-Light'>Serving a constellation of global subscribers Pension funds, Funds of Funds, Banks, Family offices, Asset managers, Wealth Managers</p>
                    </div>
                </div>

                {/* Content 2 */}
                <div className='h-[250px] w-[468px] pt-5 pl-15'>
                    <Image src={Data} className='image' width={90} height={90} alt='data' /><span className='fonts text-[18px]'>Become a Data-Driven Investor</span>
                    <p className='fonts text-[16px] h-[216px] w-[380px] text-[#2F3130] Lexend-Light'>Lilypads is the cloud-based real estate investment platform that helps you make data-driven
                        investment decisions and assists with reaching your long term investment objectives.</p>
                </div>

                {/*Content 5  */}
                <div className="absolute left-1/3 top-0 w-[2px] h-full bg-gradient-to-b from-light via-black to-light">
                </div>

                {/* Content 3 */}
                <div className='h-[250px] w-[468px] pt-5 pl-15'>
                    <Image src={Lilypads} className='image' width={90} height={90} alt='lilypads'/><span className='fonts text-[18px]'>Become a Data-Driven Investor</span>
                    <p className='fonts text-[16px] h-[216px] w-[380px] text-[#2F3130] Lexend-Light'>Lilypads is the cloud-based real estate investment platform that helps you make data-driven
                        investment decisions and assists with reaching your long term investment objectives.</p>
                </div>

                {/* Content 6 */}
                <div className="absolute left-2/3 top-0 w-[1px] h-full bg-gradient-to-b from-light via-black to-light">
                </div>

            </div>
</div>
        </>
    );
}

export default Table;
