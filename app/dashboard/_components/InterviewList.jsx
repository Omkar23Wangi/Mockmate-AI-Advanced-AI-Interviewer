"use client"
import { db } from '@/utils/db'
import { mockinterview } from '@/utils/schema'
import { useUser } from '@clerk/nextjs'
import { desc, eq } from 'drizzle-orm'
import React, { useEffect, useState } from 'react'
import InterviewCard from './InterviewCard'

function InterviewList() {

  const {user}=useUser()
  const[interviewlist,setInterviewList]=useState([])

  useEffect(()=>{
    user&&getInterviewList()
  },[user])

  const getInterviewList=async()=>{
    const result= await db.select().from(mockinterview)
    .where(eq(mockinterview.createdBy,user?.primaryEmailAddress?.emailAddress))
    .orderBy(desc(mockinterview.id))
    setInterviewList(result)
   
  }
  return (
    <div>
      <h2 className='font-medium text-xl'>Previous Mock Interviews</h2>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 my-3'>
        {interviewlist&&interviewlist.map((interview,index)=>(
            <InterviewCard key={index}
            interview={interview}
            />

        ))}
      </div>
    </div>
  )
}

export default InterviewList
