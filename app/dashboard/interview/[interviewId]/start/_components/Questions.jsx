import { Lightbulb, Volume2 } from 'lucide-react';
import React from 'react';
import { useState, useEffect } from 'react';

function Questions({ mockInterviewQuestion, activeQuestionIndex }) {


  const textToSpeach = (text) => {
    if ('speechSynthesis' in window) {
      const speech = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(speech);
    } else {
      alert('Sorry, your browser does not support text to speech');
    }
  };


  return mockInterviewQuestion && mockInterviewQuestion.length > 0 && activeQuestionIndex >= 0 && activeQuestionIndex < mockInterviewQuestion.length ? (
    <div className="p-7 border rounded-lg  border-gray-300 ">
      <div className="grid grid-cols-3 md:grid-cols-5 gap-3 md:gap-4">
        {mockInterviewQuestion.map((question, index) => (
          <div key={index} className="text-center text-xs md:text-sm">
            <h2 className={`px-2 py-2 border border-gray-400 rounded-full  whitespace-nowrap transition-colors ${activeQuestionIndex == index && 'bg-primary text-black'}`}>
              Question #{index + 1}
            </h2>
          </div>
        ))}
      </div>
      <h2 className="ml-2 text-md md:text-lg mt-10 font-bold">
        {mockInterviewQuestion[activeQuestionIndex]?.question}
        <Volume2 className="cursor-pointer mt-1" onClick={() => textToSpeach(mockInterviewQuestion[activeQuestionIndex]?.question)} />
      </h2>

      <div className="border rounded-lg p-5 bg-black mt-10">
        <h2 className="flex gap-2 items-center text-primary">
          <Lightbulb />
          <strong>Note:</strong>
        </h2>
        <h2 className="text-sm text-primary">{process.env.NEXT_PUBLIC_QUETION_NOTE}</h2>
      </div>
    </div>
  ) : (
    <div>No questions available or invalid index</div>
  );
}

export default Questions;
