import { Button } from '@/components/ui/button'
import { Trash2 } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React from 'react'
import moment from 'moment'
import { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { db } from '@/utils/db';
import { mockinterview } from '@/utils/schema';
import { eq } from 'drizzle-orm';
import NProgress from 'nprogress';


function InterviewCard({ interview }) {
  const { user } = useUser();
  const [interviewList, setInterviewList] = useState([]);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedInterviewId, setSelectedInterviewId] = useState(null);
  const [loadingAction, setLoadingAction] = useState(null);
  const router = useRouter()

  const onStart = () => {
    setLoadingAction('start');
    NProgress.start();
    router.push('/dashboard/interview/' + interview.mockId)
  }

  const onFeedback = () => {
    setLoadingAction('feedback');
    NProgress.start();
    router.push('/dashboard/interview/' + interview.mockId + '/feedback')
  }

  const capitalizeWords = (str) => {
    return str
      ?.split(' ')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
  }
  const confirmDelete = (id) => {
    setSelectedInterviewId(id);
    setShowConfirm(true);
  };

  const deleteInterview = async () => {
    if (!selectedInterviewId) return;

    setInterviewList((prev) => prev.filter((item) => item.id !== selectedInterviewId));
    setTimeout(async () => {
      await db.delete(mockinterview).where(eq(mockinterview.id, selectedInterviewId));
    }, 0);
    setShowConfirm(false);
    setSelectedInterviewId(null);
  };

  return (
    <div className='glass border border-white/5 shadow-lg rounded-xl p-5 hover:border-primary/50 transition-all group relative overflow-hidden'>
      <div className='absolute top-0 right-0 w-20 h-20 bg-primary/5 blur-2xl group-hover:bg-primary/10 transition-all -z-10' />

      <div className='flex items-center justify-between mb-3'>
        <h2 className='font-bold text-xl text-primary group-hover:text-glow transition-all'>{capitalizeWords(interview?.jobPosition)}</h2>
        <button
          onClick={() => confirmDelete(interview.id)}
          className='p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-all'
        >
          <Trash2 size={18} />
        </button>
      </div>

      <div className='space-y-1 mb-6'>
        <h2 className='text-sm text-foreground/80 font-medium'>{interview?.jobExperience} Years Of Experience</h2>
        <h2 className='text-xs text-muted-foreground'>
          Created: {interview?.createdAt ? moment(interview.createdAt).format('DD-MM-YYYY [at] hh:mm a') : '—'}
        </h2>
      </div>

      <div className='flex justify-between gap-4'>
        <Button
          size='sm'
          variant='outline'
          loading={loadingAction === 'feedback'}
          disabled={loadingAction !== null}
          className='w-full border-white/10 hover:bg-white/5 text-foreground'
          onClick={onFeedback}
        >
          Feedback
        </Button>

        <Button
          size='sm'
          loading={loadingAction === 'start'}
          disabled={loadingAction !== null}
          className='w-full bg-primary text-background hover:bg-primary/90 neon-glow font-semibold'
          onClick={onStart}
        >
          Start
        </Button>
      </div>

      {showConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="glass border border-white/10 p-8 rounded-2xl shadow-2xl max-w-sm w-full mx-4">
            <h3 className="text-xl font-bold mb-2">Confirm Deletion</h3>
            <p className="text-muted-foreground text-sm mb-6">Are you sure you want to delete this interview record? This action cannot be undone.</p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/5 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={deleteInterview}
                className="bg-destructive text-destructive-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-destructive/90 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default InterviewCard
