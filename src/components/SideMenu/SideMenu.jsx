import React, { useState } from 'react'
import logo from '../../assets/logo-removebg-preview.png'
import { IoMdClose } from "react-icons/io";
import { FaAngleDown } from "react-icons/fa6";

function SideMenu({ sideMenuBtn, setSideMenuBtn }) {
    const [open, setOpen] = useState(false);
    return (
        <div className={`bg-[#0000007c] h-[100vh] fixed top-0 w-full transition-opacity duration-300  ${sideMenuBtn ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setSideMenuBtn(false)}>
            <div className={`w-3/4 h-[100vh] bg-white ms-auto transform transition-transform duration-300 ease-in-out ${sideMenuBtn ? 'translate-x-0' : 'translate-x-full'}`} onClick={(e) => e.stopPropagation()} >
                <div className="flex border-b-1 items-center border-gray-300">
                    <IoMdClose onClick={() => setSideMenuBtn(!sideMenuBtn)} className='text-3xl m-2 text-gray-500' />
                    <div className="w-[90%]"><img className='h-20 mx-auto' src={logo} alt="logo" /></div>
                </div>
                <div className="p-4">
                    <ul>
                        <li className="p-2.5 border-b border-[#999999] text-center relative before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-[3px] before:bg-[#18699f] before:rounded-full before:transition-all before:duration-300 hover:before:w-full">
                            <a href="#" className="text-[18px] font-medium  ">
                                الرئيسية
                            </a>
                            <span className="tooltip absolute top-full left-0 -translate-x-1/2 hidden bg-gray-200 text-black text-sm p-1 border rounded">
                                Home
                            </span>
                        </li>

                        <li className="p-2.5 border-b border-[#999999] text-center relative before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-[3px] before:bg-[#18699f] before:rounded-full before:transition-all before:duration-300 hover:before:w-full">
                            <a href="#" className="text-[18px] font-medium  ">
                                برمجيات دلتاوي
                            </a>
                            <span className="tooltip absolute top-full left-0 -translate-x-1/2 hidden bg-gray-200 text-black text-sm p-1 border rounded">
                                Home
                            </span>
                        </li>

                        <li className="p-2.5 border-b border-[#999999] text-center relative before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-[3px] before:bg-[#18699f] before:rounded-full before:transition-all before:duration-300 hover:before:w-full">
                            <a href="#" className="text-[18px] font-medium  ">
                                مواقع دلتاوي
                            </a>
                            <span className="tooltip absolute top-full left-0 -translate-x-1/2 hidden bg-gray-200 text-black text-sm p-1 border rounded">
                                Home
                            </span>
                        </li>

                        <li className="p-2.5 border-b border-[#999999] text-center relative before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-[3px] before:bg-[#18699f] before:rounded-full before:transition-all before:duration-300 hover:before:w-full">
                            <a href="#" className="text-[18px] font-medium  ">
                                تطبيقات
                            </a>
                            <span className="tooltip absolute top-full left-0 -translate-x-1/2 hidden bg-gray-200 text-black text-sm p-1 border rounded">
                                Home
                            </span>
                        </li>

                        <li className="py-2.5 border-b border-[#999999] text-center flex flex-col items-center justify-center  relative before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-[3px] before:bg-[#18699f] before:rounded-full before:transition-all before:duration-300 hover:before:w-full">
                            <button onClick={() => setOpen(!open)} className="text-[18px] font-medium   flex items-center">
                                الخدمات
                                <FaAngleDown className={`m-1.5 transition-transform duration-300 ${open ? "rotate-90" : ""}`} />
                            </button>

                            <ul className={` bg-white w-full  transition-all duration-300 max-h-0 ${open ? "min-h-45 py-2.5" : "overflow-hidden"}`}>
                                <li className="p-2.5 border-b border-[#999999] text-center">
                                    <a className="text-[15px] font-medium" href="#">SEO</a>
                                </li>
                                <li className="p-2.5 border-b border-[#999999] text-center">
                                    <a className="text-[15px] font-medium" href="#">SEO</a>
                                </li>
                                <li className="p-2.5 border-b border-[#999999] text-center">
                                    <a className="text-[15px] font-medium" href="#">SEO</a>
                                </li>
                                <li className="p-2.5 text-center">
                                    <a className="text-[15px] font-medium" href="#">SEO</a>
                                </li>
                            </ul>
                            <span className="tooltip absolute top-full left-0 -translate-x-1/2 hidden bg-gray-200 text-black text-sm p-1 border rounded">
                                Home
                            </span>
                        </li>

                        <li className="p-2.5 border-b border-[#999999] text-center relative before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-[3px] before:bg-[#18699f] before:rounded-full before:transition-all before:duration-300 hover:before:w-full">
                            <a href="#" className="text-[18px] font-medium  ">
                                فيديوهات
                            </a>
                            <span className="tooltip absolute top-full left-0 -translate-x-1/2 hidden bg-gray-200 text-black text-sm p-1 border rounded">
                                Home
                            </span>
                        </li>

                        <li className="p-2.5 border-b border-[#999999] text-center relative before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-[3px] before:bg-[#18699f] before:rounded-full before:transition-all before:duration-300 hover:before:w-full">
                            <a href="#" className="text-[18px] font-medium  ">
                                المدونة
                            </a>
                            <span className="tooltip absolute top-full left-0 -translate-x-1/2 hidden bg-gray-200 text-black text-sm p-1 border rounded">
                                Home
                            </span>
                        </li>

                        <li className="p-2.5 border-b border-[#999999] text-center relative before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-[3px] before:bg-[#18699f] before:rounded-full before:transition-all before:duration-300 hover:before:w-full">
                            <a href="#" className="text-[18px] font-medium  ">
                                من نحن
                            </a>
                            <span className="tooltip absolute top-full left-0 -translate-x-1/2 hidden bg-gray-200 text-black text-sm p-1 border rounded">
                                Home
                            </span>
                        </li>

                        <li className="p-2.5 text-center relative before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-[3px] before:bg-[#18699f] before:rounded-full before:transition-all before:duration-300 hover:before:w-full">
                            <a href="#" className="text-[18px] font-medium   ">

                                طلب وظيفة
                            </a>

                        </li>
                    </ul>
                </div>

            </div>
        </div>
    )
}

export default SideMenu