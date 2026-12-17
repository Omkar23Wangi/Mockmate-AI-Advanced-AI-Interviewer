import Image from 'next/image';
import React, { useRef, useEffect, useState } from 'react';
import Webcam from 'react-webcam';

function Camera() {
  const webcamRef = useRef(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const requestPermissions = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        stream.getTracks().forEach(track => track.stop());
      } catch (err) {
        setError("Camera & Microphone access is required. Please enable permissions.");

      }
    };

    requestPermissions();
  }, []);

  return (
    <div>
      <div className="flex flex-col justify-center items-center bg-secondary rounded-lg p-4 mt-5 ml-4 border border-gray-300">
        <Image src={'/cam.png'} width={150} height={150} className="absolute" alt="Camera Icon" />
        <Webcam
          mirrored={true}
          audio={false}
          style={{
            height: 300,
            width: '150%',
            zIndex: 10
          }}
        />
      </div>
    </div>
  );
}

export default Camera;
