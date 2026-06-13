// OpenAI API Client Mock & Real Integration Helper
import { ChatMessage } from './mockData';

interface DiagnosticState {
  systemType: 'heating' | 'cooling' | null;
  turningOn: boolean | null;
  isEmergency: boolean | null;
  address: string | null;
  timeSlot: string | null;
}

// Simple rule-based chatbot for zero-setup HVAC diagnostic interviews
export function getMockAIResponse(history: ChatMessage[]): { response: string; updatedState: DiagnosticState } {
  const state: DiagnosticState = {
    systemType: null,
    turningOn: null,
    isEmergency: null,
    address: null,
    timeSlot: null
  };

  // Analyze historical user messages to extract info (naive slot filling)
  history.forEach((msg, idx) => {
    if (msg.sender !== 'user') return;
    const text = msg.text.toLowerCase();

    // 1. Heating or Cooling?
    if (text.includes('ac') || text.includes('air') || text.includes('cooling') || text.includes('cold') || text.includes('hot air')) {
      state.systemType = 'cooling';
    } else if (text.includes('furnace') || text.includes('heating') || text.includes('heat') || text.includes('heater') || text.includes('boiler') || text.includes('cold air')) {
      state.systemType = 'heating';
    }

    // 2. Turning on?
    if (text.includes('turning on') || text.includes('dead') || text.includes('won\'t turn') || text.includes('does not turn') || text.includes('nothing happens')) {
      state.turningOn = false;
    } else if (text.includes('is blowing') || text.includes('fan works') || text.includes('turns on') || text.includes('blowing air')) {
      state.turningOn = true;
    }

    // 3. Emergency?
    if (text.includes('emergency') || text.includes('urgent') || text.includes('freezing') || text.includes('no heat') || text.includes('baby') || text.includes('elderly')) {
      state.isEmergency = true;
    } else if (text.includes('no emergency') || text.includes('can wait') || text.includes('not urgent')) {
      state.isEmergency = false;
    }

    // 4. Address? (Simple checks for numbers and street keywords)
    const addressPattern = /\d+\s+[a-zA-Z0-9\s]+(street|st|ave|avenue|rd|road|way|drive|dr|court|ct|lane|ln)/i;
    const match = msg.text.match(addressPattern);
    if (match) {
      state.address = match[0];
    } else if (idx >= 6 && text.length > 8 && !text.includes('yes') && !text.includes('no') && text.includes(' ')) {
      // Fallback: if user responds to the address prompt with a text block
      state.address = msg.text;
    }

    // 5. Time preference?
    if (text.includes('morning') || text.includes('afternoon') || text.includes('am') || text.includes('pm') || text.includes('monday') || text.includes('tuesday') || text.includes('wednesday') || text.includes('tomorrow') || text.includes('today')) {
      state.timeSlot = msg.text;
    }
  });

  // Decide the next message based on empty slots
  let response = '';

  if (!state.systemType) {
    response = "I can help diagnose your HVAC issue. First, is this system a heating system (like a furnace) or a cooling system (like an air conditioner)?";
  } else if (state.turningOn === null) {
    response = state.systemType === 'cooling'
      ? "Got it, a cooling issue. Is the thermostat/system turning on at all, or is it completely dead?"
      : "Understood, a heating issue. Is the heater/furnace sparking/turning on at all, or is it completely dead?";
  } else if (state.isEmergency === null) {
    response = "Okay. Is this an emergency situation (e.g. extreme temperatures indoors, or vulnerable housemates present) or can it be scheduled during regular business hours?";
  } else if (!state.address) {
    response = "Thank you. What is the address of the property where the service is needed?";
  } else if (!state.timeSlot) {
    response = "Perfect. We service that area! What date and time (e.g. Monday morning or Thursday afternoon) works best for a technician visit?";
  } else {
    // All info collected, prompt for booking creation
    const serviceName = state.systemType === 'cooling' ? 'AC Repair' : 'Furnace Repair';
    response = `Excellent! I have all the details. Based on what you described, I suggest scheduling an **${serviceName}** service. 

**Summary of Details:**
- **Issue:** ${state.systemType === 'cooling' ? 'Cooling system' : 'Heating system'} not working properly (Turning on: ${state.turningOn ? 'Yes' : 'No'})
- **Emergency:** ${state.isEmergency ? 'Yes, emergency dispatch needed' : 'No, scheduled service'}
- **Address:** ${state.address}
- **Preferred Time:** ${state.timeSlot}

Would you like to book this appointment right now? Please click the **'Book Service Now'** button below to finalize.`;
  }

  return { response, updatedState: state };
}

// OpenAI API Call (Real client logic placeholder)
export async function getAIReceptionistResponse(
  messages: ChatMessage[],
  apiKey?: string
): Promise<{ text: string; collectedData?: any }> {
  // If no OpenAI API Key, fallback to mock rule-based logic
  if (!apiKey && typeof process !== 'undefined' && !process.env.NEXT_PUBLIC_OPENAI_API_KEY) {
    const { response } = getMockAIResponse(messages);
    return { text: response };
  }

  // Real OpenAI fetch implementation if keys exist
  try {
    const systemPrompt = `You are a virtual HVAC receptionist for FieldFlow HVAC. 
Your goal is to gather diagnostic information from a customer seeking service. 
You must ask these diagnostic questions one-by-one:
1. Is this a heating or cooling system?
2. Is the system turning on at all?
3. Is there an emergency (elderly, infants, freezing temperatures)?
4. What is their service address?
5. What preferred date/time works?
Once all details are collected, summarize them nicely and tell the user they can finalize the booking by clicking the Book Now button. Keep responses professional, warm, and brief.`;

    const apiMessages = [
      { role: 'system', content: systemPrompt },
      ...messages.map(m => ({
        role: m.sender === 'user' ? 'user' : 'assistant',
        content: m.text
      }))
    ];

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey || process.env.NEXT_PUBLIC_OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: apiMessages,
        temperature: 0.7
      })
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.statusText}`);
    }

    const data = await response.json();
    return { text: data.choices[0].message.content };
  } catch (error) {
    console.error('Error fetching from OpenAI, falling back to mock:', error);
    const { response } = getMockAIResponse(messages);
    return { text: `${response} (OpenAI key failed, using mock assistant)` };
  }
}
