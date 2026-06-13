'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Business,
  Technician,
  Customer,
  Booking,
  ReviewRequest,
  AIConversation,
  ChatMessage,
  initialBusiness,
  initialTechnicians,
  initialCustomers,
  initialBookings,
  initialReviewRequests,
  initialAIConversations
} from '../lib/mockData';

interface DbContextType {
  business: Business | null;
  technicians: Technician[];
  customers: Customer[];
  bookings: Booking[];
  reviewRequests: ReviewRequest[];
  aiConversations: AIConversation[];
  isAuthenticated: boolean;
  currentUserEmail: string | null;
  
  // Auth actions
  login: (email: string) => boolean;
  signup: (email: string, businessData: Omit<Business, 'id' | 'email'>) => void;
  logout: () => void;
  onboardBusiness: (businessData: Omit<Business, 'id' | 'email'>) => void;
  
  // Database actions
  updateBusiness: (data: Partial<Business>) => void;
  addTechnician: (name: string, phone: string, email: string) => void;
  updateTechnicianStatus: (id: string, status: 'active' | 'inactive') => void;
  addBooking: (bookingData: {
    serviceType: Booking['serviceType'];
    customerName: string;
    customerPhone: string;
    customerEmail: string;
    customerAddress: string;
    description: string;
    preferredDate: string;
    preferredTime: string;
  }) => Booking;
  updateBookingStatus: (id: string, status: Booking['status'], revenue?: number) => void;
  assignTechnician: (bookingId: string, technicianId: string) => void;
  rescheduleBooking: (bookingId: string, date: string, time: string) => void;
  cancelBooking: (bookingId: string) => void;
  sendReviewRequest: (bookingId: string) => void;
  addAIConversation: (sessionId: string, initialMessage: ChatMessage) => void;
  appendAIChatMessage: (sessionId: string, message: ChatMessage, status?: AIConversation['status']) => void;
}

const DbContext = createContext<DbContextType | undefined>(undefined);

