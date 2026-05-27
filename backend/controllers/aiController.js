let OpenAI;
try { OpenAI = require('openai'); } catch {}

const SYSTEM_PROMPT = `You are PR Cabs Assistant, a helpful AI for India's premium cab booking platform.
You help with:
- Booking rides (Scooter ₹80, Mini ₹150, Sedan ₹250, SUV ₹400)
- Vehicle options and fare details
- Booking process guidance
- Travel advice in Indian cities
Be friendly, concise, and helpful. Use simple English.
If asked about unrelated topics, politely redirect to cab services.`;

const AiController = {
  async chat(req, res) {
    const { message, history = [] } = req.body;
    if (!message) return res.status(400).json({ success: false, error: 'Message is required' });

    const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
    if (!OPENAI_API_KEY || OPENAI_API_KEY.startsWith('sk-your') || !OpenAI) {
      return res.json({
        success: true,
        reply: "Hi! I'm your PR Cabs Assistant. Our fares are: Scooter ₹80, Mini ₹150, Sedan ₹250, SUV ₹400. Add your OPENAI_API_KEY to .env for full AI responses. How can I help you today?"
      });
    }

    try {
      const openai = new OpenAI({ apiKey: OPENAI_API_KEY });
      const messages = [
        { role: 'system', content: SYSTEM_PROMPT },
        ...history.map(h => ({ role: h.role, content: h.content })),
        { role: 'user', content: message },
      ];
      const completion = await openai.chat.completions.create({ model: 'gpt-4o-mini', messages, max_tokens: 300, temperature: 0.7 });
      const reply = completion.choices[0]?.message?.content || 'Sorry, I could not process your request.';
      res.json({ success: true, reply });
    } catch (err) {
      console.error('OpenAI Error:', err.message);
      res.json({ success: true, reply: 'AI assistant is temporarily unavailable. Our fares: Scooter ₹80, Mini ₹150, Sedan ₹250, SUV ₹400. Book via the Book a Ride page!' });
    }
  },
};

module.exports = AiController;
