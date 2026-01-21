"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Send, Mic, Bot, User } from "lucide-react"
import { cn } from "@/lib/utils"

interface Message {
  id: number
  content: string
  sender: "user" | "ai"
  timestamp: string
}

const initialMessages: Message[] = [
  {
    id: 1,
    content: "Hello! I am your AI farming assistant. How can I help you today?",
    sender: "ai",
    timestamp: "10:00 AM",
  },
  {
    id: 2,
    content: "What is the best time to irrigate my wheat crop?",
    sender: "user",
    timestamp: "10:02 AM",
  },
  {
    id: 3,
    content: "Based on current weather conditions (28°C, low humidity), I recommend irrigating your wheat crop early morning between 6-8 AM or evening after 5 PM. This minimizes water loss due to evaporation. Your soil moisture level appears adequate, but the next irrigation should be in 2-3 days.",
    sender: "ai",
    timestamp: "10:02 AM",
  },
]

export function AdvisoryChat() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState("")

  const handleSend = () => {
    if (!input.trim()) return

    const newMessage: Message = {
      id: messages.length + 1,
      content: input,
      sender: "user",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    }

    setMessages([...messages, newMessage])
    setInput("")

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: messages.length + 2,
        content: "Thank you for your question. Let me analyze your farm data and provide you with the best recommendation. Based on your location and current crop conditions, I suggest...",
        sender: "ai",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      }
      setMessages((prev) => [...prev, aiResponse])
    }, 1000)
  }

  return (
    <Card className="flex h-[600px] flex-col">
      <CardHeader className="border-b">
        <CardTitle className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Bot className="h-4 w-4 text-primary-foreground" />
          </div>
          Farm Advisory Chat
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col p-0">
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex gap-3",
                  message.sender === "user" ? "flex-row-reverse" : "flex-row"
                )}
              >
                <Avatar className={cn(
                  "h-8 w-8",
                  message.sender === "ai" ? "bg-primary" : "bg-accent"
                )}>
                  <AvatarFallback className={message.sender === "ai" ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"}>
                    {message.sender === "ai" ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
                  </AvatarFallback>
                </Avatar>
                <div
                  className={cn(
                    "max-w-[80%] rounded-2xl px-4 py-3",
                    message.sender === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground"
                  )}
                >
                  <p className="text-sm">{message.content}</p>
                  <p className={cn(
                    "mt-1 text-xs",
                    message.sender === "user" ? "text-primary-foreground/70" : "text-muted-foreground"
                  )}>
                    {message.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        <div className="border-t p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              handleSend()
            }}
            className="flex gap-2"
          >
            <Input
              placeholder="Ask about farming, weather, crops..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1"
            />
            <Button type="button" variant="outline" size="icon">
              <Mic className="h-4 w-4" />
              <span className="sr-only">Voice input</span>
            </Button>
            <Button type="submit" size="icon">
              <Send className="h-4 w-4" />
              <span className="sr-only">Send message</span>
            </Button>
          </form>
        </div>
      </CardContent>
    </Card>
  )
}
