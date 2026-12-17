"use client";
import { Button } from "@/components/ui/button";
import { Mic, StopCircle, Keyboard, Send } from "lucide-react";
import React, { useEffect, useState, useRef } from "react";
import { LoaderCircle } from "lucide-react";
import Camera from "./Camera";
import { toast } from "sonner";
import { chatSession } from "@/utils/GeminiAiModel";
import { db } from "@/utils/db";
import { useUser } from "@clerk/nextjs";
import moment from "moment/moment";
import { UserAnswer } from "@/utils/schema";
import { useRouter } from "next/navigation";
import NProgress from 'nprogress';
import useSpeechToText from 'react-hook-speech-to-text';

function RecordAnswer({
  mockInterviewQuestion,
  activeQuestionIndex,
  interviewData,
  setActiveQuestionIndex
}) {
  const [userAnswer, setUserAnswer] = useState("");
  const [allAnswers, setAllAnswers] = useState({});
  const [answerMode, setAnswerMode] = useState("voice");
  const { user } = useUser();
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const processedResultsCount = useRef(0);

  const {
    error,
    interimResult,
    isRecording,
    results,
    startSpeechToText,
    stopSpeechToText,
  } = useSpeechToText({
    continuous: true,
    useLegacyResults: false,
    speechRecognitionProperties: {
      interimResults: true,
      lang: navigator?.language || "en-US",
    },
  });

  useEffect(() => {
    if (results.length > processedResultsCount.current) {
      const newResults = results.slice(processedResultsCount.current);
      processedResultsCount.current = results.length;

      const newText = newResults.map((r) => r.transcript).join(" ").trim();
      if (newText) {
        setUserAnswer((prev) =>
          prev ? prev.trim() + " " + newText : newText
        );
      }
    }
  }, [results]);

  useEffect(() => {
    setUserAnswer(allAnswers[activeQuestionIndex] || "");
    processedResultsCount.current = results.length;
  }, [activeQuestionIndex]);

  useEffect(() => {
    setAllAnswers((prev) => ({
      ...prev,
      [activeQuestionIndex]: userAnswer,
    }));
  }, [userAnswer, activeQuestionIndex]);

  const toggleRecording = () => {
    if (isRecording) {
      stopSpeechToText();
    } else {
      startSpeechToText();
    }
  };

  const handleAnswerSubmit = () => {
    if (isRecording) stopSpeechToText();
    if (!userAnswer.trim() || userAnswer.trim().length < 3) {
      toast("Please provide at least a few words before submitting.");
      return;
    }
    updateAnswer(userAnswer.trim());
  };

  const updateAnswer = async (answerText) => {
    if (!interviewData || !mockInterviewQuestion[activeQuestionIndex]) {
      toast("Interview data not loaded yet.");
      return;
    }

    setLoading(true);

    const feedbackPrompt = `Question: ${mockInterviewQuestion[activeQuestionIndex]?.question}, User answer: ${answerText}. Based on the question and user answer, please provide a JSON response with a rating (1-10), feedback, and a suggested improved answer and area of improve. The JSON should have 'rating', 'feedback', 'suggested_answer', and 'area_of_improve' fields only.`;

    try {
      const result = await chatSession.sendMessage(feedbackPrompt);
      const mockJsonResp = result.response.text().replace("```json", "").replace("```", "");
      const jsonFeedbackResp = JSON.parse(mockJsonResp);

      await db.insert(UserAnswer).values({
        mockIdRef: interviewData.mockId,
        question: mockInterviewQuestion[activeQuestionIndex]?.question,
        userAnswer: answerText,
        rating: jsonFeedbackResp?.rating || "0",
        feedback: jsonFeedbackResp?.feedback || "No feedback available",
        improvmentArea: jsonFeedbackResp?.area_of_improve || "No improvement area",
        correctAnswer: jsonFeedbackResp?.suggested_answer || "No suggested answer",
        userEmail: user?.primaryEmailAddress?.emailAddress || "unknown",
        createdAt: moment().format(),
      });

      toast("Answer Recorded Successfully");
    } catch (err) {
      toast("Failed to process answer feedback.");
    } finally {
      setLoading(false);
    }
  };

  const handleEndInterview = () => {
    if (interviewData?.mockId) {
      NProgress.start();
      router.push(`/dashboard/interview/${interviewData.mockId}/feedback`);
    } else {
      toast("Mock Interview ID is missing");
    }
  };

  const displayText = isRecording && interimResult
    ? (userAnswer ? userAnswer.trim() + " " + interimResult : interimResult)
    : userAnswer;

  return (
    <div className="flex justify-center items-center flex-col mt-5 mb-10">

      {error && (
        <p className="text-red-500 mb-4 text-sm text-center max-w-lg">
          Speech Error: {typeof error === "string" ? error : error?.message || "Unknown error"}
        </p>
      )}

      <Camera />

      <div className="flex flex-wrap justify-center gap-2 mt-8 mb-4 p-4 glass border border-white/10 rounded-xl">
        <button
          onClick={() => setAnswerMode("voice")}
          className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium transition-all ${answerMode === "voice"
            ? "bg-primary text-background"
            : "text-muted-foreground hover:text-foreground"
            }`}
        >
          <Mic size={15} /> Voice Answer
        </button>
        <button
          onClick={() => {
            setAnswerMode("text");
            if (isRecording) stopSpeechToText();
          }}
          className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium transition-all ${answerMode === "text"
            ? "bg-primary text-background"
            : "text-muted-foreground hover:text-foreground"
            }`}
        >
          <Keyboard size={15} /> Edit / Type Answer
        </button>
      </div>

      {answerMode === "voice" && (
        <div className="w-full flex flex-col items-center gap-3 mb-6">
          <Button
            variant="ghost"
            className="border border-primary w-full md:w-[60%] bg-black text-sm md:text-base"
            onClick={toggleRecording}
            disabled={loading}
          >
            {isRecording ? (
              <h2 className="text-red-500 flex gap-2 items-center">
                <StopCircle size={18} /> Stop Recording
              </h2>
            ) : (
              <h2 className="text-primary flex gap-2 items-center">
                <Mic size={18} /> {userAnswer ? "Add to Answer" : "Record Answer"}
              </h2>
            )}
          </Button>
          {isRecording && (
            <p className="text-sm text-primary font-medium animate-pulse max-w-lg text-center">
              {interimResult ? `Listening: "${interimResult}"` : "Listening... speak now"}
            </p>
          )}
        </div>
      )}

      <div className="w-full max-w-2xl flex flex-col gap-3">
        <textarea
          value={displayText}
          onChange={(e) => setUserAnswer(e.target.value)}
          placeholder={answerMode === "voice" ? "Your spoken answer will appear here..." : "Type your answer here..."}
          rows={6}
          disabled={loading}
          className="w-full rounded-xl bg-white/5 border border-white/10 focus:border-primary/60 focus:outline-none text-foreground text-sm p-4 resize-none transition-all placeholder:text-muted-foreground"
        />
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">{userAnswer.length} characters</span>
          <Button
            onClick={handleAnswerSubmit}
            disabled={userAnswer.trim().length < 3 || loading}
            className="bg-primary text-background hover:bg-primary/90 neon-glow font-semibold flex gap-2"
          >
            {loading ? <LoaderCircle className="animate-spin w-4 h-4" /> : <Send size={15} />}
            Submit Answer
          </Button>
        </div>
      </div>

      <div className="flex gap-8 justify-center items-center mt-8">
        {activeQuestionIndex > 0 && (
          <Button onClick={() => setActiveQuestionIndex(activeQuestionIndex - 1)}>Prev</Button>
        )}
        {activeQuestionIndex !== mockInterviewQuestion?.length - 1 && (
          <Button onClick={() => setActiveQuestionIndex(activeQuestionIndex + 1)}>Next</Button>
        )}
        {interviewData?.mockId && activeQuestionIndex === mockInterviewQuestion?.length - 1 && (
          <Button onClick={handleEndInterview}>End Interview</Button>
        )}
      </div>

    </div>
  );
}

export default RecordAnswer;
