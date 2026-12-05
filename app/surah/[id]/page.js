import { getSurahMultipleEditions } from '../../lib/api';
import { getSurahInfo } from '../../lib/surahInfo';
import JsonLd from '../../components/JsonLd';
import SurahDetail from './SurahDetail';

const SURAH_NAMES = {
  1: 'Al-Fatihah', 2: 'Al-Baqarah', 3: 'Ali Imran', 4: 'An-Nisa', 5: 'Al-Maidah',
  6: 'Al-Anam', 7: 'Al-Araf', 8: 'Al-Anfal', 9: 'At-Tawbah', 10: 'Yunus',
  11: 'Hud', 12: 'Yusuf', 13: 'Ar-Rad', 14: 'Ibrahim', 15: 'Al-Hijr',
  16: 'An-Nahl', 17: 'Al-Isra', 18: 'Al-Kahf', 19: 'Maryam', 20: 'Taha',
  21: 'Al-Anbiya', 22: 'Al-Hajj', 23: 'Al-Muminun', 24: 'An-Nur', 25: 'Al-Furqan',
  26: 'Ash-Shuara', 27: 'An-Naml', 28: 'Al-Qasas', 29: 'Al-Ankabut', 30: 'Ar-Rum',
  31: 'Luqman', 32: 'As-Sajdah', 33: 'Al-Ahzab', 34: 'Saba', 35: 'Fatir',
  36: 'Ya-Sin', 37: 'As-Saffat', 38: 'Sad', 39: 'Az-Zumar', 40: 'Ghafir',
  41: 'Fussilat', 42: 'Ash-Shura', 43: 'Az-Zukhruf', 44: 'Ad-Dukhan', 45: 'Al-Jathiyah',
  46: 'Al-Ahqaf', 47: 'Muhammad', 48: 'Al-Fath', 49: 'Al-Hujurat', 50: 'Qaf',
  51: 'Adh-Dhariyat', 52: 'At-Tur', 53: 'An-Najm', 54: 'Al-Qamar', 55: 'Ar-Rahman',
  56: 'Al-Waqiah', 57: 'Al-Hadid', 58: 'Al-Mujadilah', 59: 'Al-Hashr', 60: 'Al-Mumtahanah',
  61: 'As-Saff', 62: 'Al-Jumuah', 63: 'Al-Munafiqun', 64: 'At-Taghabun', 65: 'At-Talaq',
  66: 'At-Tahrim', 67: 'Al-Mulk', 68: 'Al-Qalam', 69: 'Al-Haqqah', 70: 'Al-Maarij',
  71: 'Nuh', 72: 'Al-Jinn', 73: 'Al-Muzzammil', 74: 'Al-Muddaththir', 75: 'Al-Qiyamah',
  76: 'Al-Insan', 77: 'Al-Mursalat', 78: 'An-Naba', 79: 'An-Naziat', 80: 'Abasa',
  81: 'At-Takwir', 82: 'Al-Infitar', 83: 'Al-Mutaffifin', 84: 'Al-Inshiqaq', 85: 'Al-Buruj',
  86: 'At-Tariq', 87: 'Al-Ala', 88: 'Al-Ghashiyah', 89: 'Al-Fajr', 90: 'Al-Balad',
  91: 'Ash-Shams', 92: 'Al-Layl', 93: 'Ad-Duha', 94: 'Ash-Sharh', 95: 'At-Tin',
  96: 'Al-Alaq', 97: 'Al-Qadr', 98: 'Al-Bayyinah', 99: 'Az-Zalzalah', 100: 'Al-Adiyat',
  101: 'Al-Qariah', 102: 'At-Takathur', 103: 'Al-Asr', 104: 'Al-Humazah', 105: 'Al-Fil',
  106: 'Quraysh', 107: 'Al-Maun', 108: 'Al-Kawthar', 109: 'Al-Kafirun', 110: 'An-Nasr',
  111: 'Al-Masad', 112: 'Al-Ikhlas', 113: 'Al-Falaq', 114: 'An-Nas'
};

