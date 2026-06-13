'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useDb } from '../../../context/DbContext';
import { ChatMessage } from '../../../lib/mockData';
import { getMockAIResponse, getAIReceptionistResponse } from '../../../lib/openai';

export default function AIReceptionistSandboxPage() {
  const { addBooking } = useDb();

  const [sessionId] = useState(() => `sess-${Math.floor(Math.random() * 100000)}`);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'ai',
      text: "Hello! Welcome to Comfort HVAC Receptionist. How can I help you today?",
      timestamp: new Date().toISOString()
    }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [openAIKey, setOpenAIKey] = useState('');
  
  // Realtime slot values
  const [slots, setSlots] = useState<{
    systemType: string | null;
    turningOn: boolean | null;
    isEmergency: boolean | null;
    address: string | null;
    timeSlot: string | null;
  }>({
    systemType: null,
    turningOn: null,
    isEmergency: null,
    address: null,
    timeSlot: null
  });

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat window
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Extract slots in real time
  useEffect(() => {
    // Analyze message history using slot filler logic
    const { updatedState } = getMockAIResponse(messages);
    setSlots(updatedState);
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    const userMsg: ChatMessage = {
      sender: 'user',
      text: userInput,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMsg]);
    setUserInput('');
    setIsLoading(true);

    // Call OpenAI real or mock helper
    try {
      const response = await getAIReceptionistResponse([...messages, userMsg], openAIKey);
      
      setMessages(prev => [...prev, {
        sender: 'ai',
        text: response.text,
        timestamp: new Date().toISOString()
      }]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, {
        sender: 'ai',
        text: "I'm having trouble connecting right now, but I can still help you book. Please check back shortly.",
        timestamp: new Date().toISOString()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateBookingFromChat = () => {
    // Check required parameters before auto booking
    const serviceType = slots.systemType === 'cooling' ? 'AC Repair' as const : 'Furnace Repair' as const;
    const name = "AI Captured Client";
    const phone = "(555) 000-0000";
    const email = "ai-lead@captured.com";
    const address = slots.address || "Captured Address";
    const date = new Date().toISOString().split('T')[0]; // today
    const time = slots.timeSlot || "08:00 AM - 12:00 PM";
    const description = `Captured via AI Receptionist. System status: ${slots.turningOn ? 'Turning on' : 'Dead'}. Emergency: ${slots.isEmergency ? 'Yes' : 'No'}.`;

    addBooking({
      serviceType,
      customerName: name,
      customerPhone: phone,
      customerEmail: email,
      customerAddress: address,
      description,
      preferredDate: date,
      preferredTime: time
    });

    alert("Booking successfully registered on your dashboard! Check 'Bookings' to accept or dispatch technicians.");
  };

  const isFullyBookable = slots.systemType && slots.address && slots.timeSlot;

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto w-full">
      <div>
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">AI Receptionist Sandbox</h1>
        <p className="text-slate-500 text-xs mt-0.5">Test the customer-facing AI lead capture bot. Observe real-time diagnostic checklist extractions.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Column 1: Chat Window Mockup (Span 7) */}
        <div className="lg:col-span-7 bg-white border border-slate-100 rounded-2xl shadow-xl overflow-hidden flex flex-col h-[520px] justify-between">
          
          {/* Chat Header */}
          <div className="bg-slate-900 text-white px-5 py-3.5 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>
              <div>
                <span className="font-bold text-xs">Apex Comfort Virtual Assistant</span>
                <p className="text-[10px] text-slate-400">Diagnostic chatbot online</p>
              </div>
            </div>
            <span className="text-[10px] bg-slate-800 text-slate-300 font-semibold px-2 py-0.5 rounded-full border border-slate-700">
              Demo Sandbox
            </span>
          </div>

          {/* Chat Output Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50">
            {messages.map((msg, index) => {
              const isAI = msg.sender === 'ai';
              return (
                <div key={index} className={`flex ${isAI ? 'justify-start' : 'justify-end'}`}>
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${isAI ? 'bg-white border border-slate-100 text-slate-800 rounded-tl-none shadow-sm' : 'bg-blue-600 text-white rounded-tr-none shadow-md shadow-blue-500/10'}`}
                  >
                    {msg.text}
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-100 text-slate-500 rounded-2xl px-4 py-2.5 text-xs rounded-tl-none flex items-center space-x-1.5 shadow-sm">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-75"></span>
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-150"></span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input Form */}
          <form onSubmit={handleSendMessage} className="border-t border-slate-100 p-3.5 flex gap-2 bg-white">
            <input
              type="text"
              placeholder="Describe your heating/cooling issue here..."
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/25 text-xs bg-slate-50"
            />
            <button
              type="submit"
              disabled={isLoading || !userInput.trim()}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition disabled:opacity-50"
            >
              Send
            </button>
          </form>

        </div>

        {/* Column 2: Status Slots & Settings (Span 5) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Diagnostic Checklists Slots Extracted */}
          <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm space-y-4">
            <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2">Diagnostic Data Extractor</h3>
            
            <div className="space-y-3.5 text-xs">
              {/* Slot 1: Heating/Cooling */}
              <div className="flex items-center justify-between">
                <span className="text-slate-500">System Category:</span>
                <span className={`font-bold px-2 py-0.5 rounded-full border ${slots.systemType ? 'bg-blue-50 text-blue-600 border-blue-100' : 'bg-slate-50 text-slate-400 border-slate-100'}`}>
                  {slots.systemType ? slots.systemType : 'Waiting...'}
                </span>
              </div>

              {/* Slot 2: System Status */}
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Indoor Blower Status:</span>
                <span className={`font-bold px-2 py-0.5 rounded-full border ${slots.turningOn !== null ? 'bg-blue-50 text-blue-600 border-blue-100' : 'bg-slate-50 text-slate-400 border-slate-100'}`}>
                  {slots.turningOn === null ? 'Waiting...' : slots.turningOn ? 'Turning On' : 'Completely Dead'}
                </span>
              </div>

              {/* Slot 3: Emergency Status */}
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Emergency Dispatch:</span>
                <span className={`font-bold px-2 py-0.5 rounded-full border ${slots.isEmergency !== null ? (slots.isEmergency ? 'bg-red-50 text-red-600 border-red-100' : 'bg-green-50 text-green-600 border-green-100') : 'bg-slate-50 text-slate-400 border-slate-100'}`}>
                  {slots.isEmergency === null ? 'Waiting...' : slots.isEmergency ? 'Yes, Urgent' : 'No Emergency'}
                </span>
              </div>

              {/* Slot 4: Address */}
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Service Address:</span>
                <span className={`font-medium max-w-[200px] truncate text-slate-700 ${!slots.address ? 'text-slate-400 font-bold' : ''}`}>
                  {slots.address ? slots.address : 'Waiting...'}
                </span>
              </div>

              {/* Slot 5: Preferred Time Slot */}
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Date/Time Choice:</span>
                <span className={`font-medium max-w-[200px] truncate text-slate-700 ${!slots.timeSlot ? 'text-slate-400 font-bold' : ''}`}>
                  {slots.timeSlot ? slots.timeSlot : 'Waiting...'}
                </span>
              </div>
            </div>

            {/* Auto Booking Button Action */}
            <div className="pt-2 border-t border-slate-100">
              <button
                onClick={handleCreateBookingFromChat}
                disabled={!isFullyBookable}
                className={`w-full text-center font-bold py-3 px-4 rounded-xl text-xs shadow-md transition ${isFullyBookable ? 'bg-green-600 hover:bg-green-700 text-white shadow-green-500/10 cursor-pointer animate-pulse' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`}
              >
                {isFullyBookable ? '✓ Convert to Active Booking' : 'Gather Data to Auto-Book'}
              </button>
            </div>
          </div>

          {/* Sandbox settings API keys config */}
          <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm space-y-4">
            <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2 font-mono">OpenAI Settings</h3>
            
            <div className="space-y-3">
              <p className="text-[10px] text-slate-400 leading-relaxed">
                By default, this chat uses mock diagnostic workflows. To test actual ChatGPT NLP slot filling, paste your token key below.
              </p>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">OpenAI API Key</label>
                <input
                  type="password"
                  placeholder="sk-proj-..."
                  value={openAIKey}
                  onChange={(e) => setOpenAIKey(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/25 text-xs bg-slate-50"
                />
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