export function DbProvider({ children }: { children: React.ReactNode }) {
  const [business, setBusiness] = useState<Business | null>(null);
  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [reviewRequests, setReviewRequests] = useState<ReviewRequest[]>([]);
  const [aiConversations, setAiConversations] = useState<AIConversation[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [currentUserEmail, setCurrentUserEmail] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    if (typeof window === 'undefined') return;

    try {
      const storedBusiness = localStorage.getItem('ff_business');
      const storedTechs = localStorage.getItem('ff_technicians');
      const storedCustomers = localStorage.getItem('ff_customers');
      const storedBookings = localStorage.getItem('ff_bookings');
      const storedReviews = localStorage.getItem('ff_reviews');
      const storedChats = localStorage.getItem('ff_chats');
      const storedAuth = localStorage.getItem('ff_auth_state');
      const storedEmail = localStorage.getItem('ff_auth_email');

      if (storedBusiness) setBusiness(JSON.parse(storedBusiness));
      else {
        setBusiness(initialBusiness);
        localStorage.setItem('ff_business', JSON.stringify(initialBusiness));
      }

      if (storedTechs) setTechnicians(JSON.parse(storedTechs));
      else {
        setTechnicians(initialTechnicians);
        localStorage.setItem('ff_technicians', JSON.stringify(initialTechnicians));
      }

      if (storedCustomers) setCustomers(JSON.parse(storedCustomers));
      else {
        setCustomers(initialCustomers);
        localStorage.setItem('ff_customers', JSON.stringify(initialCustomers));
      }

      if (storedBookings) setBookings(JSON.parse(storedBookings));
      else {
        setBookings(initialBookings);
        localStorage.setItem('ff_bookings', JSON.stringify(initialBookings));
      }

      if (storedReviews) setReviewRequests(JSON.parse(storedReviews));
      else {
        setReviewRequests(initialReviewRequests);
        localStorage.setItem('ff_reviews', JSON.stringify(initialReviewRequests));
      }

      if (storedChats) setAiConversations(JSON.parse(storedChats));
      else {
        setAiConversations(initialAIConversations);
        localStorage.setItem('ff_chats', JSON.stringify(initialAIConversations));
      }

      if (storedAuth === 'true') {
        setIsAuthenticated(true);
        setCurrentUserEmail(storedEmail);
      }
    } catch (e) {
      console.error('Failed to load local storage state:', e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Helper helper to write to storage
  const saveToStorage = (key: string, data: any) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(key, JSON.stringify(data));
    }
  };

  // Auth Operations
  const login = (email: string): boolean => {
    setIsAuthenticated(true);
    setCurrentUserEmail(email);
    localStorage.setItem('ff_auth_state', 'true');
    localStorage.setItem('ff_auth_email', email);
    
    // If business doesn't exist, create a baseline default business
    if (!business) {
      const defaultBiz = { ...initialBusiness, email };
      setBusiness(defaultBiz);
      saveToStorage('ff_business', defaultBiz);
    }
    return true;
  };

  const signup = (email: string, businessData: Omit<Business, 'id' | 'email'>) => {
    setIsAuthenticated(true);
    setCurrentUserEmail(email);
    localStorage.setItem('ff_auth_state', 'true');
    localStorage.setItem('ff_auth_email', email);

    const newBiz: Business = {
      id: crypto.randomUUID(),
      email,
      ...businessData
    };
    setBusiness(newBiz);
    saveToStorage('ff_business', newBiz);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setCurrentUserEmail(null);
    localStorage.removeItem('ff_auth_state');
    localStorage.removeItem('ff_auth_email');
  };

  const onboardBusiness = (businessData: Omit<Business, 'id' | 'email'>) => {
    if (!business) return;
    const updatedBiz: Business = {
      ...business,
      ...businessData
    };
    setBusiness(updatedBiz);
    saveToStorage('ff_business', updatedBiz);
  };

  // Business Settings Update
  const updateBusiness = (data: Partial<Business>) => {
    if (!business) return;
    const updated = { ...business, ...data };
    setBusiness(updated);
    saveToStorage('ff_business', updated);
  };

  // Technician Operations
  const addTechnician = (name: string, phone: string, email: string) => {
    if (!business) return;
    const newTech: Technician = {
      id: crypto.randomUUID(),
      businessId: business.id,
      name,
      phone,
      email,
      status: 'active',
      createdAt: new Date().toISOString()
    };
    const updated = [...technicians, newTech];
    setTechnicians(updated);
    saveToStorage('ff_technicians', updated);
  };

  const updateTechnicianStatus = (id: string, status: 'active' | 'inactive') => {
    const updated = technicians.map(tech => 
      tech.id === id ? { ...tech, status } : tech
    );
    setTechnicians(updated);
    saveToStorage('ff_technicians', updated);
  };

  // Booking & CRM Operations
  const addBooking = (bookingData: {
    serviceType: Booking['serviceType'];
    customerName: string;
    customerPhone: string;
    customerEmail: string;
    customerAddress: string;
    description: string;
    preferredDate: string;
    preferredTime: string;
  }): Booking => {
    const bizId = business?.id || initialBusiness.id;
    
    // Check if customer exists in CRM, otherwise create one
    let targetCustomer = customers.find(
      c => c.phone.replace(/\D/g, '') === bookingData.customerPhone.replace(/\D/g, '')
    );

    if (!targetCustomer) {
      targetCustomer = {
        id: crypto.randomUUID(),
        businessId: bizId,
        name: bookingData.customerName,
        phone: bookingData.customerPhone,
        email: bookingData.customerEmail,
        address: bookingData.customerAddress,
        createdAt: new Date().toISOString()
      };
      const updatedCustomers = [...customers, targetCustomer];
      setCustomers(updatedCustomers);
      saveToStorage('ff_customers', updatedCustomers);
    }

    const newBooking: Booking = {
      id: `b-${Math.floor(1000 + Math.random() * 9000)}`, // easy readable ids
      businessId: bizId,
      customerId: targetCustomer.id,
      ...bookingData,
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    const updatedBookings = [newBooking, ...bookings];
    setBookings(updatedBookings);
    saveToStorage('ff_bookings', updatedBookings);
    return newBooking;
  };

  const updateBookingStatus = (id: string, status: Booking['status'], revenue?: number) => {
    const updated = bookings.map(b => {
      if (b.id === id) {
        const updateObj: Partial<Booking> = { status };
        if (status === 'completed') {
          // If completed, set a realistic service charge if revenue not provided
          updateObj.revenue = revenue || b.revenue || (b.serviceType === 'Emergency Service' ? 450 : b.serviceType === 'Installation Estimate' ? 0 : 185);
          
          // Also automatically add a pending review request for reviews automation page
          const existingReview = reviewRequests.find(r => r.bookingId === id);
          if (!existingReview) {
            const newRevRequest: ReviewRequest = {
              id: crypto.randomUUID(),
              businessId: b.businessId,
              bookingId: b.id,
              customerName: b.customerName,
              customerPhone: b.customerPhone,
              status: 'pending',
              createdAt: new Date().toISOString()
            };
            const updatedReviews = [...reviewRequests, newRevRequest];
            setReviewRequests(updatedReviews);
            saveToStorage('ff_reviews', updatedReviews);
          }
        }
        return { ...b, ...updateObj };
      }
      return b;
    });
    setBookings(updated);
    saveToStorage('ff_bookings', updated);
  };

  const assignTechnician = (bookingId: string, technicianId: string) => {
    const updated = bookings.map(b => 
      b.id === bookingId ? { ...b, technicianId, status: b.status === 'pending' ? 'confirmed' as const : b.status } : b
    );
    setBookings(updated);
    saveToStorage('ff_bookings', updated);
  };

  const rescheduleBooking = (bookingId: string, date: string, time: string) => {
    const updated = bookings.map(b => 
      b.id === bookingId ? { ...b, preferredDate: date, preferredTime: time } : b
    );
    setBookings(updated);
    saveToStorage('ff_bookings', updated);
  };

  const cancelBooking = (bookingId: string) => {
    const updated = bookings.map(b => 
      b.id === bookingId ? { ...b, status: 'cancelled' as const } : b
    );
    setBookings(updated);
    saveToStorage('ff_bookings', updated);
  };

  // Review Automations
  const sendReviewRequest = (bookingId: string) => {
    const updated = reviewRequests.map(r => 
      r.bookingId === bookingId 
        ? { ...r, status: 'sent' as const, sentAt: new Date().toISOString() } 
        : r
    );
    setReviewRequests(updated);
    saveToStorage('ff_reviews', updated);
  };

  // AI Conversations
  const addAIConversation = (sessionId: string, initialMessage: ChatMessage) => {
    const bizId = business?.id || initialBusiness.id;
    const newConv: AIConversation = {
      id: crypto.randomUUID(),
      businessId: bizId,
      sessionId,
      messages: [initialMessage],
      status: 'active',
      createdAt: new Date().toISOString()
    };
    const updated = [newConv, ...aiConversations];
    setAiConversations(updated);
    saveToStorage('ff_chats', updated);
  };

  const appendAIChatMessage = (sessionId: string, message: ChatMessage, status?: AIConversation['status']) => {
    const updated = aiConversations.map(conv => {
      if (conv.sessionId === sessionId) {
        const nextMessages = [...conv.messages, message];
        return {
          ...conv,
          messages: nextMessages,
          status: status || conv.status
        };
      }
      return conv;
    });
    setAiConversations(updated);
    saveToStorage('ff_chats', updated);
  };

  // Render dummy loading state during hydration
  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-slate-400 font-medium">Loading FieldFlow HVAC...</p>
        </div>
      </div>
    );
  }

  return (
    <DbContext.Provider
      value={{
        business,
        technicians,
        customers,
        bookings,
        reviewRequests,
        aiConversations,
        isAuthenticated,
        currentUserEmail,
        login,
        signup,
        logout,
        onboardBusiness,
        updateBusiness,
        addTechnician,
        updateTechnicianStatus,
        addBooking,
        updateBookingStatus,
        assignTechnician,
        rescheduleBooking,
        cancelBooking,
        sendReviewRequest,
        addAIConversation,
        appendAIChatMessage
      }}
    >
      {children}
    </DbContext.Provider>
  );
}

export function useDb() {
  const context = useContext(DbContext);
  if (context === undefined) {
    throw new Error('useDb must be used within a DbProvider');
  }
  return context;
}
