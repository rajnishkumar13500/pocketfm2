'use client';
import dynamic from 'next/dynamic';

// Dynamic import to avoid SSR issues (uses window.SpeechRecognition)
const VoiceAssistant = dynamic(() => import('./VoiceAssistant'), { ssr: false });

export default function VoiceAssistantWrapper() {
  return <VoiceAssistant />;
}
