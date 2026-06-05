"use client"
import React, { useEffect, useState } from 'react'
import Link from 'next/link';
import axios from 'axios';
import Block from './component/Block';

function page() {
   let [data, setData]=useState([])
    useEffect(()=>{
     let dataFetch=async()=>{
         let response= await axios.get('https://bankingkhabar.com/wp-json/wp/v2/posts')
      setData(response.data)
     }
     dataFetch()
    },[])
  return (
    <>
      <section>
        <div className="container mx-auto">
          {data.map(a=>(
            <article key={a.id} className='p-20 shadow my-5 border'>
              <h2 className='text-5xl py-5 font-bold text-center'>{a.title.rendered}</h2>
              <img className='w-full' src={a.featured_image_src} alt="" />
            </article>
          ))}
        </div>
      </section>
      <Block id="71" cat="अन्तर्राष्ट्रिय बैंकिङ"/>
      <Block id="12" cat="बैंकिङ सूचना"/>
    </>
  )
}

export default page
