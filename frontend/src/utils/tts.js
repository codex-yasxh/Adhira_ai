// Text-to-Speech utility functions
export const playStreamElementsTTS = async (text) => {
  try {
    // StreamElements TTS API endpoint (free) with Joanna voice
    const response = await fetch(`https://api.streamelements.com/kappa/v2/speech?voice=Joanna&text=${encodeURIComponent(text)}`)
    
    if (!response.ok) {
      throw new Error('TTS request failed')
    }
    
    // Convert response to blob and play
    const audioBlob = await response.blob()
    const audioUrl = URL.createObjectURL(audioBlob)
    const audio = new Audio(audioUrl)
    
    audio.play()
    
    // Clean up URL after playback
    audio.onended = () => URL.revokeObjectURL(audioUrl)
    
  } catch (error) {
    console.error('TTS Error:', error)
    // Fallback to browser TTS if StreamElements fails
    if (window.speechSynthesis) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.voice = window.speechSynthesis.getVoices().find(voice => voice.name.includes('Female')) || null
      utterance.rate = 0.9
      window.speechSynthesis.speak(utterance)
    }
  }
}
