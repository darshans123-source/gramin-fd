import React, { useState } from 'react';
import { Bot, X, Send, Mic, Volume2, Globe, Sparkles, FileText, Search, Landmark, Map, HelpCircle } from 'lucide-react';
import { useGramin } from '../context/GraminContext';
import { INDIAN_LANGUAGES } from '../data';
import { useNavigate } from 'react-router-dom';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  actionButton?: {
    label: string;
    link: string;
  };
}

// Multilingual greeting and default responses
const MULTILINGUAL_RESPONSES: Record<string, {
  greeting: string;
  reportHelp: string;
  trackHelp: string;
  schemesHelp: string;
  mapHelp: string;
  defaultHelp: string;
}> = {
  kn: {
    greeting: 'ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಗ್ರಾಮೀಣ ಏಜೆಂಟ್ (Gramin Agent) AI ಸಹಾಯಕ. ಕುಡಿಯುವ ನೀರು, ಬೀದಿ ದೀಪಗಳು, ರಸ್ತೆಗಳು ಮತ್ತು ಪಂಚಾಯತ್ ಯೋಜನೆಗಳ ಬಗ್ಗೆ ನನಗೆ ಕೇಳಿ.',
    reportHelp: 'ಸಮಸ್ಯೆಯನ್ನು ವರದಿ ಮಾಡಲು (ನೀರು, ಬೀದಿ ದೀಪ, ರಸ್ತೆ), "ವರದಿ ಮಾಡಿ" ಬಟನ್ ಒತ್ತಿ. ಫೋಟೋ ಅಥವಾ ಧ್ವನಿ ನೀಡಬಹುದು!',
    trackHelp: 'ನಿಮ್ಮ ದೂರಿನ ಸ್ಥಿತಿಯನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಲು ದೂರು ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.',
    schemesHelp: 'ನರೇಗಾ (MGNREGA), ಪಿಎಂ-ಕಿಸಾನ್, ಜಲ ಜೀವನ್ ಮಿಷನ್ ಮತ್ತು ವಸತಿ ಯೋಜನೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
    mapHelp: 'ನಿಮ್ಮ ಗ್ರಾಮದ ನಕ್ಷೆ, ಶಾಲಾ ಕಟ್ಟಡಗಳು, ಆಸ್ಪತ್ರೆ ಮತ್ತು ನೀರಿನ ಟ್ಯಾಂಕ್ ನೋಡಿ.',
    defaultHelp: 'ಗ್ರಾಮೀಣ ಏಜೆಂಟ್ ನಿಮ್ಮ ಸೇವೆಯಲ್ಲಿದೆ. ಹೆಚ್ಚಿನ ಮಾಹಿತಿಗಾಗಿ ಆಯ್ಕೆ ಮಾಡಿ.'
  },
  hi: {
    greeting: 'नमस्ते! मैं आपका ग्रामीण एजेंट (Gramin Agent) AI सहायक हूँ। ग्राम पंचायत सेवाओं, पेयजल, सड़क और सरकारी योजनाओं के लिए मुझसे पूछें।',
    reportHelp: 'समस्या (जल आपूर्ति, स्ट्रीट लाइट, सड़क) की शिकायत दर्ज करने के लिए "शिकायत दर्ज करें" पर टैप करें।',
    trackHelp: 'अपनी शिकायत की स्थिति (Status) जांचने के लिए शिकायत नंबर दर्ज करें।',
    schemesHelp: 'मनरेगा (MGNREGA), पीएम-किसान और जल जीवन मिशन योजनाओं की जानकारी प्राप्त करें।',
    mapHelp: 'अपने गाँव का नक्शा (Map), स्कूल, अस्पताल और नल कनेक्शन देखें।',
    defaultHelp: 'ग्रामीण एजेंट आपकी सेवा में है। कृपया अपना प्रश्न पूछें।'
  },
  en: {
    greeting: 'Namaste! I am your Gramin Agent AI Assistant. How can I assist you with Gram Panchayat services, complaints, or government schemes today?',
    reportHelp: 'To report an issue (Water, Streetlight, Road, Drainage), tap "Report Issue". You can attach photos or record audio!',
    trackHelp: 'Track your complaint status using your Complaint Ticket ID.',
    schemesHelp: 'Explore MGNREGA, PM-KISAN, Jal Jeevan Mission, and PMAY Housing schemes.',
    mapHelp: 'View your Gram Panchayat interactive map with infrastructure markers.',
    defaultHelp: 'Gramin Agent is here to help. What would you like to do next?'
  },
  te: {
    greeting: 'నమస్కారం! నేను మీ గ్రామీణ ఏజెంట్ (Gramin Agent) AI సహాయకుడిని. గ్రామ పంచాయతీ సేవలు, తాగునీరు మరియు రోడ్ల సమస్యల గురించి నన్ను అడగండి.',
    reportHelp: 'సమస్యను నివేదించడానికి (మంచినీరు, వీధి దిపాలు, రోడ్లు) "సమస్యను సమర్పించు" పై క్లిక్ చేయండి.',
    trackHelp: 'మీ ఫిర్యాదు స్థితిని తనిఖీ చేయడానికి ఫిర్యాదు ఐడీని నమోదు చేయండి.',
    schemesHelp: 'MGNREGA, PM-KISAN మరియు ఉపాధి హామీ పథకాలను పరిశీలించండి.',
    mapHelp: 'గ్రామ మ్యాప్, పాఠశాలలు మరియు పిహెచ్‌సి కేంద్రాలను చూడండి.',
    defaultHelp: 'గ్రామీణ ఏజెంట్ మీకు సహాయం చేయడానికి సిద్ధంగా ఉన్నారు.'
  },
  ta: {
    greeting: 'வணக்கம்! நான் உங்கள் கிராமீன் ஏஜென்ட் (Gramin Agent) AI உதவியாளராவேன். கிராம பஞ்சாயத்து சேவைகள் பற்றி என்னிடம் கேளுங்கள்.',
    reportHelp: 'குடிநீர், தெருவிளக்கு மற்றும் சாலைப் புகார்களைப் பதிவு செய்ய "புகார் செய்" பட்டனை அழுத்தவும்.',
    trackHelp: 'உங்கள் புகாரின் நிலையைக் கண்டறிய புகார் எண்ணைப் பயன்படுத்தவும்.',
    schemesHelp: 'மகாத்மா காந்தி வேலைவாய்ப்பு, பிஎம்-கிசான் திட்டங்களைப் பார்க்கவும்.',
    mapHelp: 'கிராம வரைபடம் மற்றும் நீர் தேக்க தொட்டிகளைப் பார்க்கவும்.',
    defaultHelp: 'கிராமீன் ஏஜென்ட் உங்களுக்காகச் செயல்படுகிறார்.'
  },
  ml: {
    greeting: 'നമസ്കാരം! ഞാൻ നിങ്ങളുടെ ഗ്രാമീൺ ഏജന്റ് (Gramin Agent) AI സഹായിയാണ്. ഗ്രാമപഞ്ചായത്ത് സേവനങ്ങളെക്കുറിച്ച് ചോദിക്കൂ.',
    reportHelp: 'പരാതികൾ രജിസ്റ്റർ ചെയ്യാൻ (വെള്ളം, തെരുവ് വിളക്കുകൾ) "പരാതി നൽകുക" അമർത്തുക.',
    trackHelp: 'പരാതിയുടെ സ്ഥിതി പരിശോധിക്കാൻ കംപ്ലയിന്റ് ഐഡി ഉപയോഗിക്കൂ.',
    schemesHelp: 'തൊഴിലുറപ്പ് പദ്ധതി, പിഎം-കിസാൻ പദ്ധതി വിവരങ്ങൾ അറിയുക.',
    mapHelp: 'ഗ്രാമ ഭൂപടവും വിദ്യാലയങ്ങളും പരിശോധിക്കാം.',
    defaultHelp: 'ഗ്രാമീൺ ഏജന്റ് നിങ്ങളെ സഹായിക്കാൻ സജ്ജമാണ്.'
  },
  mr: {
    greeting: 'नमस्कार! मी तुमचा ग्रामीण एजंट (Gramin Agent) AI सहाय्यक आहे. ग्रामपंचायत सेवा, रस्ते आणि पाणीपुरवठ्याबद्दल मला विचारा.',
    reportHelp: 'तक्रार नोंदवण्यासाठी (पाणी, पथदिवे, रस्ते) "तक्रार नोंदवा" वर क्लिक करा.',
    trackHelp: 'तुमच्या तक्रारीची स्थिती (Status) पाहण्यासाठी तक्रार आयडी टाका.',
    schemesHelp: 'मनरेगा (MGNREGA), पीएम-किसान योजनांची माहिती मिळवा.',
    mapHelp: 'गावाचा नकाशा, शाळा आणि आरोग्य केंद्र पहा.',
    defaultHelp: 'ग्रामीण एजंट तुमच्या सेवेत हजर आहे.'
  }
};

