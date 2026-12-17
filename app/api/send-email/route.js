import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';
import { db } from '@/utils/db';
import { mockinterview } from '@/utils/schema';
import { eq } from 'drizzle-orm';
export async function POST(req) {
  try {
    const { recipientEmail, userName, mockId, averageRating, answeredQuestionsCount } = await req.json();

    if (!recipientEmail || !mockId) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 });
    }

    const result = await db.select().from(mockinterview).where(eq(mockinterview.mockId, mockId));
    
    if (result.length === 0) {
      return NextResponse.json({ success: false, error: "Interview not found" }, { status: 404 });
    }

    const { jobPosition, jobExperience } = result[0];

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_ADDRESS,
        pass: process.env.EMAIL_PASS_KEY,
      },
    });

    const htmlContent = `
      <div style="background-color: #203037; padding: 40px; font-family: 'Share Tech', sans-serif; color: white; border-radius: 12px; max-width: 600px; margin: 0 auto; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Share+Tech&display=swap');
        </style>
        <h1 style="font-weight: bold; text-align: center; color: white; margin-bottom: 30px; font-size: 28px;">
          Your Interview Results
        </h1>
        <p style="font-size: 16px; line-height: 1.6; margin-bottom: 25px;">
          Hi ${userName}, <br/><br/>
          Fantastic job completing your mock interview! Here is a summary of your recent session:
        </p>
        
        <div style="background-color: rgba(255,255,255,0.05); padding: 25px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.1); margin-bottom: 30px;">
          <ul style="list-style-type: none; padding: 0; margin: 0; font-size: 16px;">
            <li style="margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 10px;">
              <strong style="font-weight: bold; color: #83ecd9;">Job Role:</strong> &nbsp;&nbsp;${jobPosition}
            </li>
            <li style="margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 10px;">
              <strong style="font-weight: bold; color: #83ecd9;">Experience Required:</strong> &nbsp;&nbsp;${jobExperience} Years
            </li>
            <li style="margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 10px;">
              <strong style="font-weight: bold; color: #83ecd9;">Questions Answered:</strong> &nbsp;&nbsp;${answeredQuestionsCount}
            </li>
            <li style="margin-bottom: 5px;">
              <strong style="font-weight: bold; color: #83ecd9;">Overall Rating/Score:</strong> &nbsp;&nbsp;<span style="font-size: 18px; font-weight: bold;">${averageRating}/10</span>
            </li>
          </ul>
        </div>
        
        <p style="font-size: 15px; text-align: center; color: rgba(255,255,255,0.8); line-height: 1.5;">
          To review individual feedback for your correct answers and areas of improvement, please log in to your MockMate AI dashboard.
        </p>
        
        <div style="text-align: center; margin-top: 40px; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 20px;">
          <p style="font-size: 12px; color: rgba(255,255,255,0.5);">
            &copy; ${new Date().getFullYear()} MockMate AI. All rights reserved.
          </p>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `MockMate AI <${process.env.EMAIL_ADDRESS}>`,
      to: recipientEmail,
      subject: 'MockMate AI: Your Interview Results are Ready!',
      html: htmlContent,
    });

    return NextResponse.json({ success: true, message: 'Email sent successfully' });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
