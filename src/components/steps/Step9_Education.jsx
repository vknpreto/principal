import React from 'react';
import { useFunnel } from '../../context/FunnelContext';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import fatPersonSilhouette from '../../assets/fat_person_silhouette.png';
import waterEffectInternal from '../../assets/water_effect_internal.png';
import fatBurningReal from '../../assets/fat_burning_real_v2.png';

const Step9_Education = () => {
    const { nextStep } = useFunnel();

    return (
        <div className="flex flex-col h-full px-6 py-8 max-w-md mx-auto w-full overflow-y-auto">
            <div className="flex-1 flex flex-col items-center">
                <h2 className="text-2xl font-bold text-white mb-6 text-center uppercase tracking-wide">
                    CÓMO FUNCIONA EL <br />
                    <span className="text-neon-green">AGUA QUEMA GRASA</span>
                </h2>

                {/* New Visual Layout - Mind Map Style */}
                <div className="w-full flex flex-col items-center gap-4 mb-8">

                    {/* Step 1: Seu Corpo Hoje */}
                    <div className="flex flex-col items-center">
                        <div className="relative w-32 h-32 bg-gray-800 rounded-2xl overflow-hidden border-2 border-gray-600 shadow-lg mb-2">
                            <img
                                src={fatPersonSilhouette}
                                alt="Body Fat"
                                className="w-full h-full object-cover opacity-80"
                            />
                            <div className="absolute inset-0 bg-black/30" />
                        </div>
                        <p className="text-white font-bold text-sm">Tu Cuerpo Hoy</p>
                    </div>

                    <ArrowDown className="text-gray-500 w-6 h-6 animate-pulse" />

                    {/* Step 2: Água Seca Barriga */}
                    <div className="flex flex-col items-center">
                        <div className="relative w-32 h-32 bg-neon-green/10 rounded-2xl overflow-hidden border-2 border-neon-green shadow-[0_0_15px_rgba(57,255,20,0.3)] mb-2">
                            <img
                                src={waterEffectInternal}
                                alt="Water Glass"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <p className="text-neon-green font-bold text-sm">Agua Quema Grasa</p>
                    </div>

                    <ArrowDown className="text-neon-green w-6 h-6 animate-bounce" />

                    {/* Step 3: Queima de Gordura */}
                    <div className="flex flex-col items-center">
                        <div className="relative w-32 h-32 bg-red-500/10 rounded-2xl overflow-hidden border-2 border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.3)] mb-2">
                            <img
                                src={fatBurningReal}
                                alt="Slim Waist"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <p className="text-red-500 font-bold text-sm">Quema de Grasa</p>
                    </div>

                </div>

                <div className="bg-gray-800/50 p-4 rounded-lg mb-8 border-l-4 border-neon-green">
                    <p className="text-sm text-gray-300 italic">
                        "¡Agua Quema Grasa actúa mientras duermes, quemando grasa de forma acelerada!"
                    </p>
                </div>

                <button
                    onClick={nextStep}
                    className="btn-primary w-full mt-auto"
                >
                    CONTINUAR
                </button>
            </div>
        </div>
    );
};

export default Step9_Education;