const SURAH_TRANSLATIONS = {
  1: 'The Opening', 2: 'The Cow', 3: 'Family of Imran', 4: 'The Women', 5: 'The Table Spread',
  6: 'The Cattle', 7: 'The Heights', 8: 'The Spoils of War', 9: 'The Repentance', 10: 'Jonah',
  11: 'Hud', 12: 'Joseph', 13: 'The Thunder', 14: 'Abraham', 15: 'The Rocky Tract',
  16: 'The Bee', 17: 'The Night Journey', 18: 'The Cave', 19: 'Mary', 20: 'Ta-Ha',
  21: 'The Prophets', 22: 'The Pilgrimage', 23: 'The Believers', 24: 'The Light', 25: 'The Criterion',
  26: 'The Poets', 27: 'The Ant', 28: 'The Stories', 29: 'The Spider', 30: 'The Romans',
  31: 'Luqman', 32: 'The Prostration', 33: 'The Combined Forces', 34: 'Sheba', 35: 'The Originator',
  36: 'Ya-Sin', 37: 'Those Who Set The Ranks', 38: 'Sad', 39: 'The Troops', 40: 'The Forgiver',
  41: 'Explained in Detail', 42: 'The Consultation', 43: 'The Ornaments of Gold', 44: 'The Smoke', 45: 'The Crouching',
  46: 'The Wind-Curved Sandhills', 47: 'Muhammad', 48: 'The Victory', 49: 'The Rooms', 50: 'Qaf',
  51: 'The Winnowing Winds', 52: 'The Mount', 53: 'The Star', 54: 'The Moon', 55: 'The Beneficent',
  56: 'The Inevitable', 57: 'The Iron', 58: 'The Pleading Woman', 59: 'The Exile', 60: 'She That Is Examined',
  61: 'The Ranks', 62: 'The Congregation', 63: 'The Hypocrites', 64: 'The Mutual Disillusion', 65: 'The Divorce',
  66: 'The Prohibition', 67: 'The Sovereignty', 68: 'The Pen', 69: 'The Reality', 70: 'The Ascending Stairways',
  71: 'Noah', 72: 'The Jinn', 73: 'The Enshrouded One', 74: 'The Cloaked One', 75: 'The Resurrection',
  76: 'Man', 77: 'The Emissaries', 78: 'The Tidings', 79: 'The Draggers Forth', 80: 'He Frowned',
  81: 'The Overthrowing', 82: 'The Cleaving', 83: 'The Defrauding', 84: 'The Sundering', 85: 'The Mansions of the Stars',
  86: 'The Morning Star', 87: 'The Most High', 88: 'The Overwhelming', 89: 'The Dawn', 90: 'The City',
  91: 'The Sun', 92: 'The Night', 93: 'The Morning Hours', 94: 'The Relief', 95: 'The Fig',
  96: 'The Clot', 97: 'The Power', 98: 'The Clear Proof', 99: 'The Earthquake', 100: 'The Courser',
  101: 'The Calamity', 102: 'The Rivalry in Worldly Increase', 103: 'The Declining Day', 104: 'The Traducer', 105: 'The Elephant',
  106: 'Quraysh', 107: 'The Small Kindnesses', 108: 'The Abundance', 109: 'The Disbelievers', 110: 'The Divine Support',
  111: 'The Palm Fiber', 112: 'The Sincerity', 113: 'The Daybreak', 114: 'Mankind'
};

