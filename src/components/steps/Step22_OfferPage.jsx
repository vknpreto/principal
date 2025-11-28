import React, { useEffect } from 'react';
import { useFunnel } from '../../context/FunnelContext';
import { useFacebookPixel } from '../../hooks/useFacebookPixel';
import { Check, Shield, Star, Lock, ShieldCheck } from 'lucide-react';
import bodyFat from '../../assets/body-fat.png';
import slimWaist from '../../assets/slim-waist.png';
import socialProof from '../../assets/social_proof_students.png';

const Step22_OfferPage = () => {
    const { answers } = useFunnel();
    const { trackEvent } = useFacebookPixel();
    const name = answers.name || "Tú";

    // Track offer page view
    useEffect(() => {
        if (window.fbq) {
            window.fbq('trackCustom', 'OfferPageView', {
                step: 22,
                user_name: name
            });
        }
    }, [name]);

    const handleCheckout = () => {
        trackEvent('InitiateCheckout');
        window.location.href = 'https://pay.hotmart.com/X103135143F?off=s3p34im4&checkoutMode=10';
    };

    return (
        <div className="min-h-screen bg-dark-bg pb-20">
            {/* Header */}
            <div className="bg-neon-green text-black text-center py-2 px-4 font-bold text-sm">
                🎉 {name}, ¡tu oferta especial fue liberada!
            </div>

            <div className="max-w-md mx-auto px-4 py-6">

                {/* Comparison Images - Fat vs Fit */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="flex flex-col items-center">
                        <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden border-2 border-red-500 shadow-lg mb-2">
                            <img
                                src={bodyFat}
                                alt="Sin Agua Quema Grasa"
                                className="w-full h-full object-cover grayscale"
                            />
                        </div>
                        <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full">
                            SIN EL PROTOCOLO
                        </span>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden border-2 border-neon-green shadow-[0_0_15px_rgba(57,255,20,0.3)] mb-2">
                            <img
                                src={slimWaist}
                                alt="Con Agua Quema Grasa"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <span className="bg-neon-green text-black text-[10px] font-bold px-2 py-1 rounded-full">
                            CON AGUA QUEMA GRASA
                        </span>
                    </div>
                </div>

                {/* Comparison Lists - Bad vs Good */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                    {/* Bad Side */}
                    <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3">
                        <div className="flex items-center justify-center mb-2">
                            <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white text-lg">
                                ☹️
                            </div>
                        </div>
                        <h4 className="text-red-500 font-bold text-center text-xs mb-3 uppercase tracking-wider">
                            Sin el Protocolo
                        </h4>
                        <ul className="space-y-2">
                            <li className="flex items-start gap-2 text-[10px] text-gray-400">
                                <span className="text-red-500 font-bold">✕</span>
                                <span>Efecto rebote constante</span>
                            </li>
                            <li className="flex items-start gap-2 text-[10px] text-gray-400">
                                <span className="text-red-500 font-bold">✕</span>
                                <span>Hambre y ansiedad</span>
                            </li>
                            <li className="flex items-start gap-2 text-[10px] text-gray-400">
                                <span className="text-red-500 font-bold">✕</span>
                                <span>Ropa apretada</span>
                            </li>
                            <li className="flex items-start gap-2 text-[10px] text-gray-400">
                                <span className="text-red-500 font-bold">✕</span>
                                <span>Baja autoestima</span>
                            </li>
                        </ul>
                    </div>

                    {/* Good Side */}
                    <div className="bg-neon-green/10 border border-neon-green/30 rounded-xl p-3 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-16 h-16 bg-neon-green/20 blur-xl rounded-full -mr-8 -mt-8"></div>
                        <div className="flex items-center justify-center mb-2">
                            <div className="w-8 h-8 bg-neon-green rounded-full flex items-center justify-center text-black text-lg shadow-[0_0_10px_rgba(57,255,20,0.5)]">
                                😍
                            </div>
                        </div>
                        <h4 className="text-neon-green font-bold text-center text-xs mb-3 uppercase tracking-wider">
                            Con Agua Quema Grasa
                        </h4>
                        <ul className="space-y-2">
                            <li className="flex items-start gap-2 text-[10px] text-gray-300">
                                <Check size={12} className="text-neon-green shrink-0" />
                                <span>Metabolismo acelerado</span>
                            </li>
                            <li className="flex items-start gap-2 text-[10px] text-gray-300">
                                <Check size={12} className="text-neon-green shrink-0" />
                                <span>Sin pasar hambre</span>
                            </li>
                            <li className="flex items-start gap-2 text-[10px] text-gray-300">
                                <Check size={12} className="text-neon-green shrink-0" />
                                <span>Cuerpo desinflamado</span>
                            </li>
                            <li className="flex items-start gap-2 text-[10px] text-gray-300">
                                <Check size={12} className="text-neon-green shrink-0" />
                                <span>Autoestima renovada</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* How it Works Copy */}
                <div className="bg-dark-card p-6 rounded-2xl border border-dark-border mb-8">
                    <h3 className="text-xl font-bold text-white mb-4">¿Cómo funciona el Plan?</h3>
                    <p className="text-sm text-gray-300 mb-4 leading-relaxed">
                        Con base en tus informaciones personales y objetivos, creamos un plan <span className="text-neon-green font-bold">100% personalizado</span> para que uses el Agua Quema Grasa.
                    </p>
                    <p className="text-sm text-gray-300 leading-relaxed">
                        Nuestro enfoque estratégico fue hecho para que logres potenciar tu pérdida de peso en <span className="text-white font-bold">4 semanas</span>, respetando tu estilo de vida, tu rutina y lo que te gusta comer.
                    </p>
                </div>

                {/* Plan Includes */}
                <div className="bg-dark-card p-6 rounded-2xl border border-dark-border mb-12">
                    <h3 className="text-xl font-bold text-white mb-6">Tu plan incluye:</h3>

                    <div className="space-y-6">
                        <div>
                            <h4 className="text-neon-green font-bold mb-2 flex items-center gap-2">
                                <Check size={16} />
                                Cómo usar de la Manera Correcta:
                            </h4>
                            <p className="text-xs text-gray-400 leading-relaxed">
                                Basado en los descubrimientos más recientes de universidades como Harvard, revelamos lo que la industria farmacéutica no quiere que sepas: el Protocolo Agua Quema Grasa. La forma más rápida, segura y accesible de perder peso sin destruir tu masa muscular.
                            </p>
                        </div>

                        <div>
                            <h4 className="text-neon-green font-bold mb-2 flex items-center gap-2">
                                <Check size={16} />
                                Definición de metas diarias:
                            </h4>
                            <p className="text-xs text-gray-400 leading-relaxed">
                                Para que te mantengas en el camino correcto con claridad total de qué hacer.
                            </p>
                        </div>

                        <div>
                            <h4 className="text-neon-green font-bold mb-2 flex items-center gap-2">
                                <Check size={16} />
                                Planilla de seguimiento:
                            </h4>
                            <p className="text-xs text-gray-400 leading-relaxed">
                                Sepa exactamente cuánto estás evolucionando semana tras semana.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Flash Sale Offer Card */}
                <div className="sticky bottom-0 left-0 right-0 z-20 -mx-4">
                    {/* Flash Sale Header */}
                    <div className="bg-gradient-to-r from-red-600 via-red-500 to-red-600 text-white text-center py-2 px-4 font-black text-sm uppercase tracking-widest animate-pulse shadow-[0_0_20px_rgba(239,68,68,0.6)] relative z-30 border-y-2 border-yellow-400">
                        ⚡ Promoción Relámpago ⚡
                    </div>

                    <div className="bg-dark-bg/95 backdrop-blur-xl border-t border-neon-green/30 p-4 pb-6 shadow-[0_-10px_40px_rgba(0,0,0,0.8)]">

                        {/* Bonuses Preview */}
                        <div className="flex items-center justify-center gap-3 mb-4 overflow-x-auto py-1">
                            <div className="bg-dark-card border border-gray-700 rounded-lg px-3 py-1.5 flex items-center gap-2 shrink-0">
                                <Lock size={12} className="text-neon-green" />
                                <span className="text-[10px] text-gray-300">App Exclusiva</span>
                            </div>
                            <div className="bg-dark-card border border-gray-700 rounded-lg px-3 py-1.5 flex items-center gap-2 shrink-0">
                                <Star size={12} className="text-neon-green" />
                                <span className="text-[10px] text-gray-300">Comunidad VIP</span>
                            </div>
                            <div className="bg-dark-card border border-gray-700 rounded-lg px-3 py-1.5 flex items-center gap-2 shrink-0">
                                <ShieldCheck size={12} className="text-neon-green" />
                                <span className="text-[10px] text-gray-300">Soporte 24h</span>
                            </div>
                        </div>

                        <div className="flex flex-col items-center gap-1 mb-4 bg-neon-green/5 border-2 border-neon-green/50 p-4 rounded-xl shadow-[0_0_15px_rgba(57,255,20,0.15)] w-full max-w-[280px] mx-auto relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-20 h-20 bg-neon-green/10 blur-2xl rounded-full -mr-10 -mt-10"></div>
                            <div className="absolute bottom-0 left-0 w-20 h-20 bg-neon-green/10 blur-2xl rounded-full -ml-10 -mb-10"></div>

                            <div className="flex items-center gap-2 relative z-10">
                                <span className="text-gray-400 text-xs">De</span>
                                <span className="text-red-500 line-through text-sm font-bold">$ 29,90</span>
                                <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full animate-bounce">
                                    -70% OFF
                                </span>
                            </div>
                            <div className="flex items-baseline gap-1 relative z-10">
                                <span className="text-gray-300 text-sm">Por solo</span>
                                <span className="text-6xl font-black text-white tracking-tight drop-shadow-[0_0_15px_rgba(57,255,20,0.5)]">
                                    $8<span className="text-4xl">,99</span>
                                </span>
                            </div>
                        </div>

                        <button
                            onClick={handleCheckout}
                            className="w-full bg-gradient-to-b from-neon-green to-[#2ea012] text-black font-black text-lg py-4 rounded-xl shadow-[0_0_25px_rgba(57,255,20,0.4)] hover:shadow-[0_0_35px_rgba(57,255,20,0.6)] transition-all transform active:scale-[0.98] relative overflow-hidden group"
                        >
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 skew-y-12"></div>
                            <span className="relative z-10 flex items-center justify-center gap-2">
                                ¡QUIERO ADELGAZAR AHORA!
                                <Check size={20} className="stroke-[3px]" />
                            </span>
                        </button>

                        <div className="flex items-center justify-center gap-4 mt-3">
                            <div className="flex items-center gap-1 text-[10px] text-gray-400">
                                <ShieldCheck size={10} className="text-neon-green" />
                                <span>Compra Segura</span>
                            </div>
                            <div className="flex items-center gap-1 text-[10px] text-gray-400">
                                <Star size={10} className="text-neon-green" />
                                <span>Satisfacción Garantizada</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Social Proof Image */}
                <div className="mt-8 mb-8">
                    <div className="rounded-xl overflow-hidden border border-gray-700 shadow-lg">
                        <img
                            src={socialProof}
                            alt="Alumnas Satisfechas"
                            className="w-full h-auto"
                        />
                    </div>
                    <p className="text-center text-xs text-gray-400 mt-2">
                        ¡Únete a más de 15.000 alumnas satisfechas!
                    </p>
                </div>

                {/* Facebook Reviews */}
                <div className="pb-12 space-y-4">
                    <h3 className="text-lg font-bold text-white mb-4 text-center">Lo que están diciendo...</h3>

                    {/* Review 1 */}
                    <div className="bg-white rounded-lg p-3 shadow-sm">
                        <div className="flex gap-3 mb-2">
                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                                MP
                            </div>
                            <div>
                                <p className="font-bold text-gray-900 text-sm">Maria Paula</p>
                                <p className="text-[10px] text-gray-500">Hace 2 horas</p>
                            </div>
                        </div>
                        <p className="text-gray-800 text-xs leading-relaxed">
                            Chicas, estaba desconfiada porque es muy barato, pero decidí probar. ¡En 3 días ya me desinflamé mucho! La receta es súper simple de hacer. ¡Amé! 😍
                        </p>
                        <div className="flex gap-4 mt-2 text-[10px] text-gray-500 font-medium">
                            <span>Me gusta</span>
                            <span>Responder</span>
                            <span>24</span>
                        </div>
                    </div>

                    {/* Review 2 */}
                    <div className="bg-white rounded-lg p-3 shadow-sm">
                        <div className="flex gap-3 mb-2">
                            <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center text-pink-600 font-bold">
                                CR
                            </div>
                            <div>
                                <p className="font-bold text-gray-900 text-sm">Carla Ribeiro</p>
                                <p className="text-[10px] text-gray-500">Hace 5 horas</p>
                            </div>
                        </div>
                        <p className="text-gray-800 text-xs leading-relaxed">
                            Mejor inversión que hice. Ya perdí 2kg en la primera semana solo tomando el agua correctamente. La guía explica todo bien, no hay error. ¡Recomiendo demasiado! 👏👏
                        </p>
                        <div className="flex gap-4 mt-2 text-[10px] text-gray-500 font-medium">
                            <span>Me gusta</span>
                            <span>Responder</span>
                            <span>56</span>
                        </div>
                    </div>

                    {/* Review 3 */}
                    <div className="bg-white rounded-lg p-3 shadow-sm">
                        <div className="flex gap-3 mb-2">
                            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold">
                                AS
                            </div>
                            <div>
                                <p className="font-bold text-gray-900 text-sm">Ana Souza</p>
                                <p className="text-[10px] text-gray-500">Hace 8 horas</p>
                            </div>
                        </div>
                        <p className="text-gray-800 text-xs leading-relaxed">
                            No creía que funcionaba, pero mi amiga lo hizo y bajó muchísimo de peso. Compré hoy y ya recibí el acceso en el email. ¡Vamos a adelgazar para el verano! 🔥👙
                        </p>
                        <div className="flex gap-4 mt-2 text-[10px] text-gray-500 font-medium">
                            <span>Me gusta</span>
                            <span>Responder</span>
                            <span>112</span>
                        </div>
                    </div>
                </div>

                {/* Second CTA Button */}
                <div className="mb-12">
                    <button
                        onClick={handleCheckout}
                        className="btn-primary w-full text-lg py-4 animate-pulse shadow-[0_0_20px_rgba(57,255,20,0.4)]"
                    >
                        ¡QUIERO LA RECETA AHORA!
                    </button>
                </div>

                {/* Guarantee */}
                <div className="text-center mb-12">
                    <div className="w-16 h-16 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-4 text-yellow-500">
                        <Shield size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Garantía Total de 30 Días</h3>
                    <p className="text-sm text-gray-400">
                        Si no bajas al menos 5kg en 30 días, te devolvemos cada centavo. ¡Es 100% sin riesgo para ti! ❤️
                    </p>
                </div>

                {/* Footer */}
                <footer className="text-center text-gray-600 text-xs py-8 border-t border-gray-900">
                    <p>©️ 2025 - Creado vía inlead.digital | Central de anuncios</p>
                </footer>
            </div>
        </div>
    );
};

export default Step22_OfferPage;
