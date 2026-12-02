/**
 * ─────────────────────────────────────────────────────────────
 *  Golden Moment — a red-velvet-curtain wedding invitation
 *  Shabnam with Sunny · 30 Jan – 1 Feb 2027 · Rotary Bhawan, Palampur (H.P.)
 *
 *  Every name, date, timing, venue, phone number and line of copy is in this
 *  one file (taken from the printed invitation card). Components never
 *  hard-code any of it.
 * ─────────────────────────────────────────────────────────────
 */

export type Bi = { en: string; hi: string }

export type EventKind = 'maine' | 'sangeet' | 'samuhat' | 'hawan' | 'dham' | 'barat' | 'dinner' | 'vidai'

export interface GmEvent {
  id: string
  kind: EventKind
  name: Bi
  /** Local start, ISO without "Z" (IST). */
  start: string
  /** Optional local end time "HH:mm" on the same day (e.g. Dham 12:00 → 15:00). */
  end?: string
  /** Calendar length in hours (used by Add to calendar). */
  hours: number
}

export interface GmDay {
  id: string
  /** YYYY-MM-DD */
  date: string
  events: GmEvent[]
}

const bi = (en: string, hi: string): Bi => ({ en, hi })

export const goldenMoment = {
  meta: {
    pageTitle: 'Shabnam & Sunny — Wedding Invitation',
    themeColor: '#7a1021',
  },

  /**
   * Song that fades in when the curtains open (shared with Royal Rose).
   * To change it: put an mp3 in /public/songs and set src. Empty = no music button.
   */
  music: { src: '/songs/vaaroon-forever.mp3', title: 'Vaaroon — Forever' },

  timeZone: 'Asia/Kolkata',
  timezoneOffset: '+05:30',

  /** Sacred opening verse, exactly as printed on the card. */
  shloka: ['विघ्न हरण मंगल करण, श्री गणपति महाराज।', 'प्रथम निमंत्रण आपको पूरण करिये काज ॥'],

  /** Who is inviting. */
  host: {
    name: bi('Smt. Bimla Devi', 'श्रीमती बिमला देवी'),
    relation: bi('W/o Late Sh. Garib Dass', 'धर्मपत्नी स्व. श्री गरीब दास'),
    invite: bi(
      'solicit your gracious presence on the auspicious occasion of the wedding ceremony of her beloved grand daughter',
      'अपनी लाडली पोती के शुभ विवाह समारोह में आपकी गरिमामयी उपस्थिति के लिए सादर आमंत्रित करती हैं',
    ),
    address: bi('Ward No. 02, M.C. Palampur, Distt. Kangra (H.P.)', 'वार्ड नं. 02, एम.सी. पालमपुर, ज़िला कांगड़ा (हि.प्र.)'),
  },

  bride: {
    name: bi('Shabnam', 'शबनम'),
    parentage: bi('D/o Smt. Binta Devi & Late Sh. Rakesh Kumar Mehra', 'सुपुत्री श्रीमती बिंता देवी एवं स्व. श्री राकेश कुमार मेहरा'),
  },
  groom: {
    name: bi('Sunny', 'सन्नी'),
    parentage: bi('S/o Smt. Anita Devi & Sh. Rakesh Kumar Chauhan', 'सुपुत्र श्रीमती अनीता देवी एवं श्री राकेश कुमार चौहान'),
    residence: bi('R/o Vill. &P.O. Bhuana Teh. Panchrukhi Distt. Kangra (H.P.)', 'निवासी ग्राम व डाकघर भुआणा, तह. पंचरुखी, ज़िला कांगड़ा (हि.प्र.)'),
  },

  /** The three days of celebration, in order. */
  days: [
    {
      id: 'day-1',
      date: '2027-01-30',
      events: [
        { id: 'maine', kind: 'maine', name: bi('Maine', 'Maine'), start: '2027-01-30T18:00:00', hours: 1 },
        { id: 'ladies-sangeet', kind: 'sangeet', name: bi('Ladies Sangeet', 'लेडीज़ संगीत'), start: '2027-01-30T19:00:00', hours: 3 },
      ],
    },
    {
      id: 'day-2',
      date: '2027-01-31',
      events: [
        { id: 'samuhat', kind: 'samuhat', name: bi('Samuhat', 'Samuhat'), start: '2027-01-31T10:00:00', hours: 1 },
        { id: 'shanti-hawan', kind: 'hawan', name: bi('Shanti Hawan', 'शांति हवन'), start: '2027-01-31T11:00:00', hours: 1 },
        { id: 'dham', kind: 'dham', name: bi('Dham', 'धाम'), start: '2027-01-31T12:00:00', end: '15:00', hours: 3 },
        { id: 'barat', kind: 'barat', name: bi('Reception of Barat', 'बारात का स्वागत'), start: '2027-01-31T17:00:00', hours: 2 },
        { id: 'dinner', kind: 'dinner', name: bi('Dinner', 'रात्रिभोज'), start: '2027-01-31T20:00:00', hours: 3 },
      ],
    },
    {
      id: 'day-3',
      date: '2027-02-01',
      events: [{ id: 'doli-vidai', kind: 'vidai', name: bi('Doli Vidai', 'डोली विदाई'), start: '2027-02-01T08:00:00', hours: 1 }],
    },
  ] satisfies GmDay[],

  venue: {
    name: bi('Rotary Bhawan Palampur', 'रोटरी भवन पालमपुर'),
    address: bi('Distt. Kangra (H.P.)', 'ज़िला कांगड़ा (हि.प्र.)'),
    /** Used for Google Maps search + directions. */
    mapQuery: 'Rotary Bhawan, Palampur, Kangra, Himachal Pradesh',
    /** Paste an exact Google Maps share link here when you have one. */
    mapLink: null as string | null,
  },

  rsvp: {
    from: bi('All Family Members', 'समस्त परिवारजन'),
    phones: ['94180-33162', '94182-01420'],
    /** WhatsApp number with country code, digits only. Empty = guest picks a contact. */
    whatsappNumber: '919418033162',
    maxGuests: 10,
  },

  /** The little note printed at the bottom of the card. */
  littleOnes: {
    text: bi('Please, please come to my Mausi’s wedding!', 'मेरी मौसी की शादी में जलूल-जलूल आना'),
    from: 'गौरवी',
    fromEn: 'Gauravi',
  },

  compliments: {
    label: bi('With Best Compliments From', 'सप्रेम भेंट'),
    names: bi('All Relatives & Friends', 'समस्त रिश्तेदार एवं मित्रगण'),
  },
  cordialFrom: bi('A Cordial Invitation From', 'सादर आमंत्रणकर्ता'),

  /** Photo of the printed card — shown in full, with a download link. */
  card: { src: '/invites/golden-moment-wedding/card.webp', alt: 'The printed wedding invitation card for Shabnam and Sunny' },

  copy: {
    wedding: bi('Wedding Invitation', 'विवाह निमंत्रण'),
    tapCurtain: bi('Tap to open the curtains', 'पर्दा खोलने के लिए छुएँ'),
    ganeshNamah: bi('॥ Shri Ganeshaya Namah ॥', '॥ श्री गणेशाय नमः ॥'),
    withLabel: bi('with', 'संग'),
    goldenMoment: bi('Golden Moment', 'स्वर्णिम क्षण'),
    celebrationsBegin: bi('The celebrations begin in', 'उत्सव आरंभ होने में'),
    addToCalendar: bi('Add to calendar', 'कैलेंडर में जोड़ें'),
    venue: bi('Venue', 'स्थल'),
    findYourWay: bi('Find your way', 'मार्ग देखें'),
    directions: bi('Get directions', 'मार्ग देखें'),
    copyAddress: bi('Copy address', 'पता कॉपी करें'),
    copied: bi('Copied', 'कॉपी हुआ'),
    rsvp: bi('R.S.V.P.', 'सूचित करें'),
    card: bi('The Invitation Card', 'निमंत्रण पत्र'),
    saveCard: bi('Save the card', 'कार्ड सहेजें'),
    share: bi('Share the invitation', 'निमंत्रण साझा करें'),
    closing: bi('Your presence will make our moment golden', 'आपकी उपस्थिति हमारे क्षणों को स्वर्णिम बनाएगी'),
  },
}

export const W = goldenMoment
