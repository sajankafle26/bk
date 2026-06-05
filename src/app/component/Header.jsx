"use client"
import React, { useEffect, useState } from 'react'
import { FaFacebook } from "react-icons/fa";
import { FaTwitterSquare } from "react-icons/fa";
import { AiOutlineGlobal } from "react-icons/ai";
import Link from 'next/link';
import axios from 'axios';


function Header() {
    let [data, setData]=useState([])
    useEffect(()=>{
     let dataFetch=async()=>{
         let response= await axios.get('https://bankingkhabar.com/wp-json/wp/v2/categories')
      setData(response.data)
     }
     dataFetch()
    },[])
  return (
    <>
      <section className='bg-black text-white py-2'>
       <div className="container mx-auto flex justify-between">
           <span>वि सं २०८३ जेष्ठ २२ शुक्रवार</span>
           <ul className='flex gap-3'>
            <li className='flex items-center gap-3'>English <AiOutlineGlobal className='text-red-800' /></li>
            <li><FaFacebook /></li>
            <li><FaTwitterSquare /></li>
           </ul>
       </div>
      </section>

      <header className='py-4'>
        <div className="container mx-auto gap-4 flex justify-between items-center">
            <img className='w-[300px]' src="https://bankingkhabar.com/wp-content/uploads/2022/11/banking-logo.jpg" alt="" />
            <img src="https://bankingkhabar.com/wp-content/uploads/2026/03/subisu.jpeg" alt="" />
        </div>
      </header>

      <nav className='bg-black text-white py-2'>
        <div className="container mx-auto">
        <ul className='flex gap-5'>
            <li><Link href="/">मुख्य पेज</Link></li>
            {data.map(a=><li key={a.id}><Link href={`/category/${a.id}`}>{a.name}</Link></li>)}
            
        </ul>
        </div>
      </nav>
    </>
  )
}

export default Header