const AYAH_COUNTS = {
  1:7, 2:286, 3:200, 4:176, 5:120, 6:165, 7:206, 8:75, 9:129, 10:109,
  11:123, 12:111, 13:43, 14:52, 15:99, 16:128, 17:111, 18:110, 19:98, 20:135,
  21:112, 22:78, 23:118, 24:64, 25:77, 26:227, 27:93, 28:88, 29:69, 30:60,
  31:34, 32:30, 33:73, 34:54, 35:45, 36:83, 37:182, 38:88, 39:75, 40:85,
  41:54, 42:53, 43:89, 44:59, 45:37, 46:35, 47:38, 48:29, 49:18, 50:45,
  51:60, 52:49, 53:62, 54:55, 55:78, 56:96, 57:29, 58:22, 59:24, 60:13,
  61:14, 62:11, 63:11, 64:18, 65:12, 66:12, 67:30, 68:52, 69:52, 70:44,
  71:28, 72:28, 73:20, 74:56, 75:40, 76:31, 77:50, 78:40, 79:46, 80:42,
  81:29, 82:19, 83:36, 84:25, 85:22, 86:17, 87:19, 88:26, 89:30, 90:20,
  91:15, 92:21, 93:11, 94:8, 95:8, 96:19, 97:5, 98:8, 99:8, 100:11,
  101:11, 102:8, 103:3, 104:9, 105:5, 106:4, 107:7, 108:3, 109:6, 110:3,
  111:5, 112:4, 113:5, 114:6
};

export async function generateStaticParams() {
  return Array.from({ length: 114 }, (_, i) => ({
    id: String(i + 1),
  }));
}

function buildSurahSchema(id) {
  const name = SURAH_NAMES[id] || `Surah ${id}`;
  const translation = SURAH_TRANSLATIONS[id] || '';
  const info = getSurahInfo(id);

  return {
    '@context': 'https://schema.org',
    '@type': 'Book',
    name: `Surah ${name} (${translation})`,
    alternateName: name,
    description: info.summary || `Full text of Surah ${name} with English translation from the Holy Quran.`,
    numberOfPages: 0,
    bookFormat: 'https://schema.org/EBook',
    author: {
      '@type': 'Organization',
      name: 'Holy Quran',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Quran Web App',
      url: 'https://quran.learntrueislam.com',
    },
    inLanguage: ['ar', 'en'],
    url: `https://quran.learntrueislam.com/surah/${id}`,
  };
}

export async function generateMetadata({ params }) {
  const id = Number(params.id);
  const name = SURAH_NAMES[id] || `Surah ${id}`;
  const translation = SURAH_TRANSLATIONS[id] || '';
  const info = getSurahInfo(id);

  const description = info.summary
    ? `${info.summary.substring(0, 155)}...`
    : `Read and listen to Surah ${name} (${translation}) — Arabic text with Sahih International English translation and audio recitation. Full chapter with all ${AYAH_COUNTS[id] || ''} verses.`;

  return {
    title: `Surah ${name} (${translation}) - Full Arabic Text & English Translation | Quran Web App`,
    description,
    keywords: [`Surah ${name}`, `Surah ${name} ${translation}`, `Quran Chapter ${id}`, 'Quran with English translation', 'Read Quran online', 'Arabic Quran text'],
    openGraph: {
      title: `Surah ${name} (${translation}) - Full Arabic Text & English Translation`,
      description,
      type: 'article',
      siteName: 'Quran Web App',
    },
    twitter: {
      card: 'summary',
      title: `Surah ${name} (${translation}) - Full Arabic Text & English Translation`,
      description,
    },
  };
}

export default async function SurahPage({ params }) {
  const id = Number(params.id);
  const schema = buildSurahSchema(id);
  let initialData = null;

  try {
    const data = await getSurahMultipleEditions(id, ['ar.alafasy', 'en.sahih']);
    const arabicData = data.data[0];
    const translationData = data.data[1];

    const combinedAyahs = arabicData.ayahs.map((ayah, index) => ({
      text: ayah.text,
      translationText: translationData.ayahs[index]?.text || '',
      number: ayah.numberInSurah,
      audio: ayah.audio || null,
    }));

    initialData = {
      ...arabicData,
      ayahs: combinedAyahs
    };
  } catch {
    // Client component will handle the error state
  }

  return (
    <>
      <JsonLd data={schema} />
      <SurahDetail initialData={initialData} />
    </>
  );
}
