"use client"
import React, { useEffect, useState } from 'react'
import Link from 'next/link';
import axios from 'axios';

function Block(props) {
     let [data, setData]=useState([])
    useEffect(()=>{
     let dataFetch=async()=>{
         let response= await axios.get(`https://bankingkhabar.com/wp-json/wp/v2/posts?categories=${props.id}`)
      setData(response.data)
     }
     dataFetch()
    },[props.id])
  return (
    <>
      <section className='py-5'>
        <div className="container mx-auto">
            <h2 className='text-3xl font-bold py-4'>{props.cat}</h2>
            <div className="grid grid-cols-4 gap-4">
            {data.slice(0,4).map(a=>(
                <div>
                     <img className='w-full h-[240px] object-cover' src={a.featured_image_src} alt="" />
                    <h2 className='text-xl py-5 font-bold text-center'>{a.title.rendered}</h2>
                </div>
            ))}
            </div>
        </div>
      </section>
    </>
  )
}

export default Block
