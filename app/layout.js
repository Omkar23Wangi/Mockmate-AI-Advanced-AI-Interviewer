import localFont from "next/font/local";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "sonner";
import AddNewInterview from "./dashboard/_components/AddNewInterview";
import NextTopLoader from 'nextjs-toploader';

const shareTech = localFont({
  src: "../public/font/ShareTech-Regular.ttf",
  variable: "--font-share-tech",
});

export const metadata = {
  title: "MockMate AI",
  description: "Created by Omkar Wangi",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
    <html lang="en">
      <body
        className={`${shareTech.variable} font-sans antialiased`}
      >
        <NextTopLoader color="#83ecd9" showSpinner={false} />
        <Toaster/>
     
        {children}
      </body>
    </html>
    </ClerkProvider>
  );
}
