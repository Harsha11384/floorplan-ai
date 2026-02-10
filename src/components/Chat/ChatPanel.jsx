import { useState } from "react";
import steps from "../../chatbot/steps";
import { normalizeRequirements } from "../../utils/normalizeRequirements";

function ChatPanel({ onComplete }) { 
  // Track which question we are on
  const [currentStep, setCurrentStep] = useState(0);

  // Store chat messages
  const [messages, setMessages] = useState([
    { sender: "bot", text: steps[0].question },
  ]);

  // Input box value
  const [input, setInput] = useState("");

  // Store all user answers
  const [answers, setAnswers] = useState({});

  /**
   * handleSend
   * Runs when user clicks the "Send" button
   */
  const handleSend = () => {
    // Prevent empty messages
    if (!input.trim()) return;

    // 1. Create user message
    const userMessage = {
      sender: "user",
      text: input,
    };

    // 2. Save answer for current step
    const stepKey = steps[currentStep].key;
    const updatedAnswers = {
      ...answers,
      [stepKey]: input,
    };
    setAnswers(updatedAnswers);

    // 3. Add user message to chat
    const updatedMessages = [...messages, userMessage];

    // 4. Decide next action
    if (currentStep < steps.length - 1) {
      // Move to next question
      const nextStep = currentStep + 1;

      updatedMessages.push({
        sender: "bot",
        text: steps[nextStep].question,
      });

      setCurrentStep(nextStep);
    } else {
  const normalizedData = normalizeRequirements(updatedAnswers);

  console.log("FINAL NORMALIZED REQUIREMENTS:", normalizedData);
  onComplete(normalizedData);

  updatedMessages.push({
    sender: "bot",
    text:
      "Perfect! I have collected all your requirements. " +
      "Generating your floor plan now.",
  });
}


    // 5. Update messages and clear input
    setMessages(updatedMessages);
    setInput("");
  };

  return (
    <div className="h-full flex flex-col bg-white border-r">
      {/* Step Indicator */}
      <div className="px-4 py-3 border-b">
        <p className="text-sm text-gray-600">
          Step {currentStep + 1} of {steps.length}
        </p>
        <div className="w-full h-2 bg-gray-200 rounded mt-2">
          <div
            className="h-2 bg-blue-500 rounded"
            style={{
              width: `${((currentStep + 1) / steps.length) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 text-sm">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={
              msg.sender === "bot"
                ? "text-left text-gray-700"
                : "text-right text-blue-600"
            }
          >
            {msg.text}
          </div>
        ))}
      </div>

      {/* Input Box */}
      <div className="p-4 border-t flex gap-2">
        <input
  type="text"
  value={input}
  onChange={(e) => setInput(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  }}
  placeholder="Type your answer here..."
  className="flex-1 px-3 py-2 border rounded focus:outline-none focus:ring focus:ring-blue-200"
/>

        <button
          onClick={handleSend}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default ChatPanel;
