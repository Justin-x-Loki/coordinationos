import React from 'react';
import { auth } from '../lib/firebase';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { LogIn, ShieldCheck } from 'lucide-react';

export const LoginView = () => {
  const login = () => {
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth, provider).catch(error => {
      console.error("Firebase Login Error", error);
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface p-4">
      <div className="max-w-md w-full bg-surface-container-lowest border border-outline-variant p-10 rounded-3xl shadow-xl flex flex-col items-center gap-8 text-center animate-in fade-in scale-in duration-500">
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary">
          <ShieldCheck size={40} />
        </div>
        <div className="space-y-4">
          <h1 className="text-4xl font-black tracking-tighter text-on-surface">CoordinationOS</h1>
          <p className="text-on-surface-variant font-medium">The unified command center for engineering teams.</p>
        </div>
        <button 
          onClick={login}
          className="w-full flex items-center justify-center gap-3 py-4 bg-primary text-on-primary rounded-2xl font-black text-lg shadow-lg hover:opacity-90 transition-all cursor-pointer group"
        >
          <LogIn size={24} className="group-hover:translate-x-1 transition-transform" /> Sign in with Google
        </button>
        <div className="text-[10px] label-caps font-bold text-on-surface-variant/40 flex items-center gap-2">
          <div className="w-8 h-px bg-outline-variant" />
          ENTERPRISE GRADE SECURITY
          <div className="w-8 h-px bg-outline-variant" />
        </div>
      </div>
    </div>
  );
};
