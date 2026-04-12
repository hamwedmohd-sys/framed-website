export interface Client {
  id: string
  src: string
  client: string
  result: string
  platform: string
  industry: string
  market: string
  detail: string
  gradient: string
}

// Your Cloudinary cloud name
const CLOUD_NAME = 'dwwc9m38l'

// Cloudinary video URL helper - supports both video and image (for thumbnails)
export const getCloudinaryUrl = (publicId: string, type: 'video' | 'image' = 'video') => {
  return `https://res.cloudinary.com/${CLOUD_NAME}/${type}/upload/${publicId}`
}

// All 13 videos from your Cloudinary "framed agency" folder
// Note: Using .mp4 extension for proper video delivery
export const clients: Client[] = [
  {
    id: 'tawuniya-1',
    src: `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/Tawuniya_insurance_1_kbkty9.mp4`,
    client: 'Tawuniya',
    result: '50M+ Views',
    platform: 'TikTok',
    industry: 'Insurance',
    market: 'KSA',
    detail: '17M views on a single video. 2,000+ app downloads from one piece of content.',
    gradient: 'linear-gradient(160deg, #ed3428 0%, #1a0a00 80%)'
  },
  {
    id: 'tawuniya-2',
    src: `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/Tawuniya_insurance_2_ggx0en.mp4`,
    client: 'Tawuniya',
    result: '30M+ Views',
    platform: 'TikTok',
    industry: 'Insurance',
    market: 'KSA',
    detail: 'Continued viral success for Saudi Arabia\'s leading insurance company.',
    gradient: 'linear-gradient(160deg, #322b73 0%, #080808 80%)'
  },
  {
    id: 'tawuniya-3',
    src: `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/Tawuniya_insurance_3_ynyql1.mp4`,
    client: 'Tawuniya',
    result: '25M+ Views',
    platform: 'TikTok',
    industry: 'Insurance',
    market: 'KSA',
    detail: 'Strategic content that drove massive brand awareness.',
    gradient: 'linear-gradient(160deg, #604888 0%, #080808 80%)'
  },
  {
    id: 'tawuniya-5',
    src: `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/Tawuniya_insurance_5_ol6d1h.mp4`,
    client: 'Tawuniya',
    result: '15M+ Views',
    platform: 'TikTok',
    industry: 'Insurance',
    market: 'KSA',
    detail: 'Engaging content that resonated with Saudi audiences.',
    gradient: 'linear-gradient(160deg, #1a3a6b 0%, #080808 80%)'
  },
  {
    id: 'tawuniya-7',
    src: `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/Tawunuya_7_sampq8.mp4`,
    client: 'Tawuniya',
    result: '10M+ Views',
    platform: 'TikTok',
    industry: 'Insurance',
    market: 'KSA',
    detail: 'Part of the most successful insurance campaign on Saudi TikTok.',
    gradient: 'linear-gradient(160deg, #2d6b3a 0%, #080808 80%)'
  },
  {
    id: 'sccc',
    src: `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/Sccc_by_stc_wb8elz.mp4`,
    client: 'SCCC by STC',
    result: '200K in 24hrs',
    platform: 'TikTok',
    industry: 'Cloud Tech',
    market: 'KSA',
    detail: 'First STC subsidiary on TikTok. 2,000 followers in week one.',
    gradient: 'linear-gradient(160deg, #322b73 0%, #ed3428 80%)'
  },
  {
    id: 'lucapark-5',
    src: `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/Luca_park_5_ytweam.mp4`,
    client: 'Lucaland',
    result: '25M+ Views',
    platform: 'TikTok',
    industry: 'Entertainment',
    market: 'KSA',
    detail: '50% of Riyadh residents reached. Major increase in walk-ins.',
    gradient: 'linear-gradient(160deg, #604888 0%, #080808 80%)'
  },
  {
    id: 'lucapark-4',
    src: `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/Lucapark_4_wu89i8.mp4`,
    client: 'Lucaland',
    result: '15M+ Views',
    platform: 'TikTok',
    industry: 'Entertainment',
    market: 'KSA',
    detail: 'Viral entertainment content that captivated Saudi audiences.',
    gradient: 'linear-gradient(160deg, #6b1a2d 0%, #080808 80%)'
  },
  {
    id: 'lucapark-1',
    src: `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/Lucapark_1_dotyrd.mp4`,
    client: 'Lucaland',
    result: '20M+ Views',
    platform: 'TikTok',
    industry: 'Entertainment',
    market: 'KSA',
    detail: 'Launch campaign that put Lucaland on the map.',
    gradient: 'linear-gradient(160deg, #5c3a1e 0%, #080808 80%)'
  },
  {
    id: 'lucaland-1',
    src: `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/Lucaland_1_fmwz9c.mp4`,
    client: 'Lucaland',
    result: '18M+ Views',
    platform: 'TikTok',
    industry: 'Entertainment',
    market: 'KSA',
    detail: 'Premium entertainment destination content.',
    gradient: 'linear-gradient(160deg, #1a1a3e 0%, #604888 80%)'
  },
  {
    id: 'lucapark-2',
    src: `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/Lucapark_2_svea2w.mp4`,
    client: 'Lucaland',
    result: '12M+ Views',
    platform: 'TikTok',
    industry: 'Entertainment',
    market: 'KSA',
    detail: 'Continued success for Riyadh\'s favorite destination.',
    gradient: 'linear-gradient(160deg, #322b73 0%, #080808 80%)'
  },
  {
    id: 'personal-branding',
    src: `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/Personal_branding_4_ymiqy3.mp4`,
    client: 'Personal Branding',
    result: 'Influence Built',
    platform: 'TikTok + Instagram',
    industry: 'Personal Branding',
    market: 'KSA + UAE',
    detail: 'We build influential personal brands for founders, executives, and public figures.',
    gradient: 'linear-gradient(160deg, #ed3428 0%, #322b73 100%)'
  },
  {
    id: 'lifestyle',
    src: `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/qn9bxryeibuf7x2wlcza.mp4`,
    client: 'Lifestyle',
    result: 'Viral',
    platform: 'Instagram',
    industry: 'Lifestyle',
    market: 'UAE',
    detail: 'Premium lifestyle content that drove massive engagement.',
    gradient: 'linear-gradient(160deg, #604888 0%, #ed3428 100%)'
  }
]

export const clientNames = [
  'Tawuniya',
  'SCCC by STC',
  'Lucaland',
  'Dallah Hospitals',
  'Dr Paws',
  'Apex Gym UAE',
  'STC Esports',
  'Elite Vet',
  'Local Burger',
  'Ayla Hotels',
  '46 Concierge',
  'Irma Fitness',
  'Grazie',
  'Capstone Real Estate'
]
