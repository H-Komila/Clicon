import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

// Swiper stillari
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// Rasmlar
import Rasm from "./images/rasm.png";
import Tel from "./images/tel.png";
import Blu from "./images/blu.png";

// Ikonkalar
import { FaTruck, FaHeadphones, FaPhone } from "react-icons/fa";
import { FaArrowsRotate } from "react-icons/fa6";
import { CiCreditCard1 } from "react-icons/ci";

const Hero = () => {
    const { t } = useTranslation();

    // Animatsiya variantlari
    const fadeIn = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    return (
        <section className="py-10 bg-[#f9f9f95b]">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    
                    {/* 1. ASOSIY SLAYDER (Chap taraf) */}
                    <div className="lg:col-span-2 overflow-hidden rounded-3xl shadow-lg bg-blue-100 min-h-[400px]">
                        <Swiper
                            spaceBetween={30}
                            centeredSlides={true}
                            autoplay={{ delay: 4000, disableOnInteraction: false }}
                            pagination={{ clickable: true }}
                            modules={[Autoplay, Pagination, Navigation]}
                            className="h-full"
                        >
                            {[1, 2, 3].map((item) => (
                                <SwiperSlide key={item}>
                                    <div className="flex flex-col md:flex-row items-center justify-between p-8 md:p-12 h-full gap-8">
                                        <motion.div 
                                            initial="hidden" whileInView="visible" variants={fadeIn}
                                            className="flex-1 space-y-4"
                                        >
                                            <a href="#" className="text-blue-500 font-semibold uppercase tracking-wider text-sm">{t("hero.title1")}</a>
                                            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">{t("hero.title")}</h1>
                                            <p className="text-gray-600 text-lg">{t("hero.title2")}</p>
                                            <button className="bg-orange-500 text-white px-8 py-3 rounded-full hover:bg-orange-600 transition-all transform hover:scale-105 active:scale-95">
                                                {t("hero.btn")}
                                            </button>
                                        </motion.div>
                                        
                                        <motion.div 
                                            initial={{ scale: 0.8, opacity: 0 }}
                                            whileInView={{ scale: 1, opacity: 1 }}
                                            className="flex-1 relative flex justify-center"
                                        >
                                            <div className="absolute top-0 right-10 bg-blue-600 text-white w-14 h-14 flex items-center justify-center rounded-full font-bold shadow-lg z-10">
                                                $299
                                            </div>
                                            <img src={Rasm} alt="Hero" className="w-full max-w-[300px] md:max-w-[350px] h-auto object-contain" />
                                        </motion.div>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>

                    {/* 2. O'NG TARAFDAGI KICHIK KARTALAR */}
                    <div className="flex flex-col gap-6">
                        {/* Yuqori kichik karta */}
                        <motion.div 
                            whileHover={{ y: -5 }}
                            className="bg-black rounded-3xl p-6 flex justify-between items-center shadow-md overflow-hidden flex-1 group"
                        >
                            <div className="space-y-3 z-10">
                                <a href="#" className="text-blue-500 text-xs font-bold uppercase">{t("hero.text")}</a>
                                <h3 className="text-xl font-bold text-white leading-tight">{t("hero.text1")}</h3>
                                <button className="bg-orange-500 text-white px-5 py-2 rounded-lg text-sm hover:bg-orange-600 transition-all">
                                    {t("hero.btn")}
                                </button>
                            </div>
                            <div className="relative w-1/2 flex justify-end">
                                <span className="absolute -top-2 right-0 bg-red-500 text-white text-[10px] px-2 py-1 rounded-md z-10">29% off</span>
                                <img src={Tel} alt="Tel" className="w-full h-auto object-contain group-hover:scale-110 transition-transform duration-500" />
                            </div>
                        </motion.div>

                        {/* Pastki kichik karta */}
                        <motion.div 
                            whileHover={{ y: -5 }}
                            className="bg-white rounded-3xl p-6 flex justify-between items-center shadow-md overflow-hidden flex-1 group"
                        >
                            <div className="w-1/2">
                                <img src={Blu} alt="Blu" className="w-full h-auto object-contain group-hover:rotate-12 transition-transform duration-500" />
                            </div>
                            <div className="space-y-3 text-right z-10">
                                <a href="#" className="text-blue-500 text-xs font-bold uppercase">{t("hero.text2")}</a>
                                <div className="text-xl font-bold text-blue-800">$299 USD</div>
                                <button className="bg-orange-500 text-white px-5 py-2 rounded-lg text-sm hover:bg-orange-600 transition-all">
                                    {t("hero.btn")}
                                </button>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* 3. SERVIS QISMI (PASTKI QISM) - TO'LIQ RESPONSIV */}
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border rounded-2xl p-8 bg-white"
                >
                    {[
                        { icon: <FaTruck />, title: t("hero.text3"), desc: t("hero.text4") },
                        { icon: <FaArrowsRotate />, title: t("hero.text5"), desc: t("hero.text6") },
                        { icon: <CiCreditCard1 />, title: t("hero.text7"), desc: t("hero.text8") },
                        { icon: <FaHeadphones />, title: t("hero.text9"), desc: t("hero.text10") }
                    ].map((service, index) => (
                        <motion.div
                            key={index}
                            variants={fadeIn}
                            whileHover={{ scale: 1.02 }}
                            className="flex items-center gap-4 group cursor-pointer"
                        >
                            <div className="text-3xl text-orange-500 bg-orange-50 p-4 rounded-2xl group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
                                {service.icon}
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-sm md:text-base leading-tight group-hover:text-blue-600 transition-colors">
                                    {service.title}
                                </h3>
                                <p className="text-gray-500 text-xs md:text-sm mt-1">
                                    {service.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;