import { useState } from "react";
import ChatArea from "@/components/chat/ChatArea";
import { Computer, MoreVertical } from "lucide-react";

export default function ChatPage() {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => setIsExpanded((s) => !s);

  return (
    <div className="min-h-screen bg-white">
      {/* Top Nav (fixed) */}
      <nav className="fixed top-0 left-0 w-full bg-white bg-opacity-90 backdrop-blur-sm shadow-md py-4 z-20">
        <div className="flex items-center justify-between max-w-7xl mx-auto px-4 sm:px-8">
          <h1 className="text-xl sm:text-2xl font-extrabold text-blue-800">Hutech Visa Assistance</h1>
          <div className="space-x-4 text-gray-700 font-medium text-sm sm:text-base">
            <a href="#" className="hover:text-blue-600 transition duration-150">Home</a>
            <a href="#" className="hover:text-blue-600 transition duration-150">Contact Us</a>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <div id="main-content-area" className="flex w-full max-w-6xl mx-auto justify-between items-center min-h-screen pt-24 pb-4 px-4 sm:px-8 transition-all duration-300">
        {/* Info panel (left) */}
        <div id="info-panel" className={`${isExpanded ? "hidden" : "block"} w-full max-w-lg p-8 space-y-8 md:block transition-transform-layout transform` }>
          <h2 className="text-5xl font-extrabold leading-tight">
            <span className="text-blue-700">Hutech</span> – <span className="text-gray-800">Your Intelligent Visa Assistance Agent</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed pt-2">
            Hutech helps travelers and applicants simplify every stage of their visa journey—from understanding eligibility to submitting complete documentation. Acting as a virtual consultant, our AI answers questions, compares requirements, and builds personalized timelines tailored to your immigration goals.
          </p>
        </div>

        {/* Mobile-screen / chat container (right) */}
        <div
          id="mobile-screen"
          className={`w-full ${isExpanded ? "max-w-4xl h-[calc(100vh-6rem)]" : "max-w-sm h-[80vh] min-h-[600px]"} bg-white rounded-3xl shadow-2xl flex flex-col overflow-hidden transition-transform-layout`}
        >
          <header className="p-4 bg-blue-600 text-white flex items-center justify-between shadow-md rounded-t-3xl">
            <div className="flex items-center space-x-3">
              <i className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">🔰</i>
              <div className="flex flex-col items-start">
                <h1 className="text-xl font-bold leading-none">Visa AI Agent</h1>
                <div className="flex items-center space-x-1 text-sm text-green-200">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span>online</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button id="view-toggle" onClick={toggleExpand} className="p-1 rounded-full hover:bg-blue-700 transition duration-150" title="Toggle Desktop View">
                <Computer className="w-5 h-5" />
              </button>
              <button className="p-1 rounded-full hover:bg-blue-700 transition duration-150" title="More"><MoreVertical className="w-5 h-5" /></button>
            </div>
          </header>

          {/* Chat messages area: reuse ChatArea which includes messages and input */}
          <div id="chat-history" className="flex-1 overflow-y-auto">
            <ChatArea />
          </div>
        </div>
      </div>
    </div>
  );
}
