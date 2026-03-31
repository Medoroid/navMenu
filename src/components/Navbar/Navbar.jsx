import React from 'react'
import logo from '../../assets/logo-removebg-preview.png'
import { FaBehance } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";
import { FaTwitter } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { AiOutlineMenu } from "react-icons/ai";
import { FaAngleDown } from "react-icons/fa6";
function Navbar({ sideMenuBtn, setSideMenuBtn }) {
    return (
        <>
            <nav className='px-2.5 shadow-xl fixed top-0 w-full'>
                <div className="mx-auto">
                    <div className="flex justify-between items-center  w-full">
                        <div className="hidden lg:block  w-1/6">
                            <ul className='flex '>
                                <li><a href="#"><FaTwitter className=' text-[22px] m-2.5 text-[#1da1f2]' /></a></li>
                                <li><a href="#"><FaBehance className=' text-[22px] m-2.5 text-[#1769ff]' /></a></li>
                                <li><a href="#"><AiFillInstagram className=' text-[22px] m-2.5 text-[#e4405f]' /></a></li>
                                <li><a href="#"><FaYoutube className=' text-[22px] m-2.5 text-[#ff0000]' /></a></li>
                                <li><a href="#"><FaLinkedinIn className=' text-[22px] m-2.5 text-[#0a66c2]' /></a></li>
                                <li><a href="#">< FaFacebookF className=' text-[22px] m-2.5 text-[#0078d7]' /></a></li>
                            </ul>
                            <div className="flex justify-center  items-center gap-1">
                                <FaWhatsapp className='text-[#18699f] text-[40px]' />
                                <div className="text-end">
                                    <h5 className='text-[18px]'>هل لديك اي استفسار؟</h5>
                                    <h6 className='text-xl font-bold '>201067439828+</h6>
                                </div>

                            </div>
                        </div>
                        <div className="w-[60%] hidden lg:block ">
                            <ul dir='rtl' className='flex justify-around w-full items-center'>
                                <li className='relative'>
                                    <span className="tooltip absolute  top-[125%] z-1 left-0 -translate-x-1/2 hidden bg-gray-200 text-black text-sm p-1 border rounded">
                                    Home
                                </span>
                                <a href="" className="text-[18px] py-1.5 relative font-medium before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-[3px] before:bg-[#18699f] before:rounded-full before:transition-all before:duration-300 hover:before:w-full">الرئيسية</a></li>
                                <li className='relative group'>              
                                    <span className="tooltip absolute z-1  top-[125%]  left-[-10%] -translate-x-1/2 hidden bg-gray-200 text-black text-sm p-1 border rounded">
                                    Home
                                </span>
                                <a href="" className="text-[18px] py-1.5 relative font-medium before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-[3px] before:bg-[#18699f] before:rounded-full before:transition-all before:duration-300 hover:before:w-full">برمجيات دلتاوي</a>
                                    <ul className={`py-1.5 absolute bg-white min-w-40 rounded-xl border-1 border-gray-300 left-[-20%] top-[110%] hidden group-hover:block `}>
                                        <li className='p-2.5 border-b-1 border-[#999999] text-center'><a className='text-[15px] font-medium' href="#">برنامج محاسبي</a></li>
                                        <li className='p-2.5 border-b-1 border-[#999999] text-center'><a className='text-[15px] font-medium' href="#">برنامج محاسبي</a></li>
                                        <li className='p-2.5 border-b-1 border-[#999999] text-center'><a className='text-[15px] font-medium' href="#">برنامج محاسبي</a></li>
                                        <li className='p-2.5 text-center'><a className='text-[15px] font-medium' href="#">برنامج محاسبي</a></li>
                                    </ul>
                                </li>
                                <li  className='relative'>
                                    <span className="tooltip absolute  z-1  top-[125%] left-0 -translate-x-1/2 hidden bg-gray-200 text-black text-sm p-1 border rounded">
                                    Home
                                </span>
                                <a href="" className="text-[18px] py-1.5 relative font-medium before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-[3px] before:bg-[#18699f] before:rounded-full before:transition-all before:duration-300 hover:before:w-full">مواقع دلتاوي</a></li>
                                <li  className='relative'>               
                                    <span className="tooltip absolute  top-[125%] z-1 left-0 -translate-x-1/2 hidden bg-gray-200 text-black text-sm p-1 border rounded">
                                    Home
                                </span>
                                <a href="" className="text-[18px] py-1.5 relative font-medium before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-[3px] before:bg-[#18699f] before:rounded-full before:transition-all before:duration-300 hover:before:w-full"> تطبيقات</a></li>
                                <li className='relative group flex items-center'>               <span className="tooltip absolute  top-[125%] z-1 left-0 -translate-x-1/2 hidden bg-gray-200 text-black text-sm p-1 border rounded">
                                    Home
                                </span>
                                <a href="" className="text-[18px] py-1.5 relative font-medium before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-[3px] before:bg-[#18699f] before:rounded-full before:transition-all before:duration-300 hover:before:w-full ">الخدمات  </a><FaAngleDown className='m-1.5' />
                                    <ul className={`py-1.5 absolute bg-white min-w-40 rounded-xl border-1 border-gray-300 left-[-35%] top-[110%] hidden group-hover:block `}>
                                        <li className='p-2.5 border-b-1 border-[#999999] text-center'><a className='text-[15px] font-medium' href="#">SEO</a></li>
                                        <li className='p-2.5 border-b-1 border-[#999999] text-center'><a className='text-[15px] font-medium' href="#">SEO</a></li>
                                        <li className='p-2.5 border-b-1 border-[#999999] text-center'><a className='text-[15px] font-medium' href="#">SEO</a></li>
                                        <li className='p-2.5 text-center'><a className='text-[15px] font-medium' href="#">SEO</a></li>
                                    </ul>
                                </li>
                                <li  className='relative'>
                                    <span className="tooltip absolute  top-[125%] z-1 left-0 -translate-x-1/2 hidden bg-gray-200 text-black text-sm p-1 border rounded">
                                    Home
                                </span>
                                <a href="" className="text-[18px] py-1.5 relative font-medium before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-[3px] before:bg-[#18699f] before:rounded-full before:transition-all before:duration-300 hover:before:w-full">فيديوهات</a></li>
                                <li  className='relative'>
                                    <span className="tooltip absolute  top-[125%] z-1 left-0 -translate-x-1/2 hidden bg-gray-200 text-black text-sm p-1 border rounded">
                                    Home
                                </span>
                                <a href="" className="text-[18px] py-1.5 relative font-medium before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-[3px] before:bg-[#18699f] before:rounded-full before:transition-all before:duration-300 hover:before:w-full">المدونة</a></li>
                                <li  className='relative'>
                                    <span className="tooltip absolute  top-[125%] z-1 left-0 -translate-x-1/2 hidden bg-gray-200 text-black text-sm p-1 border rounded">
                                    Home
                                </span>
                                <a href="" className="text-[18px] py-1.5 relative font-medium before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-[3px] before:bg-[#18699f] before:rounded-full before:transition-all before:duration-300 hover:before:w-full">من نحن</a></li>
                                <li  className='relative'>
                                    <span className="tooltip absolute  top-[125%] z-1 left-0 -translate-x-1/2 hidden bg-gray-200 text-black text-sm p-1 border rounded">
                                    Home
                                </span>
                                <a href="" className="text-[18px] py-1.5 relative font-medium before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-[3px] before:bg-[#18699f] before:rounded-full before:transition-all before:duration-300 hover:before:w-full">طلب وظيفة</a></li>
                            </ul>
                        </div>
                        <div className="lg:w-1/6 w-1/4 ">
                            <img src={logo} className='w-25 h-20 mx-auto' alt="logo" />
                        </div>
                        <div className="lg:hidden block w-1/6 text-center">
                            <AiOutlineMenu className='text-3xl mx-auto' onClick={() => setSideMenuBtn(!sideMenuBtn)} />
                        </div>
                    </div>
                </div>
            </nav>

        </>
    )
}

export default Navbar