import { User, Bot } from 'lucide-react'

function MessageBubble({ message, isUser }) {
  return (
    <div className={`flex gap-3 mb-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0">
          <Bot className="w-4 h-4 text-white" />
        </div>
      )}
      <div
        className={`max-w-[70%] rounded-2xl px-4 py-3 ${
          isUser
            ? 'bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/30'
            : 'bg-dark-card border border-dark-border'
        }`}
      >
        <p className="text-sm leading-relaxed">{message}</p>
        <span className="text-xs text-gray-400 mt-1 block">
          {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
      {isUser && (
        <div className="w-8 h-8 rounded-full bg-dark-card border border-dark-border flex items-center justify-center flex-shrink-0">
          <User className="w-4 h-4 text-gray-400" />
        </div>
      )}
    </div>
  )
}

export default MessageBubble

