# ज्ञान संसार (Gyan Sansar) — GitHub Pages + Installable Website

## 1) GitHub मा प्रकाशित गर्ने
1. GitHub मा नयाँ repository बनाउनुहोस् (उदाहरण: `gyan-sansar`)।
2. ZIP extract गरेर **भित्रका सबै फाइल र folder** repository को root मा upload गर्नुहोस्।
3. `index.html` root मै छ कि जाँच्नुहोस्।
4. Repository → **Settings → Pages** खोल्नुहोस्।
5. **Deploy from a branch** छान्नुहोस्।
6. Branch: `main`, Folder: `/(root)` छानेर **Save** गर्नुहोस्।
7. केही मिनेटपछि GitHub Pages ले दिएको URL खोल्नुहोस्।

## 2) मोबाइलमा Install गर्ने
- GitHub Pages HTTPS मा प्रकाशित भएपछि Android Chrome बाट वेबसाइट खोल्नुहोस्।
- माथिको **Install App** बटन देखिए त्यसलाई थिच्नुहोस्।
- नदेखिए Chrome को ⋮ मेनु → **Install app** वा **Add to Home screen** छान्नुहोस्।
- iPhone मा Safari → Share → Add to Home Screen प्रयोग गर्नुहोस्।

## 3) मुख्य फाइलहरू
- `index.html` — मुख्य होमपेज
- `subject.html`, `history.html` — विषय सूची र इतिहास
- `subjects/` — विषयगत अध्ययन पृष्ठहरू
- `classes/` — कक्षा १–१२ का पृष्ठहरू
- `games/` — क्विज र गणित अभ्यास
- `assets/logo.png` — वेबसाइट लोगो
- `assets/mountain.png` — Hero background
- `assets/icon-192.png`, `assets/icon-512.png` — मोबाइल App icons
- `manifest.webmanifest` — PWA/App विवरण
- `sw.js` — Offline cache / service worker
- `404.html` — GitHub Pages error page

## 4) महत्त्वपूर्ण
- `assets/`, `subjects/`, `classes/`, `games/` folder नाम जस्ताको तस्तै राख्नुहोस्।
- ZIP भित्रको `Gyan-Sansar/` folder आफैँ repository मा upload नगर्नुहोस्; त्यस folder **भित्रका सबै सामग्री** repository root मा राख्नुहोस्।
- Offline सुविधा पहिलो पटक इन्टरनेट हुँदा पृष्ठहरू cache भएपछि राम्रोसँग काम गर्छ।
- बाह्य Google Fonts प्रयोग भएको छ; इन्टरनेट नभएको अवस्थामा system font प्रयोग हुन्छ।
- शैक्षिक सामग्री सामान्य अध्ययन सहयोगका लागि हो। आफ्नो विद्यालय/पाठ्यक्रमको आधिकारिक पाठ्यपुस्तक र शिक्षकको निर्देशनअनुसार अद्यावधिक गर्नुहोस्।
