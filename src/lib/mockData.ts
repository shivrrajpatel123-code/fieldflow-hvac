// HVAC App Data Interfaces
export interface Business {
  id: string;
  name: string;
  ownerName: string;
  phone: string;
  email: string;
  serviceArea: string;
  servicesOffered: string[];
  businessHours: {
    weekday: string;
    weekend: string;
  };
  notificationPreferences: {
    email: boolean;
    sms: boolean;
  };
}

export interface Technician {
  id: string;
  businessId: string;
  name: string;
  phone: string;
  email: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

export interface Customer {
  id: string;
  businessId: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  createdAt: string;
}

export interface Booking {
  id: string;
  businessId: string;
  customerId?: string;
  serviceType: 'AC Repair' | 'Furnace Repair' | 'Tune-Up' | 'Installation Estimate' | 'Emergency Service';
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  customerAddress: string;
  description: string;
  preferredDate: string;
  preferredTime: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  technicianId?: string;
  revenue?: number;
  createdAt: string;
}

export interface ReviewRequest {
  id: string;
  businessId: string;
  bookingId: string;
  customerName: string;
  customerPhone: string;
  status: 'pending' | 'sent' | 'failed';
  sentAt?: string;
  createdAt: string;
}

export interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export interface AIConversation {
  id: string;
  businessId: string;
  sessionId: string;
  messages: ChatMessage[];
  status: 'active' | 'converted_to_booking';
  createdAt: string;
}

// Initial UUID Constants for linking
const MOCK_BUSINESS_ID = 'b151e550-9c1a-4934-bc2c-cf800e84b80b';

const TECH_IDS = {
  dave: 't1111111-1111-1111-1111-111111111111',
  sarah: 't2222222-2222-2222-2222-222222222222',
  alex: 't3333333-3333-3333-3333-333333333333'
};

const CUSTOMER_IDS = {
  john: 'c1111111-1111-1111-1111-111111111111',
  lisa: 'c2222222-2222-2222-2222-222222222222',
  robert: 'c3333333-3333-3333-3333-333333333333',
  emily: 'c4444444-4444-4444-4444-444444444444'
};

// Seed Data Export
export const initialBusiness: Business = {
  id: MOCK_BUSINESS_ID,
  name: 'Apex Comfort HVAC',
  ownerName: 'James Apex',
  phone: '(555) 123-4567',
  email: 'owner@apexcomfort.com',
  serviceArea: 'Greater Metro Area, North Suburbs, East Hills',
  servicesOffered: ['AC Repair', 'Furnace Repair', 'Tune-Up', 'Installation Estimate', 'Emergency Service'],
  businessHours: {
    weekday: '08:00 AM - 05:00 PM',
    weekend: '09:00 AM - 02:00 PM'
  },
  notificationPreferences: {
    email: true,
    sms: true
  }
};

export const initialTechnicians: Technician[] = [
  {
    id: TECH_IDS.dave,
    businessId: MOCK_BUSINESS_ID,
    name: 'Dave Miller',
    phone: '(555) 987-6541',
    email: 'dave.miller@apexcomfort.com',
    status: 'active',
    createdAt: '2026-01-15T08:00:00Z'
  },
  {
    id: TECH_IDS.sarah,
    businessId: MOCK_BUSINESS_ID,
    name: 'Sarah Jenkins',
    phone: '(555) 987-6542',
    email: 'sarah.jenkins@apexcomfort.com',
    status: 'active',
    createdAt: '2026-02-10T09:30:00Z'
  },
  {
    id: TECH_IDS.alex,
    businessId: MOCK_BUSINESS_ID,
    name: 'Alex Rivera',
    phone: '(555) 987-6543',
    email: 'alex.rivera@apexcomfort.com',
    status: 'active',
    createdAt: '2026-04-01T10:00:00Z'
  }
];

export const initialCustomers: Customer[] = [
  {
    id: CUSTOMER_IDS.john,
    businessId: MOCK_BUSINESS_ID,
    name: 'John Doe',
    phone: '(555) 234-5678',
    email: 'john.doe@email.com',
    address: '123 Elm Street, Metro City, MC 12345',
    createdAt: '2026-03-10T11:00:00Z'
  },
  {
    id: CUSTOMER_IDS.lisa,
    businessId: MOCK_BUSINESS_ID,
    name: 'Lisa Smith',
    phone: '(555) 345-6789',
    email: 'lisa.smith@gmail.com',
    address: '456 Oak Avenue, North Suburbs, NS 23456',
    createdAt: '2026-04-12T14:30:00Z'
  },
  {
    id: CUSTOMER_IDS.robert,
    businessId: MOCK_BUSINESS_ID,
    name: 'Robert Chen',
    phone: '(555) 456-7890',
    email: 'robert.chen@outlook.com',
    address: '789 Pine Road, East Hills, EH 34567',
    createdAt: '2026-05-01T08:45:00Z'
  },
  {
    id: CUSTOMER_IDS.emily,
    businessId: MOCK_BUSINESS_ID,
    name: 'Emily Davis',
    phone: '(555) 567-8901',
    email: 'emily.davis@yahoo.com',
    address: '101 Maple Drive, Metro City, MC 12345',
    createdAt: '2026-06-02T13:20:00Z'
  }
];

export const initialBookings: Booking[] = [
  {
    id: 'b-001',
    businessId: MOCK_BUSINESS_ID,
    customerId: CUSTOMER_IDS.john,
    serviceType: 'AC Repair',
    customerName: 'John Doe',
    customerPhone: '(555) 234-5678',
    customerEmail: 'john.doe@email.com',
    customerAddress: '123 Elm Street, Metro City, MC 12345',
    description: 'AC unit is blowing warm air and making a loud rattling sound.',
    preferredDate: '2026-06-10',
    preferredTime: '09:00 AM - 12:00 PM',
    status: 'completed',
    technicianId: TECH_IDS.dave,
    revenue: 285.00,
    createdAt: '2026-06-09T08:32:00Z'
  },
  {
    id: 'b-002',
    businessId: MOCK_BUSINESS_ID,
    customerId: CUSTOMER_IDS.lisa,
    serviceType: 'Tune-Up',
    customerName: 'Lisa Smith',
    customerPhone: '(555) 345-6789',
    customerEmail: 'lisa.smith@gmail.com',
    customerAddress: '456 Oak Avenue, North Suburbs, NS 23456',
    description: 'Annual preventative maintenance check-up for the central AC system.',
    preferredDate: '2026-06-12',
    preferredTime: '01:00 PM - 04:00 PM',
    status: 'completed',
    technicianId: TECH_IDS.sarah,
    revenue: 129.00,
    createdAt: '2026-06-10T10:15:00Z'
  },
  {
    id: 'b-003',
    businessId: MOCK_BUSINESS_ID,
    customerId: CUSTOMER_IDS.robert,
    serviceType: 'Installation Estimate',
    customerName: 'Robert Chen',
    customerPhone: '(555) 456-7890',
    customerEmail: 'robert.chen@outlook.com',
    customerAddress: '789 Pine Road, East Hills, EH 34567',
    description: 'Interested in upgrading to a high-efficiency heat pump system.',
    preferredDate: '2026-06-14',
    preferredTime: '10:00 AM - 01:00 PM',
    status: 'confirmed',
    technicianId: TECH_IDS.alex,
    createdAt: '2026-06-11T16:40:00Z'
  },
  {
    id: 'b-004',
    businessId: MOCK_BUSINESS_ID,
    customerId: CUSTOMER_IDS.emily,
    serviceType: 'Emergency Service',
    customerName: 'Emily Davis',
    customerPhone: '(555) 567-8901',
    customerEmail: 'emily.davis@yahoo.com',
    customerAddress: '101 Maple Drive, Metro City, MC 12345',
    description: 'Furnace won\'t spark. We have no heat and it\'s dropping below 50 degrees inside.',
    preferredDate: '2026-06-15',
    preferredTime: '08:00 AM - 10:00 AM',
    status: 'pending',
    createdAt: '2026-06-13T10:20:00Z'
  },
  {
    id: 'b-005',
    businessId: MOCK_BUSINESS_ID,
    serviceType: 'AC Repair',
    customerName: 'Marcus Aurelius',
    customerPhone: '(555) 888-9999',
    customerEmail: 'marcus@philosophy.com',
    customerAddress: '88 Rome Way, Metro City, MC 12345',
    description: 'Thermostat displays screen but AC compressor does not turn on outside.',
    preferredDate: '2026-06-16',
    preferredTime: '02:00 PM - 05:00 PM',
    status: 'pending',
    createdAt: '2026-06-13T15:10:00Z'
  }
];

export const initialReviewRequests: ReviewRequest[] = [
  {
    id: 'rev-001',
    businessId: MOCK_BUSINESS_ID,
    bookingId: 'b-001',
    customerName: 'John Doe',
    customerPhone: '(555) 234-5678',
    status: 'sent',
    sentAt: '2026-06-10T13:00:00Z',
    createdAt: '2026-06-10T12:30:00Z'
  },
  {
    id: 'rev-002',
    businessId: MOCK_BUSINESS_ID,
    bookingId: 'b-002',
    customerName: 'Lisa Smith',
    customerPhone: '(555) 345-6789',
    status: 'pending',
    createdAt: '2026-06-13T09:00:00Z'
  }
];

export const initialAIConversations: AIConversation[] = [
  {
    id: 'chat-001',
    businessId: MOCK_BUSINESS_ID,
    sessionId: 'sess-1',
    messages: [
      { sender: 'ai', text: 'Hello! Welcome to Apex Comfort HVAC Receptionist. How can I help you today?', timestamp: '2026-06-13T09:00:00Z' },
      { sender: 'user', text: 'My AC is blowing hot air. Can I get someone to look at it?', timestamp: '2026-06-13T09:00:30Z' },
      { sender: 'ai', text: 'I can certainly help you schedule a technician. Is this a heating or cooling system?', timestamp: '2026-06-13T09:01:00Z' },
      { sender: 'user', text: 'Cooling, it\'s an air conditioner.', timestamp: '2026-06-13T09:01:15Z' },
      { sender: 'ai', text: 'Thank you. Is the indoor air blower system turning on, or is the entire system dead?', timestamp: '2026-06-13T09:01:40Z' },
      { sender: 'user', text: 'The fan inside is blowing air but the outdoor unit isn\'t turning on.', timestamp: '2026-06-13T09:02:10Z' },
      { sender: 'ai', text: 'Got it. Is this an active emergency (e.g. extreme heat with elderly/infants present)?', timestamp: '2026-06-13T09:02:35Z' },
      { sender: 'user', text: 'No, it\'s warm but not an absolute emergency.', timestamp: '2026-06-13T09:02:50Z' },
      { sender: 'ai', text: 'Understood. Could you please share your service address so I can confirm you are in our area?', timestamp: '2026-06-13T09:03:15Z' },
      { sender: 'user', text: '555 Oak St, North Suburbs', timestamp: '2026-06-13T09:03:40Z' },
      { sender: 'ai', text: 'Perfect, you are in our service area. What date and time slot (e.g., Morning or Afternoon) would work best for us to visit?', timestamp: '2026-06-13T09:04:10Z' },
      { sender: 'user', text: 'Monday morning, June 15th works.', timestamp: '2026-06-13T09:04:30Z' },
      { sender: 'ai', text: 'Great. I have gathered the details. I recommend booking an **AC Repair** service. Would you like me to book this for you now?', timestamp: '2026-06-13T09:05:00Z' }
    ],
    status: 'active',
    createdAt: '2026-06-13T09:00:00Z'
  }
];