export default function GraminAgent() {
  const navigate = useNavigate();
  const { language, setLanguage, complaints, showToast } = useGramin();
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);

  const langCode = MULTILINGUAL_RESPONSES[language] ? language : 'kn';
  const selectedLangObj = INDIAN_LANGUAGES.find(l => l.code === language) || INDIAN_LANGUAGES[0];
  const responses = MULTILINGUAL_RESPONSES[langCode] || MULTILINGUAL_RESPONSES['en'];

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm-1',
      sender: 'bot',
      text: responses.greeting,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const handleSend = (textToSend?: string) => {
    const query = textToSend || inputText;
    if (!query.trim()) return;

    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: timeStr
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputText('');

    // Generate Multilingual Smart AI Response
    setTimeout(() => {
      let botReply = '';
      let actionBtn: { label: string; link: string } | undefined = undefined;
      const lower = query.toLowerCase();

      if (lower.includes('report') || lower.includes('issue') || lower.includes('complaint') || lower.includes('ವರದಿ') || lower.includes('शिकायत') || lower.includes('புகார்')) {
        botReply = responses.reportHelp;
        actionBtn = { label: '📝 Open Report Issue Form', link: '/report' };
      } else if (lower.includes('track') || lower.includes('status') || lower.includes('gr-') || lower.includes('ಸ್ಥಿತಿ') || lower.includes('स्थिति')) {
        const found = complaints[0];
        botReply = `${responses.trackHelp} (e.g. #${found.id} "${found.title}": ${found.status})`;
        actionBtn = { label: `🔍 Track Ticket #${found.id}`, link: `/track/${found.id}` };
      } else if (lower.includes('scheme') || lower.includes('nrega') || lower.includes('kisan') || lower.includes('ಯೋಜನೆ') || lower.includes('योजना')) {
        botReply = responses.schemesHelp;
        actionBtn = { label: '🌾 Explore Rural Schemes', link: '/schemes' };
      } else if (lower.includes('info') || lower.includes('village') || lower.includes('map') || lower.includes('ಮಾಹಿತಿ') || lower.includes('जानकारी')) {
        botReply = responses.mapHelp;
        actionBtn = { label: '🏢 View Village Information Profile', link: '/village-info' };
      } else {
        botReply = `${responses.defaultHelp} ("${query}")`;
      }

      setMessages(prev => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          sender: 'bot',
          text: botReply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          actionButton: actionBtn
        }
      ]);
    }, 600);
  };

  const toggleMic = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      setIsListening(true);
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = language === 'kn' ? 'kn-IN' : language === 'hi' ? 'hi-IN' : language === 'te' ? 'te-IN' : language === 'ta' ? 'ta-IN' : 'en-US';
      recognition.start();

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputText(transcript);
        setIsListening(false);
        handleSend(transcript);
      };

      recognition.onerror = () => {
        setIsListening(false);
        showToast('Voice input listening: speak clearly into mic');
      };
    } else {
      setIsListening(!isListening);
      if (!isListening) {
        showToast('Simulating voice input in ' + selectedLangObj.name);
        setTimeout(() => {
          setIsListening(false);
          handleSend(language === 'kn' ? 'ಬೀದಿ ದೀಪ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ' : 'Street light issue in Ward 3');
        }, 2000);
      }
    }
  };

  const handleSpeakText = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'kn' ? 'kn-IN' : language === 'hi' ? 'hi-IN' : 'en-US';
      window.speechSynthesis.speak(utterance);
    } else {
      showToast('Playing audio output...');
    }
  };

  return (
    <>
      {/* Gramin Agent Drawer Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-[410px] max-w-[calc(100vw-2rem)] h-[580px] max-h-[calc(100vh-8rem)] bg-white rounded-[32px] shadow-2xl border border-slate-200 flex flex-col overflow-hidden z-[999] animate-in slide-in-from-bottom-5 duration-300">
          
          {/* Header */}
          <header className="p-4 bg-emerald-800 text-white flex justify-between items-center shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/20">
                <Bot size={24} className="text-emerald-200" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-extrabold text-base tracking-tight">Gramin Agent</h3>
                  <span className="bg-emerald-500/30 text-emerald-200 border border-emerald-400/30 text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-full">
                    Panchayat AI
                  </span>
                </div>
                <p className="text-[11px] text-emerald-200 font-medium">Smart Voice & Multilingual Assistant</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Language Selector */}
              <select
                value={language}
                onChange={(e) => {
                  const newLang = e.target.value;
                  setLanguage(newLang);
                  const langObj = INDIAN_LANGUAGES.find(l => l.code === newLang);
                  showToast(`Language set to ${langObj?.name} (${langObj?.nativeName})`);
                  const newResp = MULTILINGUAL_RESPONSES[newLang] || MULTILINGUAL_RESPONSES['en'];
                  setMessages(prev => [
                    ...prev,
                    {
                      id: `lang-${Date.now()}`,
                      sender: 'bot',
                      text: newResp.greeting,
                      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                    }
                  ]);
                }}
                className="bg-emerald-900/90 text-white text-xs font-extrabold px-2.5 py-1.5 rounded-xl border border-emerald-600 outline-none cursor-pointer"
              >
                {INDIAN_LANGUAGES.map(l => (
                  <option key={l.code} value={l.code} className="text-slate-900 bg-white">
                    {l.name} ({l.nativeName})
                  </option>
                ))}
              </select>

              <button 
                onClick={() => setIsOpen(false)} 
                className="p-1.5 hover:bg-white/10 rounded-xl text-emerald-200 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>
          </header>

          {/* Quick Category Action Chips Bar */}
          <div className="px-4 py-2 bg-emerald-50 border-b border-emerald-100 flex gap-2 overflow-x-auto text-xs shrink-0">
            <button onClick={() => handleSend("Report Issue")} className="px-3 py-1 bg-white border border-emerald-200 text-emerald-900 rounded-full font-extrabold whitespace-nowrap hover:bg-emerald-100 flex items-center gap-1">
              <FileText size={12} /> Report Issue
            </button>
            <button onClick={() => handleSend("Track Status")} className="px-3 py-1 bg-white border border-emerald-200 text-emerald-900 rounded-full font-extrabold whitespace-nowrap hover:bg-emerald-100 flex items-center gap-1">
              <Search size={12} /> Track Ticket
            </button>
            <button onClick={() => handleSend("Schemes")} className="px-3 py-1 bg-white border border-emerald-200 text-emerald-900 rounded-full font-extrabold whitespace-nowrap hover:bg-emerald-100 flex items-center gap-1">
              <Landmark size={12} /> Schemes
            </button>
            <button onClick={() => handleSend("Village Map")} className="px-3 py-1 bg-white border border-emerald-200 text-emerald-900 rounded-full font-extrabold whitespace-nowrap hover:bg-emerald-100 flex items-center gap-1">
              <Map size={12} /> Map
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50">
            {messages.map((m) => (
              <div 
                key={m.id} 
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div 
                  className={`max-w-[85%] p-3.5 rounded-2xl text-sm leading-relaxed ${
                    m.sender === 'user' 
                      ? 'bg-emerald-700 text-white rounded-br-none shadow-md font-semibold' 
                      : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none shadow-sm font-medium'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] font-extrabold uppercase opacity-75">
                      {m.sender === 'user' ? 'You' : 'Gramin Agent'}
                    </span>
                    {m.sender === 'bot' && (
                      <button onClick={() => handleSpeakText(m.text)} className="text-slate-400 hover:text-emerald-700" title="Listen Audio">
                        <Volume2 size={14} />
                      </button>
                    )}
                  </div>
                  <p>{m.text}</p>

                  {m.actionButton && (
                    <button
                      onClick={() => {
                        setIsOpen(false);
                        navigate(m.actionButton!.link);
                      }}
                      className="mt-3 w-full py-2 px-3 bg-emerald-100 hover:bg-emerald-200 text-emerald-950 rounded-xl font-extrabold text-xs transition-colors flex items-center justify-center gap-1.5"
                    >
                      {m.actionButton.label}
                    </button>
                  )}
                </div>
                <span className="text-[10px] text-slate-400 mt-1 px-1 font-mono">{m.timestamp}</span>
              </div>
            ))}
          </div>

          {/* Footer Input */}
          <footer className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0">
            <button 
              onClick={toggleMic}
              className={`p-2.5 rounded-2xl transition-all ${
                isListening ? 'bg-red-600 text-white animate-pulse' : 'bg-slate-100 text-slate-600 hover:bg-emerald-100 hover:text-emerald-700'
              }`}
              title="Voice Complaint Input"
            >
              <Mic size={20} />
            </button>

            <input 
              type="text" 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={`Ask Gramin Agent in ${selectedLangObj.nativeName}...`} 
              className="flex-1 outline-none text-xs md:text-sm p-2.5 bg-slate-100 rounded-2xl font-semibold focus:bg-white focus:ring-2 focus:ring-emerald-500/20" 
            />

            <button 
              onClick={() => handleSend()}
              disabled={!inputText.trim()}
              className="p-2.5 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white rounded-2xl transition-all"
            >
              <Send size={20} />
            </button>
          </footer>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="fixed bottom-6 right-6 bg-emerald-800 hover:bg-emerald-900 text-white p-3.5 sm:p-4 rounded-full shadow-2xl hover:scale-105 transition-all z-[998] flex items-center gap-3 border-2 border-emerald-400 group"
        title="Open Gramin Agent AI Helper"
      >
        <div className="relative">
          <Bot size={28} className="text-emerald-200 group-hover:rotate-12 transition-transform" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full border-2 border-emerald-900 animate-ping"></span>
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full border-2 border-emerald-900"></span>
        </div>
        <div className="text-left pr-1 hidden sm:block">
          <p className="text-xs font-black tracking-wide uppercase leading-tight text-emerald-100">Gramin Agent</p>
          <p className="text-[10px] text-emerald-300 font-bold">{selectedLangObj.nativeName} AI Helper</p>
        </div>
      </button>
    </>
  );
}
