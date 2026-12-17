"use client"
import React, { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { chatSession } from '@/utils/GeminiAiModel'
import { LoaderCircle } from 'lucide-react'
import { db } from '@/utils/db'
import { mockinterview } from '@/utils/schema'
import { v4 as uuidv4 } from 'uuid';
import { useUser } from '@clerk/nextjs'
import moment from 'moment/moment'
import { useRouter } from 'next/navigation'
import NProgress from 'nprogress';


function AddNewInterview() {
  const [openDialog, setOpenDialog] = useState(false)
  const [jobposition, setJobPosition] = useState()
  const [jobDesc, setJobDesc] = useState()
  const [jobExperience, setJobExperience] = useState()
  const [loading, setLoading] = useState(false)
  const [jsonResponse, setJsonResponse] = useState([])
  const { user } = useUser()
  const router = useRouter()

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    const InputPrompt = "Job Position: " + jobposition + ", Job Description: " + jobDesc + ", Job Experience: " + jobExperience + ", depends on job position,jobdescription and years of experience give 10 questions along with answer in JSON format give question and answer filed on JSON like " + process.env.NEXT_PUBLIC_QUETION_PROMPT + " in this format"


    const result = await chatSession.sendMessage(InputPrompt)
    const MockJsonResp = (result.response.text()).replace('```json', '').replace('```', '')
    setJsonResponse(MockJsonResp)



    if (MockJsonResp) {
      const resp = await db.insert(mockinterview).values({
        mockId: uuidv4(),
        jsonMockResp: MockJsonResp,
        jobPosition: jobposition,
        jobDesc: jobDesc,
        jobExperience: jobExperience,
        createdBy: user?.primaryEmailAddress?.emailAddress,
        createdAt: moment().format()
      }).returning({ mockId: mockinterview.mockId })

      if (resp) {
        setOpenDialog(false)
        NProgress.start()
        router.push('/dashboard/interview/' + resp[0]?.mockId)

      }
    }
    setLoading(false)
  }

  return (
    <div >
      <div className='p-10 glass border-2 border-dashed border-primary/30 rounded-2xl hover:border-primary hover:bg-primary/5 cursor-pointer transition-all group flex flex-col items-center justify-center gap-3'
        onClick={() => setOpenDialog(true)}
      >
        <div className='w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform'>
          <h2 className='text-3xl font-light'>+</h2>
        </div>
        <h2 className='font-bold text-lg text-primary/80 group-hover:text-primary transition-colors'>Add New Interview</h2>
      </div>
      <Dialog open={openDialog} >
        <DialogContent className="glass border-white/10 max-w-2xl">
          <DialogHeader>
            <DialogTitle className="font-bold text-3xl text-primary">
              Tell us more about your job interview
            </DialogTitle>
            <DialogDescription asChild>
              <span className="text-muted-foreground text-sm">
                Add details about your job position/role, job description, and years of experience to generate matched AI questions.
              </span>
            </DialogDescription>
          </DialogHeader>

          <div className="mb-2" />
          <form onSubmit={onSubmit} className="space-y-6">
            <div>
              <label className='block text-sm font-semibold text-foreground/90 mb-2'>Job role/Job position</label>
              <Input
                placeholder="Ex. Full stack developer"
                className="bg-white/5 border-white/10 focus:border-primary/50 text-foreground transition-all"
                onChange={(event) => setJobPosition(event.target.value)}
                required
              />
            </div>
            <div>
              <label className='block text-sm font-semibold text-foreground/90 mb-2'>Job Description/ Tech Stack (In Short)</label>
              <Textarea
                placeholder="Ex. React, Angular, Node.js, MySQL etc"
                className="bg-white/5 border-white/10 focus:border-primary/50 text-foreground transition-all min-h-[100px]"
                onChange={(event) => setJobDesc(event.target.value)}
                required
              />
            </div>
            <div>
              <label className='block text-sm font-semibold text-foreground/90 mb-2'>Years of Experience</label>
              <Input
                className="bg-white/5 border-white/10 focus:border-primary/50 text-foreground transition-all"
                placeholder="Ex. 5"
                type="number"
                max="50"
                min="0"
                onChange={(event) => setJobExperience(event.target.value)}
                required
              />
            </div>

            <div className="flex gap-4 justify-end pt-4">
              <Button
                className='hover:bg-white/5 text-foreground transition-colors'
                type="button"
                variant="ghost"
                onClick={() => setOpenDialog(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                loading={loading}
                className="bg-primary text-background font-bold px-8 hover:bg-primary/90 neon-glow transition-all"
              >
                Start Interview
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>


    </div >
  )
}

export default AddNewInterview
