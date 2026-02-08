import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'hi' | 'kn';

interface Translations {
    [key: string]: string | string[] | Translations;
}

const translations: Record<Language, Translations> = {
    en: {
        navbar: {
            home: "Home",
            services: "Services",
            gallery: "Gallery",
            contact: "Contact"
        },
        hero: {
            welcome: "Welcome to",
            subtitle: "Excellence in PEB Structures, Tensile Roofing, Container Solutions, and Premium Home Interiors.",
            explore: "Explore Services",
            contact: "Contact Us",
            scroll: "SCROLL DOWN"
        },
        services: {
            title: "Our Services",
            subtitle: "Providing top-tier construction and design solutions tailored to your needs.",
            peb: {
                title: "PEB House",
                desc: "PEB house architecture uses pre-engineered steel components, allowing for faster and more cost-effective construction compared to traditional methods. These structures are strong, lightweight, and durable, requiring minimal maintenance over time.",
                sub: ["Factory", "Ware House", "Industrial Shed", "Cold Storage"]
            },
            tensile: {
                title: "Tensile Roofing",
                desc: "Tensile roofing architecture utilizes tensioned fabric membranes supported by cables or frames to create lightweight, durable, and heat resistant structures. These roofs are ideal for large-span applications such as stadiums and airports."
            },
            container: {
                title: "Capsule Container",
                desc: "Capsule container houses are compact, modular dwellings designed for efficient, sustainable living. Often constructed from repurposed shipping containers or prefabricated modules, these homes maximize space through smart layouts and eco-friendly materials."
            },
            interiors: {
                title: "Home Interiors",
                desc: "Interior home works encompass a range of services aimed at enhancing the functionality and aesthetics of living spaces. These services include designing layouts, selecting furnishings, and implementing decorative elements that reflect the homeowner's style."
            }
        },
        gallery: {
            title: "Our Gallery",
            categories: {
                all: "All",
                peb: "PEB",
                roofing: "Roofing",
                container: "Container",
                interiors: "Interiors"
            }
        },
        footer: {
            company_desc: "We specialize in PEB Structures, Tensile Roofing, Container Solutions, and Home Interiors. Delivering quality and durability for all your construction needs.",
            locations: "Locations",
            registered_office: "Registered Office:",
            branch_address: "Branch Address:",
            contact_us: "Contact Us",
            rights: "© 2024 Guram Traders. All rights reserved."
        }
    },
    hi: {
        navbar: {
            home: "होम",
            services: "सेवाएं",
            gallery: "गैलरी",
            contact: "संपर्क"
        },
        hero: {
            welcome: "स्वागत है",
            subtitle: "PEB संरचनाओं, टेन्सिल रूफिंग, कंटेनर समाधान और प्रीमियम होम इंटीरियर में उत्कृष्टता।",
            explore: "सेवाएं देखें",
            contact: "संपर्क करें",
            scroll: "नीचे स्क्रॉल करें"
        },
        services: {
            title: "हमारी सेवाएं",
            subtitle: "आपकी आवश्यकताओं के अनुरूप शीर्ष स्तरीय निर्माण और डिजाइन समाधान प्रदान करना।",
            peb: {
                title: "PEB हाउस",
                desc: "PEB हाउस आर्किटेक्चर प्री-इंजीनियर्ड स्टील घटकों का उपयोग करता है, जिससे पारंपरिक तरीकों की तुलना में तेज और अधिक किफायती निर्माण संभव होता है। ये संरचनाएं मजबूत, हल्की और टिकाऊ होती हैं।",
                sub: ["फैक्ट्री", "वेयर हाउस", "इंडस्ट्रियल शेड", "कोल्ड स्टोरेज"]
            },
            tensile: {
                title: "टेन्सिल रूफिंग",
                desc: "टेन्सिल रूफिंग आर्किटेक्चर हल्के, टिकाऊ और गर्मी प्रतिरोधी संरचनाएं बनाने के लिए केबल्स या फ्रेम द्वारा समर्थित तनावग्रस्त कपड़े की झिल्लियों का उपयोग करता है। ये छतें स्टेडियमों और हवाई अड्डों जैसे बड़े अनुप्रयोगों के लिए आदर्श हैं।"
            },
            container: {
                title: "कैप्सूल कंटेनर",
                desc: "कैप्सूल कंटेनर हाउस कुशल, टिकाऊ जीवन के लिए डिज़ाइन किए गए कॉम्पैक्ट, मॉड्यूलर आवास हैं। अक्सर पुन: उपयोग किए गए शिपिंग कंटेनरों या प्रीफैब्रिकेटेड मॉड्यूल से निर्मित, ये घर स्मार्ट लेआउट और पर्यावरण के अनुकूल सामग्री के माध्यम से स्थान को अधिकतम करते हैं।"
            },
            interiors: {
                title: "होम इंटीरियर्स",
                desc: "इंटीरियर होम वर्क्स में रहने की जगहों की कार्यक्षमता और सौंदर्यशास्त्र को बढ़ाने के उद्देश्य से सेवाओं की एक श्रृंखला शामिल है। इन सेवाओं में लेआउट डिजाइन करना, फर्निशिंग का चयन करना और सजावटी तत्वों को लागू करना शामिल है।"
            }
        },
        gallery: {
            title: "हमारी गैलरी",
            categories: {
                all: "सभी",
                peb: "PEB",
                roofing: "रूफिंग",
                container: "कंटेनर",
                interiors: "इंटीरियर्स"
            }
        },
        footer: {
            company_desc: "हम PEB संरचनाओं, टेन्सिल रूफिंग, कंटेनर समाधान और होम इंटीरियर में विशेषज्ञ हैं। आपकी सभी निर्माण आवश्यकताओं के लिए गुणवत्ता और स्थायित्व प्रदान करना।",
            locations: "स्थान",
            registered_office: "पंजीकृत कार्यालय:",
            branch_address: "शाखा पता:",
            contact_us: "संपर्क करें",
            rights: "© 2024 गुरम ट्रेडर्स. सर्वाधिकार सुरक्षित."
        }
    },
    kn: {
        navbar: {
            home: "ಮುಖಪುಟ",
            services: "ಸೇವೆಗಳು",
            gallery: "ಗ್ಯಾಲರಿ",
            contact: "ಸಂಪರ್ಕ",
        },
        hero: {
            welcome: "ಇದಕ್ಕೆ ಸುಸ್ವಾಗತ",
            subtitle: "PEB ರಚನೆಗಳು, ಟೆನ್ಸೈಲ್ ರೂಫಿಂಗ್, ಕಂಟೈನರ್ ಪರಿಹಾರಗಳು ಮತ್ತು ಪ್ರೀಮಿಯಂ ಹೋಮ್ ಇಂಟೀರಿಯರ್‌ಗಳಲ್ಲಿ ಶ್ರೇಷ್ಠಣೆ.",
            explore: "ಸೇವೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
            contact: "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",
            scroll: "ಕೆಳಗೆ ಸ್ಕ್ರಾಲ್ ಮಾಡಿ"
        },
        services: {
            title: "ನಮ್ಮ ಸೇವೆಗಳು",
            subtitle: "ನಿಮ್ಮ ಅಗತ್ಯಗಳಿಗೆ ಅನುಗುಣವಾಗಿ ಉನ್ನತ ಮಟ್ಟದ ನಿರ್ಮಾಣ ಮತ್ತು ವಿನ್ಯಾಸ ಪರಿಹಾರಗಳನ್ನು ಒದಗಿಸುವುದು.",
            peb: {
                title: "PEB ಹೌಸ್",
                desc: "PEB ಹೌಸ್ ಆರ್ಕಿಟೆಕ್ಚರ್ ಪೂರ್ವ-ಯೋಜಿತ ಉಕ್ಕಿನ ಘಟಕಗಳನ್ನು ಬಳಸುತ್ತದೆ, ಇದು ಸಾಂಪ್ರದಾಯಿಕ ವಿಧಾನಗಳಿಗೆ ಹೋಲಿಸಿದರೆ ತ್ವರಿತ ಮತ್ತು ಹೆಚ್ಚು ವೆಚ್ಚ-ಪರಿಣಾಮಕಾರಿ ನಿರ್ಮಾಣಕ್ಕೆ ಅನುವು ಮಾಡಿಕೊಡುತ್ತದೆ. ಈ ರಚನೆಗಳು ಬಲವಾದ, ಹಗುರವಾದ ಮತ್ತು ಬಾಳಿಕೆ ಬರುವಂತಹದ್ದಾಗಿದೆ.",
                sub: ["ಕಾರ್ಖಾನೆ", "ವೇರ್ ಹೌಸ್", "ಕೈಗಾರಿಕಾ ಶೆಡ್", "ಶೀತಲ ಸಂಗ್ರಹ"]
            },
            tensile: {
                title: "ಟೆನ್ಸೈಲ್ ರೂಫಿಂಗ್",
                desc: "ಟೆನ್ಸೈಲ್ ರೂಫಿಂಗ್ ಆರ್ಕಿಟೆಕ್ಚರ್ ಹಗುರವಾದ, ಬಾಳಿಕೆ ಬರುವ ಮತ್ತು ಶಾಖ ನಿರೋಧಕ ರಚನೆಗಳನ್ನು ರಚಿಸಲು ಕೇಬಲ್‌ಗಳು ಅಥವಾ ಫ್ರೇಮ್‌ಗಳಿಂದ ಬೆಂಬಲಿತವಾದ ಒತ್ತಡದ ಬಟ್ಟೆಯ ಪೊರೆಗಳನ್ನು ಬಳಸುತ್ತದೆ. ಕ್ರೀಡಾಂಗಣಗಳು ಮತ್ತು ವಿಮಾನ ನಿಲ್ದಾಣಗಳಂತಹ ದೊಡ್ಡ ಅಪ್ಲಿಕೇಶನ್‌ಗಳಿಗೆ ಈ ಛಾವಣಿಗಳು ಸೂಕ್ತವಾಗಿವೆ."
            },
            container: {
                title: "ಕ್ಯಾಪ್ಸುಲ್ ಕಂಟೈನರ್",
                desc: "ಕ್ಯಾಪ್ಸುಲ್ ಕಂಟೈನರ್ ಮನೆಗಳು ಪರಿಣಾಮಕಾರಿ, ಸುಸ್ಥಿರ ಜೀವನಕ್ಕಾಗಿ ವಿನ್ಯಾಸಗೊಳಿಸಲಾದ ಕಾಂಪ್ಯಾಕ್ಟ್, ಮಾಡ್ಯುಲರ್ ವಾಸಸ್ಥಾನಗಳಾಗಿವೆ. ಮರುಬಳಕೆಯ ಶಿಪ್ಪಂಗ್ ಕಂಟೈನರ್‌ಗಳು ಅಥವಾ ಪೂರ್ವ ನಿರ್ಮಿತ ಮಾಡ್ಯೂಲ್‌ಗಳಿಂದ ನಿರ್ಮಿಸಲಾದ, ಈ ಮನೆಗಳು ಸ್ಮಾರ್ಟ್ ಲೇಔಟ್‌ಗಳು ಮತ್ತು ಪರಿಸರ ಸ್ನೇಹಿ ವಸ್ತುಗಳ ಮೂಲಕ ಜಾಗವನ್ನು ಗರಿಷ್ಠಗೊಳಿಸುತ್ತವೆ."
            },
            interiors: {
                title: "ಹೋಮ್ ಇಂಟೀರಿಯರ್ಸ್",
                desc: "ಇಂಟೀರಿಯರ್ ಹೋಮ್ ವರ್ಕ್ಸ್ ವಾಸದ ಸ್ಥಳಗಳ ಕ್ರಿಯಾತ್ಮಕತೆ ಮತ್ತು ಸೌಂದರ್ಯವನ್ನು ಹೆಚ್ಚಿಸುವ ಗುರಿಯನ್ನು ಹೊಂದಿರುವ ಸೇವೆಗಳ ಶ್ರೇಣಿಯನ್ನು ಒಳಗೊಂಡಿದೆ. ಈ ಸೇವೆಗಳು ವಿನ್ಯಾಸಗಳನ್ನು ರೂಪಿಸುವುದು, ಪೀಠೋಪಕರಣಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡುವುದು ಮತ್ತು ಅಲಂಕಾರಿಕ ಅಂಶಗಳನ್ನು ಅಳವಡಿಸುವುದನ್ನು ಒಳಗೊಂಡಿವೆ."
            }
        },
        gallery: {
            title: "ನಮ್ಮ ಗ್ಯಾಲರಿ",
            categories: {
                all: "ಎಲ್ಲಾ",
                peb: "PEB",
                roofing: "ರೂಫಿಂಗ್",
                container: "ಕಂಟೈನರ್",
                interiors: "ಇಂಟೀರಿಯರ್ಸ್"
            }
        },
        footer: {
            company_desc: "ನಾವು PEB ರಚನೆಗಳು, ಟೆನ್ಸೈಲ್ ರೂಫಿಂಗ್, ಕಂಟೈನರ್ ಪರಿಹಾರಗಳು ಮತ್ತು ಹೋಮ್ ಇಂಟೀರಿಯರ್‌ಗಳಲ್ಲಿ ಪರಿಣತಿ ಹೊಂದಿದ್ದೇವೆ. ನಿಮ್ಮ ಎಲ್ಲಾ ನಿರ್ಮಾಣ ಅಗತ್ಯಗಳಿಗೆ ಗುಣಮಟ್ಟ ಮತ್ತು ಬಾಳಿಕೆ ಒದಗಿಸುವುದು.",
            locations: "ಸ್ಥಳಗಳು",
            registered_office: "ನೋಂದಾಯಿತ ಕಚೇರಿ:",
            branch_address: "ಶಾಖೆಯ ವಿಳಾಸ:",
            contact_us: "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",
            rights: "© 2024 ಗುರಾಮ್ ಟ್ರೇಡರ್ಸ್. ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ."
        }
    }
};

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (section: string, key: string) => any;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
    const [language, setLanguage] = useState<Language>('en');

    const t = (section: string, key: string) => {
        try {
            const sectionData = translations[language][section] as any;
            if (!sectionData) return key;
            const value = sectionData[key];
            return value || key;
        } catch (error) {
            console.warn(`Translation missing for ${section}.${key}`);
            return key;
        }
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
