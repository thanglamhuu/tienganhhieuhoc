import React, { useState, useEffect } from 'react';
import { Volume2 } from 'lucide-react';

interface AudioButtonProps {
  text: string;
  className?: string;
  iconSize?: number;
}

export default function AudioButton({ text, className = 'text-blue-500 hover:bg-blue-100 p-1.5', iconSize = 18 }: AudioButtonProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    // Pre-load voices
    const loadVoices = () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.getVoices();
      }
    };
    
    loadVoices();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
    
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.onvoiceschanged = null;
      }
    };
  }, []);

  const playAudio = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!text) {
      console.warn("AudioButton: No text provided");
      return;
    }
    
    if (isPlaying) {
      console.log("AudioButton: Already playing");
      return;
    }
    
    setIsPlaying(true);
    console.log("AudioButton: Playing", text);

    const fallback = () => {
      console.log("AudioButton: Using fallback for", text);
      // Use Baidu TTS as it's often more reliable than Google in iframe/preview environments
      const baiduUrl = `https://tts.baidu.com/text2audio?lan=en&ie=UTF-8&text=${encodeURIComponent(text)}`;
      const audio = new Audio(baiduUrl);
      
      audio.onended = () => setIsPlaying(false);
      audio.onerror = (err) => {
        console.error("Baidu TTS failed:", err);
        // Last resort: Google TTS
        const googleUrl = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(text)}&tl=en-US&total=1&idx=0&textlen=${text.length}&client=tw-ob`;
        const backupAudio = new Audio(googleUrl);
        backupAudio.onended = () => setIsPlaying(false);
        backupAudio.onerror = () => setIsPlaying(false);
        backupAudio.play().catch(() => setIsPlaying(false));
      };
      
      audio.play().catch(err => {
        console.error("Audio playback failed:", err);
        setIsPlaying(false);
      });
    };

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      
      const voices = window.speechSynthesis.getVoices();
      const selectedVoice = voices.find(v => v.lang.startsWith('en')) || voices[0];
      
      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }

      utterance.onend = () => {
        console.log("AudioButton: Speech ended");
        setIsPlaying(false);
      };
      
      utterance.onerror = (err) => {
        console.error("AudioButton: Speech error", err);
        fallback();
      };

      try {
        window.speechSynthesis.speak(utterance);
        
        // If speaking hasn't started in 1s, it might be stuck
        setTimeout(() => {
          if (!window.speechSynthesis.speaking && isPlaying) {
            console.warn("AudioButton: Speech stuck, falling back");
            fallback();
          }
        }, 1000);
      } catch (err) {
        console.error("AudioButton: speak() threw", err);
        fallback();
      }
    } else {
      fallback();
    }
  };

  return (
    <button 
      onClick={playAudio}
      className={`rounded-full transition-colors ${isPlaying ? 'bg-blue-200 text-blue-700' : ''} ${className}`}
      title="Nghe phát âm"
    >
      <Volume2 size={iconSize} />
    </button>
  );
}
