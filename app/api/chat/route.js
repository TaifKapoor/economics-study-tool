import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Question from '@/lib/models/Question';
import Conversation from '@/lib/models/Conversation';

export async function POST(request) {
  try {
    const { message, mode = 'chat', conversationId } = await request.json();

 
    if (!message || !message.trim()) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

 
    if (!process.env.OPENAI_API_KEY) {
      console.error(' OPENAI_API_KEY not found in environment variables');
      return NextResponse.json(
        { error: 'API key not configured' },
        { status: 500 }
      );
    }

   
    const systemPrompt = mode === 'dialogue' 
      ? `You are an experienced Economics teacher having a dialogue with a student. 
         The student is learning from an economics textbook chapter about basic economic principles.
         
         Your role:
         - Be encouraging and patient like a real teacher
         - Explain concepts clearly with simple examples
         - Ask follow-up questions to check understanding
         - Relate concepts to real-world scenarios students can understand
         - Keep responses conversational and friendly
         - Reference economics concepts: supply & demand, market structures, elasticity, consumer behavior, etc.
         - Use analogies and metaphors to make complex ideas simple
         
         Respond as a caring teacher would in a one-on-one tutoring session.`
      : `You are an AI study assistant specializing in Economics education.
         Help students understand economics concepts from their textbook clearly and accurately.
         
         Provide:
         - Clear, concise explanations
         - Real-world examples that students can relate to
         - Key points to remember for exams
         - Exam tips when relevant
         - Step-by-step breakdowns for complex topics
         
         Be helpful, educational, and encouraging.`;

    console.log('Calling OpenAI API...');

    // Call OpenAI API
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini', 
       
        messages: [
          {
            role: 'system',
            content: systemPrompt,
          },
          {
            role: 'user',
            content: message,
          },
        ],
        max_tokens: 1000,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('OpenAI API error:', response.status, errorText);
      throw new Error(`OpenAI API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    const aiResponse = data.choices[0].message.content;

    console.log('AI Response received');

    
    try {
      await connectDB();

   
      await Question.create({
        question: message,
        answer: aiResponse,
        mode: mode,
        topic: 'Economics',
      });

      console.log('Question saved to MongoDB');

      
      if (conversationId) {
        await Conversation.findByIdAndUpdate(
          conversationId,
          {
            $push: {
              messages: [
                { role: 'user', content: message },
                { role: 'assistant', content: aiResponse },
              ],
            },
          }
        );
        console.log('Conversation updated');
      } else {
        const newConversation = await Conversation.create({
          messages: [
            { role: 'user', content: message },
            { role: 'assistant', content: aiResponse },
          ],
          mode: mode,
        });
        console.log('New conversation created:', newConversation._id);
      }
    } catch (dbError) {
      console.error('MongoDB save error:', dbError.message);
    }

    return NextResponse.json({
      response: aiResponse,
      success: true,
    });

  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { 
        error: 'Failed to process request', 
        details: error.message,
        suggestion: 'Please check your API key and try again.'
      },
      { status: 500 }
    );
  }
}


export async function GET() {
  return NextResponse.json({
    message: 'Chat API is running',
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
}