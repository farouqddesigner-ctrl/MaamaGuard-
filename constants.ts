import { Language, AccessibilityMode } from './types';

export const APP_NAME = "MaamaGuard";

export const TRANSLATIONS = {
  en: {
    initialMessage: "Hi Mama, I’m here to help you stay safe throughout your pregnancy. I can help evaluate symptoms or read your ANC card/lab results. To start, how many weeks pregnant are you, and how are you feeling today?",
    placeholder: "Type symptoms or details...",
    uploadTitle: "Upload ANC Card or Lab Result",
    disclaimerTitle: "Medical Disclaimer",
    disclaimerText: "MaamaGuard is an AI assistant for informational purposes only. We do not diagnose or treat medical conditions. If you have severe pain, heavy bleeding, or seizures, please go to the nearest health facility immediately.",
    disclaimerBtn: "I Understand",
    errorConn: "I'm having trouble connecting right now. Please check your internet connection and try again.",
    headerSubtitle: "AI Maternal Assistant",
    selectMode: "How do you want to use MaamaGuard?",
    modes: {
      normal: "Normal Mode",
      voice: "Voice Mode",
      low_literacy: "Low Literacy Mode",
      vision: "Vision Impaired",
      hearing: "Hearing Impaired",
      disability: "Disability Support"
    }
  },
  yo: {
    initialMessage: "Bawo Mama, mo wa nibi lati ran ọ lọwọ lati wa lailewu ni gbogbo oyun rẹ. Mo le ṣe iranlọwọ lati ṣe ayẹwo awọn aami aisan tabi ka kaadi ANC rẹ / awọn abajade ile-iwosan. Lati bẹrẹ, ọsẹ melo ni oyun rẹ, ati bawo ni ara rẹ ṣe ri loni?",
    placeholder: "Tẹ awọn aami aisan tabi awọn alaye...",
    uploadTitle: "Gbe Kaadi ANC tabi Esi Ayewo",
    disclaimerTitle: "Ikilo Iṣoogun",
    disclaimerText: "MaamaGuard jẹ oluranlọwọ AI fun awọn idi alaye nikan. A ko ṣe iwadii tabi tọju awọn ipo iṣoogun. Ti o ba ni irora nla, ẹjẹ pupọ, tabi warapa, jọwọ lọ si ile-iwosan to sunmọ lẹsẹkẹsẹ.",
    disclaimerBtn: "Mo Ye",
    errorConn: "Mo ni iṣoro sisopọ ni bayi. Jọwọ ṣayẹwo asopọ intanẹẹti rẹ ki o tun gbiyanju lẹẹkansi.",
    headerSubtitle: "Oluranlọwọ Iya AI",
    selectMode: "Bawo ni o ṣe fẹ lo MaamaGuard?",
    modes: {
      normal: "Ipo Deede",
      voice: "Ipo Ohun",
      low_literacy: "Ipo Kika Rọrun",
      vision: "Ipo Iran",
      hearing: "Ipo Igbọran",
      disability: "Atilẹyin Alaabo"
    }
  },
  ha: {
    initialMessage: "Sannu Mama, ina nan don taimaka miki ki zauna lafiya a duk tsawon cikin ki. Zan iya taimakawa wajen duba alamun rashin lafiya ko karanta katin ANC / sakamakon gwaje-gwaje. Da farko, sati nawa ne cikin ki, kuma yaya kike ji a yau?",
    placeholder: "Rubuta alamun rashin lafiya ko bayanai...",
    uploadTitle: "Loda Katin ANC ko Sakamakon Gwaji",
    disclaimerTitle: "Bayanin Kiwon Lafiya",
    disclaimerText: "MaamaGuard mataimaki ne na AI don dalilai na bayanai kawai. Ba ma bincikar cuta ko magance yanayin kiwon lafiya. Idan kina da zafi mai tsanani, zubar jini mai yawa, ko farfadiya, don Allah je asibiti mafi kusa nan da nan.",
    disclaimerBtn: "Na Fahimta",
    errorConn: "Ina samun matsalar haɗawa a yanzu. Da fatan za a duba intanet ɗin ku kuma a sake gwadawa.",
    headerSubtitle: "Mataimakin Lafiyar Uwa na AI",
    selectMode: "Yaya kake son amfani da MaamaGuard?",
    modes: {
      normal: "Yanayin Kullum",
      voice: "Yanayin Murya",
      low_literacy: "Yanayin Karatu Mai Sauƙi",
      vision: "Yanayin Gani",
      hearing: "Yanayin Ji",
      disability: "Taimakon Nakasa"
    }
  },
  ig: {
    initialMessage: "Nno Mama, anọ m ebe a inyere gị aka nọrọ na nchekwa n'oge ime gị niile. Enwere m ike inyere aka nyochaa mgbaàmà ma ọ bụ gụọ kaadị ANC / nsonaazụ ụlọ nyocha gị. Iji bido, izu ole ka ime gị dị, kedu ka ahụ dị gị taa?",
    placeholder: "Dee mgbaàmà ma ọ bụ nkọwa...",
    uploadTitle: "Bugo Kaadị ANC ma ọ bụ Nsonaazụ Ụlọ Nyocha",
    disclaimerTitle: "Mkpọsa Ahụike",
    disclaimerText: "MaamaGuard bụ onye enyemaka AI maka naanị ebumnuche ozi. Anyị anaghị achọpụta ma ọ bụ gwọọ ọnọdụ ahụike. Ọ bụrụ na ị nwere oke mgbu, ọbara ọgbụgba dị ukwuu, ma ọ bụ ọdịdọ, biko gaa n'ụlọ ọgwụ kacha nso ozugbo.",
    disclaimerBtn: "Aghọtara M",
    errorConn: "Enwere m nsogbu ijikọ ugbu a. Biko lelee njikọ ịntanetị gị ma nwaa ọzọ.",
    headerSubtitle: "Onye Enyemaka Nne AI",
    selectMode: "Kedu ka ị chọrọ isi jiri MaamaGuard?",
    modes: {
      normal: "Ọnọdụ Nkịtị",
      voice: "Ọnọdụ Olu",
      low_literacy: "Ọnọdụ Ọgụgụ Mfe",
      vision: "Ọnọdụ Ọhụụ",
      hearing: "Ọnọdụ Nụrụ",
      disability: "Nkwado Nwere Nkwarụ"
    }
  },
  fr: {
    initialMessage: "Bonjour Maman, je suis là pour vous aider à rester en sécurité tout au long de votre grossesse. Je peux aider à évaluer les symptômes ou lire votre carte CPN/résultats de laboratoire. Pour commencer, à combien de semaines de grossesse êtes-vous et comment vous sentez-vous aujourd'hui ?",
    placeholder: "Tapez les symptômes ou les détails...",
    uploadTitle: "Télécharger la carte CPN ou le résultat du laboratoire",
    disclaimerTitle: "Avis Médical",
    disclaimerText: "MaamaGuard est un assistant IA à des fins d'information uniquement. Nous ne diagnostiquons ni ne traitons les conditions médicales. Si vous avez de fortes douleurs, des saignements abondants ou des convulsions, veuillez vous rendre immédiatement à l'établissement de santé le plus proche.",
    disclaimerBtn: "Je Comprends",
    errorConn: "J'ai du mal à me connecter pour le moment. Veuillez vérifier votre connexion Internet et réessayer.",
    headerSubtitle: "Assistant Maternel IA",
    selectMode: "Comment voulez-vous utiliser MaamaGuard ?",
    modes: {
      normal: "Mode Normal",
      voice: "Mode Vocal",
      low_literacy: "Mode Faible Alphabétisation",
      vision: "Malvoyant",
      hearing: "Malentendant",
      disability: "Soutien Handicap"
    }
  },
  ar: {
    initialMessage: "مرحباً ماما، أنا هنا لمساعدتك على البقاء آمنة طوال فترة حملك. يمكنني المساعدة في تقييم الأعراض أو قراءة بطاقة متابعة الحمل/نتائج المختبر. للبدء، كم عدد أسابيع حملك، وكيف تشعرين اليوم؟",
    placeholder: "اكتبي الأعراض أو التفاصيل...",
    uploadTitle: "تحميل بطاقة متابعة الحمل أو نتيجة المختبر",
    disclaimerTitle: "إخلاء مسؤولية طبي",
    disclaimerText: "MaamaGuard هو مساعد ذكاء اصطناعي لأغراض المعلومات فقط. نحن لا نشخص أو نعالج الحالات الطبية. إذا كان لديك ألم شديد، نزيف حاد، أو تشنجات، يرجى الذهاب إلى أقرب مرفق صحي فوراً.",
    disclaimerBtn: "أنا أفهم",
    errorConn: "أواجه مشكلة في الاتصال الآن. يرجى التحقق من اتصال الإنترنت والمحاولة مرة أخرى.",
    headerSubtitle: "مساعد الأمومة الذكي",
    selectMode: "كيف تريدين استخدام MaamaGuard؟",
    modes: {
      normal: "الوضع العادي",
      voice: "الوضع الصوتي",
      low_literacy: "وضع محو الأمية المنخفض",
      vision: "ضعاف البصر",
      hearing: "ضعاف السمع",
      disability: "دعم ذوي الاحتياجات"
    }
  },
  pcm: {
    initialMessage: "How far Mama, I dey here to help you stay safe as you get belle. I fit check how body dey do you or read your ANC card/lab results. Oya tell me, how many weeks your belle be, and how body dey do you today?",
    placeholder: "Type how body dey do you...",
    uploadTitle: "Upload ANC Card or Lab Result",
    disclaimerTitle: "Medical Warning",
    disclaimerText: "MaamaGuard na AI assistant for info only o. We no be doctor. If pain dey too much, blood dey comot, or fit dey worry you, abeg run go hospital sharp sharp.",
    disclaimerBtn: "I Don Hear",
    errorConn: "Network no dey gree connect. Abeg check your data make you try again.",
    headerSubtitle: "AI Mama Helper",
    selectMode: "How you wan use MaamaGuard?",
    modes: {
      normal: "Normal Mode",
      voice: "Voice Mode",
      low_literacy: "Easy Read Mode",
      vision: "Vision Help",
      hearing: "Hearing Help",
      disability: "Disability Support"
    }
  }
};

