/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Play, ArrowRight, Info, CheckCircle, MapPin } from 'lucide-react';

interface TheoryViewProps {
  onStart: () => void;
}

export default function TheoryView({ onStart }: TheoryViewProps) {
  return (
    <div className="max-w-3xl mx-auto py-8 px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="lesson-card p-10 md:p-14"
      >
        <header className="text-center space-y-4 mb-12">
          <div className="w-20 h-20 bg-brand-indigo/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <Info className="w-10 h-10 text-brand-indigo" />
          </div>
          <h2 className="text-4xl font-black text-slate-800 uppercase tracking-tight">
            Տեղի Նախդիրներ
          </h2>
          <p className="text-slate-400 text-xl font-medium italic">
            Իսպաներենի տեսություն և օրինակներ
          </p>
        </header>

        <section className="theory-section">
          <h3 className="theory-h3">Հիմնական բայը</h3>
          <p className="theory-p">
            <strong>ESTAR</strong> — գտնվել, լինել (օգտագործվում է առարկայի տեղադրությունը ցույց տալու համար)։
          </p>
          <div className="bg-slate-50 p-4 rounded-xl italic text-slate-500 border-l-4 border-slate-200">
            ¿Dónde está el gato? (Որտե՞ղ է կատուն):
          </div>

          <h3 className="theory-h3">Հիմնական եռյակը</h3>
          <ul className="space-y-3">
            <li className="theory-li text-slate-800"><span className="font-black text-brand-indigo">En</span> — մեջ / վրա (անշարժ դիրք)</li>
            <li className="theory-li text-slate-800"><span className="font-black text-brand-indigo">A</span> — դեպի (նպատակակետ, «Ու՞ր»)</li>
            <li className="theory-li text-slate-800"><span className="font-black text-brand-indigo">De</span> — -ից (ծագում/սկիզբ, «Որտեղի՞ց»)</li>
          </ul>

          <h3 className="theory-h3">Տարածական նախդիրներ</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <p className="font-bold text-slate-800">Sobre / Encima de</p>
                <p className="text-slate-500">վրա / վերևում</p>
              </div>
              <div>
                <p className="font-bold text-slate-800">Debajo de</p>
                <p className="text-slate-500">տակ / ներքևում</p>
              </div>
              <div>
                <p className="font-bold text-slate-800">Delante de</p>
                <p className="text-slate-500">առջևում</p>
              </div>
              <div>
                <p className="font-bold text-slate-800">Detrás de</p>
                <p className="text-slate-500">հետևում</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <p className="font-bold text-slate-800">Al lado de</p>
                <p className="text-slate-500">կողքին</p>
              </div>
              <div>
                <p className="font-bold text-slate-800">Cerca de</p>
                <p className="text-slate-500">մոտ (նույն տարածքում)</p>
              </div>
              <div>
                <p className="font-bold text-slate-800">Entre</p>
                <p className="text-slate-500">միջև / արանքում</p>
              </div>
              <div>
                <p className="font-bold text-slate-800">Alrededor</p>
                <p className="text-slate-500">շուրջը</p>
              </div>
            </div>
          </div>

          <h3 className="theory-h3">Քերականական կանոն</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 bg-gor-cyan/5 rounded-2xl border border-gor-cyan/20">
               <span className="font-black text-gor-cyan block mb-1">a + el = AL</span>
               <p className="text-xs text-slate-500 italic">Ir al teatro — Գնալ թատրոն</p>
            </div>
            <div className="p-5 bg-gayane-pink/5 rounded-2xl border border-gayane-pink/20">
               <span className="font-black text-gayane-pink block mb-1">de + el = DEL</span>
               <p className="text-xs text-slate-500 italic">Volver del colegio — Վերադառնալ դպրոցից</p>
            </div>
          </div>
        </section>

        <div className="pt-12 text-center">
          <button 
            onClick={onStart}
            className="btn-primary w-full md:w-auto px-16 py-6 text-2xl flex items-center justify-center gap-4 group"
          >
            ՄՏՆԵԼ ԱՐԵՆԱ <Play className="w-8 h-8 fill-current group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
