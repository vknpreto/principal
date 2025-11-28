import React from 'react';
import { motion } from 'framer-motion';
import { useFunnel } from '../../context/FunnelContext';
import introTransformation from '../../assets/intro-transformation.png';

const Step1_Intro = () => {
    const { nextStep } = useFunnel();

    return (
        <div className="relative h-full w-full flex flex-col items-center justify-between py-8 px-4">
            {/* Logo - Removed (Global) */}

            {/* Image Container */}
            <div className="relative w-full max-w-sm aspect-[9/16] bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border border-dark-border">
                {/* Image Placeholder */}
                <img
                    src={introTransformation}
                    alt="Transformación Increíble"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30"></div>

                {/* Overlay Text */}
                <div className="absolute top-10 left-0 right-0 flex justify-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-red-600 text-white font-black text-xl px-4 py-2 rounded transform rotate-2 shadow-lg"
                    >
                        ESTO ES INCREÍBLE
                    </motion.div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="w-full max-w-sm mt-6 z-10">
                <button
                    onClick={nextStep}
                    className="btn-primary w-full"
                >
                    CONTINUAR
                </button>
            </div>
        </div>
    );
};

export default Step1_Intro;
