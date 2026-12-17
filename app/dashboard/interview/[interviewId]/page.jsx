"use client"
import { Button } from '@/components/ui/button'
import { db } from '@/utils/db'
import { mockinterview } from '@/utils/schema'
import { eq } from 'drizzle-orm'
import { Lightbulb } from 'lucide-react'
import Link from 'next/link'
import React, { useEffect, useState, useCallback } from 'react'
import Webcam from 'react-webcam'
import Camera from './start/_components/Camera'
import { useParams } from "next/navigation";
import NProgress from 'nprogress';

function Interview() {
  const params = useParams();
  const [interviewData, setInterviewData] = useState(null);
  const [webCamEnabled, setWebCamEnabled] = useState(false);
  const [cameraError, setCameraError] = useState(false);
  const [navLoading, setNavLoading] = useState(false);

  useEffect(() => {
    GetInterDetails();
  }, []);

  const GetInterDetails = async () => {
    try {
      const result = await db
        .select()
        .from(mockinterview)
        .where(eq(mockinterview.mockId, params.interviewId));

      if (result.length > 0) {
        setInterviewData(result[0]);
      }
    } catch (error) {
    }
  };

  const enableCamera = useCallback(async () => {
    try {

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: true,
      });

      if (stream) {
        setWebCamEnabled(true);
        setCameraError(false);
      }
    } catch (err) {

      setCameraError(true);
    }
  }, []);
  const capitalizeWords = (str) => {
    return str
      ?.split(' ')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
  }

  return (
    <div className='my-10 px-4 md:px-10 justify-center'>
      <h2 className='font-bold text-2xl text-primary'>Let's Get Started</h2>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>

        <div className='mt-1'>
          <div className='flex flex-col my-5 gap-5'>
            <div className='flex flex-col my-5 p-5 rounded-lg border bg-secondary mt-5'>
              {interviewData ? (
                <>
                  <h2 className='text-lg'><strong>Job Role/Job Position: </strong>{capitalizeWords(interviewData?.jobPosition)}</h2>
                  <h2 className='text-lg'><strong>Job Description: </strong>{capitalizeWords(interviewData?.jobDesc)}</h2>
                  <h2 className='text-lg'><strong>Years Of Experience: </strong>{interviewData?.jobExperience} Years</h2>
                </>
              ) : (
                <p>Loading interview details...</p>
              )}
            </div>
            <div className='p-5 border rounded-lg border-primary bg-black text-primary'>
              <h2><Lightbulb /><strong> Information</strong></h2>
              <h2>{process.env.NEXT_PUBLIC_INFO}</h2>
              <h2><strong>Note: </strong>{process.env.NEXT_PUBLIC_NOTE}</h2>
            </div>
          </div>
        </div>

        <div className='flex flex-col items-center justify-center'>
          {webCamEnabled ? (
            <Webcam
              videoConstraints={{
                facingMode: "user",
                width: { ideal: 1280 },
                height: { ideal: 720 },
              }}
              audio={false}
              onUserMedia={() => setWebCamEnabled(true)}
              onUserMediaError={() => {
                setWebCamEnabled(false);
                setCameraError(true);
              }}
              mirrored={true}
              style={{ height: 300, width: '100%', borderRadius: '10px' }}
              className='border border-gray-300'
            />
          ) : (
            <div className='flex justify-center items-center flex-col w-full'>
              <Camera />
              {cameraError && (
                <p className="text-red-500 mt-2">Failed to access camera. Ensure permissions are granted.</p>
              )}
              <Button
                variant="ghost"
                className="bg-gray-100 text-black w-full mt-4"
                onClick={enableCamera}
              >
                Enable Web Cam and Microphone
              </Button>
            </div>
          )}

          <Link href={`/dashboard/interview/${params.interviewId}/start`} onClick={() => { setNavLoading(true); NProgress.start(); }} className='w-full'>
            <Button className="flex mt-3 w-full" loading={navLoading}>Start Interview</Button>
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Interview;
