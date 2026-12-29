import { useEffect, useRef, useState } from 'react'
import { Send, Mic, Paperclip, ChevronDown, Radio } from 'lucide-react'
import QuickChips from '../components/QuickChips'
import MessageBubble from '../components/MessageBubble'
import { playStreamElementsTTS } from '../utils/tts'

function ChatPage() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [isRecording, setIsRecording] = useState(false)
  const accumulatedTranscript = useRef('')

  const recognitionRef = useRef(null)

  // -------------------------------
  // INIT WEB SPEECH API
  // -------------------------------
  useEffect(() => {
    if (typeof window === 'undefined') return
    
    console.log('Initializing speech recognition...')
    
    // Check if browser supports speech recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    
    if (!SpeechRecognition) {
      console.error('Speech recognition not supported in this browser')
      alert('Speech recognition is not supported in your browser. Please use Chrome, Edge, or another modern browser.')
      return
    }

    try {
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = true
      recognitionRef.current.interimResults = true
      recognitionRef.current.lang = 'en-US'

      recognitionRef.current.onstart = () => {
        console.log('Speech recognition started')
        setIsRecording(true)
      }

      recognitionRef.current.onend = () => {
        console.log('Speech recognition ended')
        setIsRecording(false)
        // Don't restart automatically
      }

      recognitionRef.current.onresult = (event) => {
        console.log('Speech recognition result received')
        
        // Get the current transcript
        const currentTranscript = Array.from(event.results)
          .map((result) => result[0].transcript)
          .join('')
          
        // Update the input with the accumulated text plus new transcript
        accumulatedTranscript.current = currentTranscript
        setInput(accumulatedTranscript.current)
      }

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error)
        setIsRecording(false)
        
        let errorMessage = 'Error accessing microphone: '
        
        // Handle standard Web Speech API errors
        if (event.error) {
          switch(event.error) {
            case 'not-allowed':
            case 'permission-denied':
              errorMessage = 'Microphone access was denied. Please allow microphone access in your browser settings.'
              break
            case 'audio-capture':
              errorMessage = 'No microphone was found. Please ensure a microphone is connected.'
              break
            case 'aborted':
              errorMessage = 'Microphone access was aborted.'
              break
            case 'network':
              errorMessage = 'Network error occurred while accessing the microphone.'
              break
            case 'service-not-allowed':
              errorMessage = 'Speech recognition service is not allowed.'
              break
            default:
              errorMessage = `Speech recognition error: ${event.error}`
          }
        } else if (event.message) {
          errorMessage = event.message
        } else {
          errorMessage = 'An unknown error occurred with the microphone.'
        }
        
        console.error('Speech recognition error details:', {
          error: event.error,
          message: event.message,
          name: event.name
        })
        
        alert(errorMessage)
      }
      
      console.log('Speech recognition initialized successfully')
      
    } catch (error) {
      console.error('Error initializing speech recognition:', error)
      alert(`Failed to initialize speech recognition: ${error.message}`)
    }

    return () => {
      if (recognitionRef.current) {
        console.log('Cleaning up speech recognition')
        recognitionRef.current.stop()
      }
    }
  }, [])

  // -------------------------------
  // HANDLE FINAL STT OUTPUT
  // -------------------------------
  const handleFinalSpeech = async (text) => {
    if (!text.trim()) return

    // Add user message to chat
    const userMessage = { id: Date.now(), text, isUser: true }
    setMessages(prev => [...prev, userMessage])
    setInput('')

    try {
      // Validate input before sending to API
      if (!text || text.trim().length === 0) {
        throw new Error('Input text cannot be empty')
      }

      if (text.length > 4000) {
        throw new Error('Input text is too long (max 4000 characters)')
      }

      // Call health assistant API (backend endpoint that wraps health_assistant_base.py)
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 30000) // 30 second timeout

      const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000'
      const response = await fetch(`${apiBaseUrl}/health/assistant`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ 
          query: text.trim(),
          model: 'gemini-2.5-flash'
        }),
        signal: controller.signal
      })

      clearTimeout(timeoutId)

      // Handle HTTP response errors
      if (!response) {
        throw new Error('No response received from server')
      }

      if (response.status === 404) {
        throw new Error('Health assistant endpoint not found. Please check backend configuration.')
      }

      if (response.status === 429) {
        throw new Error('Too many requests. Please wait a moment before trying again.')
      }

      if (response.status >= 500) {
        throw new Error('Server error. Please try again later.')
      }

      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(`HTTP ${response.status}: ${errorText || 'Unknown error'}`)
      }

      // Parse JSON response with validation
      let data
      try {
        data = await response.json()
      } catch (parseError) {
        throw new Error('Invalid response format from server')
      }

      // Validate response structure
      if (!data || typeof data !== 'object') {
        throw new Error('Invalid response data structure')
      }

      if (!data.response && !data.error) {
        throw new Error('No response content received from AI')
      }

      // Handle API-level errors
      if (data.error) {
        throw new Error(`AI Error: ${data.error}`)
      }

      // Validate response content
      const aiResponseText = data.response || ''
      if (typeof aiResponseText !== 'string') {
        throw new Error('Invalid response format from AI')
      }

      if (aiResponseText.trim().length === 0) {
        throw new Error('AI returned empty response')
      }
      
      // Add validated AI response to chat
      const aiMessage = { 
        id: Date.now() + 1, 
        text: aiResponseText, 
        isUser: false,
        timestamp: new Date().toISOString()
      }
      
      setMessages(prev => [...prev, aiMessage])
      
      // Enhanced TTS using StreamElements Joanna model
      await playStreamElementsTTS(aiResponseText)
      
      // Don't restart listening automatically - user will click mic again if needed
      console.log('Speech recognition remains off until user clicks mic button')
      
    } catch (error) {
      console.error('Error in handleFinalSpeech:', error)
      
      // Enhanced error handling with specific error types
      let errorMessage = 'Sorry, there was an error processing your request.'
      let shouldRetry = false
      
      // Network-related errors
      if (error.name === 'AbortError') {
        errorMessage = 'Request timed out. The AI took too long to respond. Please try again.'
        shouldRetry = true
      } else if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
        errorMessage = 'Network error. Please check your internet connection and try again.'
        shouldRetry = true
      } else if (error.message.includes('Input text cannot be empty')) {
        errorMessage = 'Please speak or type a health question before sending.'
      } else if (error.message.includes('too long')) {
        errorMessage = 'Your message is too long. Please keep it under 4000 characters.'
      } else if (error.message.includes('endpoint not found')) {
        errorMessage = 'Backend service is not properly configured. Please contact support.'
      } else if (error.message.includes('Too many requests')) {
        errorMessage = 'You\'ve made too many requests. Please wait a moment and try again.'
        shouldRetry = true
      } else if (error.message.includes('Server error')) {
        errorMessage = 'The AI service is temporarily unavailable. Please try again in a few minutes.'
        shouldRetry = true
      } else if (error.message.includes('AI Error:')) {
        errorMessage = `AI processing error: ${error.message.replace('AI Error: ', '')}`
      } else if (error.message.includes('Invalid response')) {
        errorMessage = 'Received an invalid response from the AI service. Please try again.'
        shouldRetry = true
      } else if (error.message.includes('empty response')) {
        errorMessage = 'The AI didn\'t provide a response. Please rephrase your question.'
        shouldRetry = true
      }
      
      // Add error message to chat with retry hint
      const errorChatMessage = { 
        id: Date.now() + 2, 
        text: errorMessage + (shouldRetry ? ' (You can try again)' : ''), 
        isUser: false,
        isError: true,
        timestamp: new Date().toISOString()
      }
      
      setMessages(prev => [...prev, errorChatMessage])
    }
  }

  // -------------------------------
  // MANUAL SEND BUTTON / ENTER KEY
  // -------------------------------
  const handleSend = () => {
    if (!input.trim()) return
    handleFinalSpeech(input)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleChipClick = (label) => {
    setInput(label)
  }

  // -------------------------------
  // MIC TOGGLE
  // -------------------------------
  const handleMicClick = () => {
    if (!recognitionRef.current) {
      console.error('Speech recognition not initialized')
      alert('Speech recognition is not available. Please try refreshing the page.')
      return
    }

    if (isRecording) {
      try {
        recognitionRef.current.stop()
        setIsRecording(false)
        console.log('Speech recognition stopped by user')
        
        // Process the final accumulated text when stopping
        if (accumulatedTranscript.current.trim()) {
          console.log('Final accumulated transcript:', accumulatedTranscript.current)
          handleFinalSpeech(accumulatedTranscript.current)
          accumulatedTranscript.current = '' // Reset for next time
        }
      } catch (error) {
        console.error('Error stopping speech recognition:', error)
        setIsRecording(false) // Ensure state is updated even if stop fails
      }
    } else {
      try {
        setInput('') // Clear input when starting new recording
        recognitionRef.current.start()
        // Don't set isRecording here - let the onstart event handle it
        console.log('Speech recognition start requested')
      } catch (error) {
        console.error('Error starting speech recognition:', error)
        let errorMessage = 'Could not start microphone: '
        
        if (error.name === 'NotAllowedError') {
          errorMessage += 'Microphone access was denied. Please allow microphone access in your browser settings.'
        } else if (error.name === 'NotFoundError') {
          errorMessage += 'No microphone found. Please ensure a microphone is connected.'
        } else {
          errorMessage += error.message
        }
        
        alert(errorMessage)
      }
    }
  }

  return (
    <div className="h-full flex flex-col">
      {/* Messages */}
      {messages.length > 0 && (
        <div className="flex-1 overflow-y-auto max-w-4xl mx-auto w-full px-6 py-6">
          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg.text} isUser={msg.isUser} />
          ))}
        </div>
      )}

      {/* Input Section */}
      <div
        className={`flex flex-col items-center justify-center ${
          messages.length > 0 ? 'mt-auto pb-6' : 'flex-1'
        } px-6`}
      >
        {messages.length === 0 && (
          <div className="text-center mb-8">
            <h1 className="text-6xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Adhira
            </h1>
            <p className="text-gray-400 text-lg">How can I help you today?</p>
          </div>
        )}

        {/* Quick Chips */}
        <div className="mb-6 w-full max-w-3xl">
          <QuickChips onChipClick={handleChipClick} />
        </div>

        {/* Input Box */}
        <div className="w-full max-w-3xl">
          <div className="bg-[#0a0e1a] border border-[#1a2332] rounded-2xl p-4 shadow-2xl">
            <div className="flex items-center gap-3">
              <button className="p-2 rounded-lg hover:bg-[#1a2332] transition-colors text-gray-400 hover:text-white">
                <Paperclip className="w-5 h-5" />
              </button>

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="What do you want to know?"
                className="flex-1 bg-transparent text-white placeholder-gray-500 outline-none text-lg"
              />

              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg hover:bg-[#1a2332] transition-colors text-gray-400 hover:text-white text-sm">
                  <Radio className="w-4 h-4" />
                  <span>Auto</span>
                  <ChevronDown className="w-4 h-4" />
                </button>

                {/* MIC BUTTON */}
                <button
                  onClick={handleMicClick}
                  className={`p-2.5 rounded-full transition-all ${
                    isRecording
                      ? 'bg-red-500/20 text-red-400'
                      : 'bg-[#1a2332] hover:bg-[#252d3d] text-gray-400 hover:text-white'
                  }`}
                >
                  <Mic className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ChatPage