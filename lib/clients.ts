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

// Video public IDs from your Cloudinary "framed agency" folder
// Format: folder_name/video_name (without file extension)
// To find your video public IDs: Click on a video in Cloudinary > Copy the "Public ID" from the details panel
const VIDEO_FOLDER = 'framed agency' // Your folder name in Cloudinary

export const clients: Client[] = [
  {
    id: 'lucaland',
    src: `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/${VIDEO_FOLDER}/Luca_park_5_ytweam`,
    client: 'Lucaland',
    result: '25M+ Views',
    platform: 'TikTok',
    industry: 'Entertainment',
    market: 'KSA',
    detail: '50% of Riyadh residents reached. Major increase in walk-ins.',
    gradient: 'linear-gradient(160deg, #604888 0%, #080808 80%)'
  },
  {
    id: 'lucaland2',
    src: `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/${VIDEO_FOLDER}/LucaLAND_2`,
    client: 'Lucaland',
    result: '10M+ Views',
    platform: 'TikTok',
    industry: 'Entertainment',
    market: 'KSA',
    detail: 'Viral campaign that reached millions across Saudi Arabia.',
    gradient: 'linear-gradient(160deg, #322b73 0%, #080808 80%)'
  },
  {
    id: 'drpaws',
    src: `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/${VIDEO_FOLDER}/dr_paws_dog`,
    client: 'Dr Paws',
    result: '400K Week 1',
    platform: 'TikTok',
    industry: 'Veterinary',
    market: 'KSA',
    detail: "Established as Saudi Arabia's leading specialist dog clinic brand.",
    gradient: 'linear-gradient(160deg, #2d6b3a 0%, #080808 80%)'
  },
  {
    id: 'fashion',
    src: `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/${VIDEO_FOLDER}/English_plaid_coat_Blue_plaid`,
    client: 'Fashion Brand',
    result: '2M+ Views',
    platform: 'Instagram',
    industry: 'Fashion',
    market: 'UAE',
    detail: 'Premium fashion content that drove massive engagement.',
    gradient: 'linear-gradient(160deg, #1a3a6b 0%, #080808 80%)'
  },
  {
    id: 'lifestyle1',
    src: `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/${VIDEO_FOLDER}/video_5`,
    client: 'Lifestyle',
    result: 'Viral',
    platform: 'TikTok',
    industry: 'Lifestyle',
    market: 'KSA',
    detail: 'Engaging lifestyle content that resonated with audiences.',
    gradient: 'linear-gradient(160deg, #ed3428 0%, #1a0a00 80%)'
  },
  {
    id: 'lifestyle2',
    src: `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/${VIDEO_FOLDER}/video_6`,
    client: 'Brand Campaign',
    result: '5M+ Views',
    platform: 'TikTok',
    industry: 'Marketing',
    market: 'KSA',
    detail: 'Strategic content that drove brand awareness.',
    gradient: 'linear-gradient(160deg, #6b1a2d 0%, #080808 80%)'
  },
  {
    id: 'lifestyle3',
    src: `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/${VIDEO_FOLDER}/video_7`,
    client: 'Content Creator',
    result: '1M+ Views',
    platform: 'Instagram',
    industry: 'Personal Branding',
    market: 'UAE',
    detail: 'Personal branding content for influential creators.',
    gradient: 'linear-gradient(160deg, #5c3a1e 0%, #080808 80%)'
  },
  {
    id: 'lifestyle4',
    src: `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/${VIDEO_FOLDER}/video_8`,
    client: 'Brand Partner',
    result: '3M+ Views',
    platform: 'TikTok',
    industry: 'Entertainment',
    market: 'KSA',
    detail: 'Entertainment content that captivated audiences.',
    gradient: 'linear-gradient(160deg, #322b73 0%, #ed3428 100%)'
  },
  {
    id: 'personal-branding',
    src: `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/${VIDEO_FOLDER}/video_9`,
    client: 'Personal Branding',
    result: 'Influence Built',
    platform: 'TikTok + Instagram',
    industry: 'Personal Branding',
    market: 'KSA + UAE',
    detail: 'We build influential personal brands for founders, executives, and public figures.',
    gradient: 'linear-gradient(160deg, #1a1a3e 0%, #ed3428 100%)'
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
