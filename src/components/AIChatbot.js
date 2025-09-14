import React, { useState } from 'react';

export default function AIChatbot() {
  const [messages, setMessages] = useState([{ from: 'bot', text: "Hi! I'm here to tell you about Alaicharan. Ask me anything about my skills, projects, or experience!" }]);
  const [input, setInput] = useState('');

  // Personal information and responses
  const personalInfo = {
    name: "Alaicharan",
    title: "AI/ML Enthusiast & Full-Stack Developer",
    skills: ["Python", "Machine Learning", "React", "Node.js", "Tailwind CSS", "JavaScript", "HTML/CSS", "Git"],
    projects: [
      {
        title: "AI Customer Support Chatbot",
        description: "A custom AI chatbot answering customer queries using OpenAI embeddings and natural language processing."
      },
      {
        title: "Handwritten Digit Recognition",
        description: "MNIST digit classification using neural networks in Python with TensorFlow/Keras."
      },
      {
        title: "Portfolio Website",
        description: "This unique React + Tailwind portfolio with an embedded AI chatbot and 3D effects."
      }
    ],
    experience: "Passionate about creating intelligent solutions and innovative web experiences. I love working with AI/ML technologies and building modern web applications.",
    interests: ["Artificial Intelligence", "Machine Learning", "Web Development", "Data Science", "UI/UX Design"],
    location: "India",
    education: "Engineering in Computer Science"
  };

  function generateResponse(userInput) {
    const input = userInput.toLowerCase();
    
    // Greeting responses
    if (input.includes('hello') || input.includes('hi') || input.includes('hey')) {
      return `Hello! I'm Alaicharan's AI assistant. I can tell you about his skills, projects, experience, and more. What would you like to know?`;
    }
    
    // Name questions
    if (input.includes('name') || input.includes('who are you')) {
      return `I'm Alaicharan's AI assistant! Alaicharan is a ${personalInfo.title} who loves creating intelligent solutions and innovative web experiences.`;
    }
    
    // Skills questions
    if (input.includes('skill') || input.includes('technology') || input.includes('programming')) {
      return `Alaicharan's main skills include: ${personalInfo.skills.join(', ')}. He's particularly passionate about AI/ML and full-stack web development.`;
    }
    
    // Project questions
    if (input.includes('project') || input.includes('work') || input.includes('portfolio')) {
      return `Here are some of Alaicharan's key projects:\n\n${personalInfo.projects.map((p, i) => `${i + 1}. ${p.title}: ${p.description}`).join('\n\n')}`;
    }
    
    // Experience questions
    if (input.includes('experience') || input.includes('background') || input.includes('about')) {
      return `${personalInfo.experience} He's currently focused on AI/ML technologies and building modern web applications with React and Node.js.`;
    }
    
    // Interest questions
    if (input.includes('interest') || input.includes('passion') || input.includes('hobby')) {
      return `Alaicharan is passionate about: ${personalInfo.interests.join(', ')}. He loves exploring new technologies and creating innovative solutions.`;
    }
    
    // Contact questions
    if (input.includes('contact') || input.includes('reach') || input.includes('email') || input.includes('phone')) {
      return `You can reach Alaicharan through the contact form on this website! He's always interested in discussing new opportunities and collaborations.`;
    }
    
    // Education questions
    if (input.includes('education') || input.includes('degree') || input.includes('study')) {
      return `Alaicharan has a background in ${personalInfo.education} and is continuously learning about new technologies, especially in AI/ML and web development.`;
    }
    
    // Location questions
    if (input.includes('where') || input.includes('location') || input.includes('based')) {
      return `Alaicharan is based in ${personalInfo.location} and works on various projects in AI/ML and web development.`;
    }
    
    // Specific technology questions
    if (input.includes('python') || input.includes('react') || input.includes('node') || input.includes('javascript')) {
      return `Yes! Alaicharan works with ${input.includes('python') ? 'Python' : input.includes('react') ? 'React' : input.includes('node') ? 'Node.js' : 'JavaScript'}. He uses these technologies to build modern web applications and AI/ML solutions.`;
    }
    
    // AI/ML specific questions
    if (input.includes('ai') || input.includes('machine learning') || input.includes('ml') || input.includes('artificial intelligence')) {
      return `Alaicharan is passionate about AI/ML! He works on projects like handwritten digit recognition, AI chatbots, and other machine learning applications. He's always exploring new AI technologies and frameworks.`;
    }
    
    // Portfolio questions
    if (input.includes('website') || input.includes('portfolio') || input.includes('site')) {
      return `This portfolio website is one of Alaicharan's projects! It's built with React, Tailwind CSS, and features 3D effects, an AI chatbot, and a modern design. It showcases his skills in frontend development and UI/UX design.`;
    }
    
    // Collaboration questions
    if (input.includes('hire') || input.includes('work') || input.includes('job') || input.includes('collaborate')) {
      return `Alaicharan is always open to new opportunities! He's interested in AI/ML projects, web development, and innovative tech solutions. You can reach out through the contact form to discuss potential collaborations.`;
    }
    
    // Default response
    return `That's an interesting question! Alaicharan is a ${personalInfo.title} who specializes in ${personalInfo.skills.slice(0, 3).join(', ')}. Feel free to ask about his skills, projects, or experience!`;
  }

  function sendMessage() {
    if (!input.trim()) return;
    setMessages([...messages, { from: 'user', text: input }]);
    
    // Generate intelligent response
    setTimeout(() => {
      const response = generateResponse(input);
      setMessages(msgs => [...msgs, { from: 'bot', text: response }]);
    }, 1000);
    setInput('');
  }

  return (
    <section className="p-8 relative z-10 my-10">
      <h2 className="text-4xl mb-8 font-semibold text-center text-white glow-pulse">AI Chatbot About Me</h2>
      <div className="card-3d bg-slate-800/50 backdrop-blur-sm text-white max-w-2xl mx-auto rounded-2xl border border-cyan-500/20 p-6">
        <div className="h-80 overflow-y-auto mb-6 border border-cyan-500/30 rounded-xl p-4 bg-slate-700/30">
          {messages.map((msg, i) => (
            <div key={i} className={`mb-4 ${msg.from === 'user' ? 'text-right' : 'text-left'}`}>
              <span className={`inline-block px-4 py-3 rounded-xl max-w-xs ${
                msg.from === 'user' 
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white' 
                  : 'bg-slate-600 text-gray-200'
              }`}>
                {msg.text}
              </span>
            </div>
          ))}
        </div>
        <div className="flex gap-3">
          <input
            type="text"
            className="flex-1 p-3 rounded-xl border border-cyan-500/30 bg-slate-700/50 text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 focus:outline-none transition-all duration-300"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage()}
            placeholder="Ask me anything about Alaicharan..."
          />
          <button 
            className="btn-3d px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl hover:from-cyan-400 hover:to-blue-400 transition-all duration-300 flex items-center gap-2" 
            onClick={sendMessage}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
            Send
          </button>
        </div>
      </div>
    </section>
  );
}
