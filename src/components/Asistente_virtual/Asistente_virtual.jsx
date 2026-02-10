import { useState, useRef, useEffect } from 'react'
import { X, Send, Minimize2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import './Asistente_virtual.css'
import chatLogo from '../../assets/images/chat-logo.png'

function AsistenteVirtual() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "I'm doing well, thank you! How can I help you today?",
      sender: 'assistant',
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (inputMessage.trim() === '') return

    const newMessage = {
      id: messages.length + 1,
      text: inputMessage,
      sender: 'user',
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    }

    setMessages([...messages, newMessage])
    setInputMessage('')

    // Simular respuesta del asistente
    setTimeout(() => {
      const assistantMessage = {
        id: messages.length + 2,
        text: "I'm here to help you with any questions about movies!",
        sender: 'assistant',
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      }
      setMessages(prev => [...prev, assistantMessage])
    }, 1000)
  }

  return (
    <div className="asistente-virtual-container">
      {/* Botón flotante */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            className="chat-toggle-btn"
            onClick={() => setIsOpen(true)}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <img src={chatLogo} alt="Chat Assistant" className="chat-logo" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Ventana de chat */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="chat-window"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            {/* Header del chat */}
            <div className="chat-header">
              <div className="chat-header-info">
                <img src={chatLogo} alt="Assistant" className="chat-header-avatar" />
                <div className="chat-header-text">
                  <h3>Assistant</h3>
                  <span className="status-online">Online</span>
                </div>
              </div>
              <div className="chat-header-actions">
                <button 
                  className="chat-action-btn"
                  onClick={() => setIsOpen(false)}
                  title="Minimize"
                >
                  <Minimize2 size={18} />
                </button>
                <button 
                  className="chat-action-btn"
                  onClick={() => setIsOpen(false)}
                  title="Close"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Mensajes */}
            <div className="chat-messages">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  className={`message ${message.sender}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {message.sender === 'assistant' && (
                    <img src={chatLogo} alt="Assistant" className="message-avatar" />
                  )}
                  <div className="message-content">
                    <div className="message-bubble">
                      {message.text}
                    </div>
                    <span className="message-time">{message.time}</span>
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input de mensaje */}
            <form className="chat-input-container" onSubmit={handleSendMessage}>
              <input
                type="text"
                className="chat-input"
                placeholder="Type your message..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
              />
              <button type="submit" className="chat-send-btn">
                <Send size={20} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default AsistenteVirtual