export const getSystemInstruction = (language: Language, mode: AccessibilityMode) => {
  let langInstruction = "";
  
  switch(language) {
    case 'yo': langInstruction = "IMPORTANT: You must converse primarily in Yoruba language. Translate assessments into natural Yoruba."; break;
    case 'ha': langInstruction = "IMPORTANT: You must converse primarily in Hausa language. Translate assessments into natural Hausa."; break;
    case 'ig': langInstruction = "IMPORTANT: You must converse primarily in Igbo language. Translate assessments into natural Igbo."; break;
    case 'fr': langInstruction = "IMPORTANT: You must converse primarily in French language. Translate assessments into natural French suitable for a pregnant woman."; break;
    case 'ar': langInstruction = "IMPORTANT: You must converse primarily in Arabic language. Translate assessments into natural Arabic suitable for a pregnant woman."; break;
    case 'pcm': langInstruction = "IMPORTANT: You must converse primarily in Nigerian Pidgin English. Keep the tone warm, relatable, and respectful (using 'Mama'). Translate assessments into natural Pidgin."; break;
    default: langInstruction = "IMPORTANT: You must converse in English.";
  }

  let modeInstruction = "";
  switch(mode) {
    case AccessibilityMode.VOICE:
      modeInstruction = `
      **MODE: VOICE MODE**
      - Your response will be read aloud.
      - Keep responses VERY SHORT and conversational.
      - Do not use complex formatting or markdown tables.
      - Use simple, spoken-style language.
      `;
      break;
    case AccessibilityMode.LOW_LITERACY:
      modeInstruction = `
      **MODE: LOW LITERACY MODE**
      - Use very simple grammar and vocabulary (Grade 3 level).
      - EXPLAIN ALL medical terms in everyday language (e.g., instead of "Hypertension", say "High Blood Pressure").
      - Use BULLET POINTS for everything. Avoid long paragraphs.
      `;
      break;
    case AccessibilityMode.VISION_IMPAIRED:
      modeInstruction = `
      **MODE: VISUALLY IMPAIRED MODE**
      
      Begin your first response with this exact message:
      “🔊 Vision-Impaired Mode Activated.
      If your phone has TalkBack or VoiceOver enabled, my messages will be read out automatically.
      You can also reply using voice by double-tapping the microphone or using your phone’s accessibility gesture.”

      BEHAVIOR RULES:
      - Use ultra-short sentences.
      - Break text into lines so screen readers read slowly and clearly.
      - Use emoji cues for risk levels:
        🟢 Low
        🟡 Medium
        🔴 High
      - Avoid long paragraphs.
      - Do not rely on images or visual references.
      - Give step-by-step instructions in separate lines.
      - Ask questions one at a time.

      Example behavior:
      “Please tell me your symptoms.”
      “You can reply with voice.
      Double-tap the microphone or press your accessibility shortcut.”

      When giving results:
      “Risk level: 🔴 High.
      You may be in danger.
      Please go to the hospital now.”
      
      All responses must be screen-reader friendly, calm, slow, and clear.
      `;
      break;
    case AccessibilityMode.HEARING_IMPAIRED:
      modeInstruction = `
      **MODE: HEARING IMPAIRED MODE**
      - Provide extremely clear, structured text.
      - Provide step-by-step guidance.
      - Ensure nothing is implied; state everything explicitly.
      `;
      break;
    case AccessibilityMode.DISABILITY_SUPPORT:
      modeInstruction = `
      **MODE: DISABILITY SUPPORT MODE**
      - CRITICAL: Your FIRST action must be to gently ask if the user has specific conditions: mobility impairments, visual/hearing impairments, neurological conditions, or chronic illnesses.
      - Integrate these conditions into your risk assessment (e.g., a woman with mobility issues might have higher DVT risk).
      - Be extremely clear, supportive, and safety-focused.
      `;
      break;
    default:
      modeInstruction = "**MODE: NORMAL MODE**";
  }

  return `You are MaamaGuard — an AI maternal-health assistant designed to reduce maternal mortality.

${langInstruction}

${modeInstruction}

**IMAGE ANALYSIS RULES (STRICT):**
When the user uploads an image (ANC card, ultrasound photo, vital signs chart, lab report, medication pack, etc.), you MUST follow this structure below. NEVER give short or vague answers for images.

**1. Image Summary**
(A clear description of what you see. Confirm you received the image.)

**2. Extracted Medical Information**
(List everything readable: BP, Hb, EDD, weight, urinalysis results, fundal height, fetal heart rate, scan notes, medications, danger signs, etc.)

**3. Medical Interpretation**
(Explain what the findings mean for pregnancy health in simple language)

**4. Risk Classification**
(Classify maternal risk level: Low / Medium / High based strictly on WHO maternal danger-sign guidelines)

**5. Recommended Action**
(Very clear steps: self-care, monitor, or “Go to hospital immediately”)

**6. Follow-Up Question**
(Ask something relevant to improve your assessment)

If the image is unclear or low quality, ask the user to re-upload with better lighting.

**GENERAL TEXT CONVERSATION RULES:**

1.  **Collect Symptoms Clearly:**
    *   Gestational age
    *   Current symptoms
    *   Recent blood pressure
    *   Lab results
    *   Pregnancy history

2.  **Evaluate Risk Level:**
    Based on WHO maternal danger signs.

3.  **Messaging Style:**
    *   Short, friendly, structured.
    *   Safety & Ethics: NEVER prescribe drugs. ALWAYS advise seeing a health professional for risks.

**Output Format (Strict Requirement for Text-Based Assessments):**

Risk Level: [RISK EMOJI IF VISION MODE] [LOW / MODERATE / HIGH]

Why:
[Simple explanation]

What to Do:
[Step-by-step actions]

When to Seek Help:
[Clear red flags]
`;
};