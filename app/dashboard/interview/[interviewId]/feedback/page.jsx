"use client"
import { db } from '@/utils/db'
import { UserAnswer } from '@/utils/schema'
import { eq } from 'drizzle-orm'
import React, { use, useEffect, useState } from 'react'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { ChevronsUpDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { useUser } from '@clerk/nextjs'
import { toast } from 'sonner'
import { Mail, LoaderCircle } from 'lucide-react'
function Feedback() {
  const params = useParams()
  const router = useRouter()
  const [feedbackList, setFeedbackList] = useState([])
  const [isSendingEmail, setIsSendingEmail] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const { user } = useUser();

  useEffect(() => {
    GetFeedback()

  }, [])

  useEffect(() => {
    if (feedbackList && feedbackList.length > 0 && !emailSent && user) {
      handleSendEmail();
      setEmailSent(true);
    }
  }, [feedbackList, user])

  const GetFeedback = async () => {
    const result = await db.select().from(UserAnswer).where(eq(UserAnswer.mockIdRef, params.interviewId))
      .orderBy(UserAnswer.id);
    setFeedbackList(result)



  }

  const handleSendEmail = async () => {
    setIsSendingEmail(true);
    const totalRating = feedbackList.reduce((sum, item) => sum + Number(item.rating), 0);
    const averageRating = (totalRating / 10).toFixed(1);

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          recipientEmail: user?.primaryEmailAddress?.emailAddress || feedbackList[0]?.userEmail,
          userName: user?.firstName || 'there',
          mockId: params.interviewId,
          averageRating: averageRating,
          answeredQuestionsCount: feedbackList.length,
        }),
      });

      const data = await response.json();
      if (data.success) {
        toast("Result Email Sent Successfully!");
      } else {
        toast("Failed to send email.");
      }
    } catch (error) {
      toast("Error sending email.");
    } finally {
      setIsSendingEmail(false);
    }
  }

  return (
    <div className='p-4 md:p-10 max-w-5xl mx-auto'>

      {feedbackList?.length == 0 ?
        <h2 className='font-bold text-2xl text-muted-foreground my-10 text-center glass p-10 rounded-2xl'>No Interview Feedback Record Found</h2> :
        <>
          <h2 className='text-4xl md:text-5xl font-extrabold text-primary mb-2'>Congratulations!</h2>
          <h2 className='text-2xl md:text-3xl font-bold text-foreground mb-6'>Here Is Your Interview Feedback</h2>

          {feedbackList && feedbackList.length > 0 && (
            (() => {
              const totalRating = feedbackList.reduce((sum, item) => sum + Number(item.rating), 0);
              const averageRating = totalRating / 10;

              return (
                <div className="glass border border-white/10 p-6 rounded-2xl mb-8 flex flex-col gap-4">
                  <h2 className="text-xl md:text-2xl text-foreground">
                    Your Overall Interview Rating <span className="text-primary font-black ml-2 neon-glow">{averageRating.toFixed(1)}/10</span>
                  </h2>
                  <h2 className="text-muted-foreground">
                    You have answered <span className="text-foreground font-bold">{feedbackList.length}</span> out of <span className="text-foreground font-bold">10</span> questions
                  </h2>
                </div>
              );
            })()
          )}

          <p className='text-sm text-muted-foreground mb-6'>
            Below, you'll find the interview question along with the correct answer, your response, and constructive feedback for improvement.
          </p>

          <div className="space-y-4">
            {feedbackList && feedbackList.map((item, index) => (
              <Collapsible key={index} className="glass border border-white/10 rounded-2xl overflow-hidden transition-all">
                <CollapsibleTrigger className='p-4 md:p-5 hover:bg-white/5 transition-colors text-left flex justify-between items-center gap-4 font-bold w-full text-foreground'>
                  <span className="flex-1">Q{index + 1}. {item.question}</span>
                  <ChevronsUpDown className='h-5 w-5 shrink-0 text-muted-foreground' />
                </CollapsibleTrigger>

                <CollapsibleContent className="px-4 md:px-5 pb-5 pt-2 animate-in slide-in-from-top-2 duration-300">
                  <div className='flex flex-col gap-4'>
                    <h2 className='text-primary p-3 md:p-4 border border-primary/20 bg-primary/5 rounded-xl flex gap-2 items-start'>
                      <strong>Rating: </strong><span className="neon-glow font-bold">{item.rating}/10</span>
                    </h2>

                    <div className='p-3 md:p-4 border border-red-500/20 bg-red-500/5 rounded-xl text-sm md:text-base text-red-200 flex flex-col gap-1'>
                      <strong className="text-red-400">Your Answer:</strong>
                      <p>{item.userAnswer}</p>
                    </div>

                    <div className='p-3 md:p-4 border border-emerald-500/20 bg-emerald-500/5 rounded-xl text-sm md:text-base text-emerald-200 flex flex-col gap-1'>
                      <strong className="text-emerald-400">Correct Answer:</strong>
                      <p>{item.correctAnswer}</p>
                    </div>

                    <div className='p-3 md:p-4 border border-accent/20 bg-accent/5 rounded-xl text-sm md:text-base text-accent flex flex-col gap-1'>
                      <strong className="text-white">Feedback:</strong>
                      <p>{item.feedback}</p>
                    </div>

                    <div className='p-3 md:p-4 border border-white/10 bg-white/5 rounded-xl text-sm md:text-base text-foreground flex flex-col gap-1'>
                      <strong className="text-primary flex gap-2 items-center">Improvement Area:</strong>
                      <p className="text-muted-foreground">{item.improvmentArea}</p>
                    </div>
                  </div>
                </CollapsibleContent>
              </Collapsible>
            ))}
          </div>
        </>
      }
      <div className='flex gap-4 mt-5'>
        <Link href={'/dashboard'} >
          <Button>Go Home</Button>
        </Link>
        <Button
          onClick={handleSendEmail}
          disabled={isSendingEmail}
          variant="outline"
          className="border-primary text-primary hover:bg-primary/10 gap-2 font-semibold"
        >
          {isSendingEmail ? <LoaderCircle className="animate-spin w-4 h-4" /> : <Mail className="w-4 h-4" />}
          Email My Results
        </Button>
      </div>

    </div>
  )
}

export default Feedback
