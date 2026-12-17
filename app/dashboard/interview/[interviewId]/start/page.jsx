"use client"
import { db } from '@/utils/db';
import { mockinterview } from '@/utils/schema';
import { eq } from 'drizzle-orm';
import React, { useEffect, useState } from 'react'
import Questions from './_components/Questions';
import dynamic from 'next/dynamic';
const RecordAnswer = dynamic(() => import('./_components/RecordAnswer'), {
  ssr: false,
});
import { useParams } from "next/navigation";
function Page() {
  const params = useParams()
  const [interviewData, setInterviewData] = useState();
  const [mockInterviewQuestion, setMockInterQuestion] = useState([]);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0)
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    GetInterDetails()
  }, [params.interviewId])

  const GetInterDetails = async () => {
    setLoading(true);
    try {
      const result = await db
        .select()
        .from(mockinterview)
        .where(eq(mockinterview.mockId, params.interviewId));

      if (result.length > 0) {
        const jsonMockResp = JSON.parse(result[0].jsonMockResp);
        const interviewQuestions = jsonMockResp.interview_questions || [];

        setMockInterQuestion(interviewQuestions);
        setInterviewData(result[0]);
      }
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {

  }, [mockInterviewQuestion]);


  return (
    <div className="px-4 md:px-10 pb-10 pt-10">

      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 justify-center items-start">
          <div>
            {mockInterviewQuestion.length > 0 ? (
              <Questions
                activeQuestionIndex={activeQuestionIndex}
                mockInterviewQuestion={mockInterviewQuestion}
              />
            ) : (
              <div>No interview questions found.</div>
            )}
          </div>
          <RecordAnswer
            activeQuestionIndex={activeQuestionIndex}
            mockInterviewQuestion={mockInterviewQuestion}
            interviewData={interviewData}
            setActiveQuestionIndex={setActiveQuestionIndex}
          />
        </div>
      )}
    </div>
  );
}

export default Page;
