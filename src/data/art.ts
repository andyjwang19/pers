export type ArtWork = {
  title: string
  year?: string
  medium?: string
  images: string[]
  video?: string
  description?: string
  url?: string
}

export const artWorks: ArtWork[] = [
  {
    title: 'Tug of War',
    year: '2024',
    medium: 'Performance',
    images: ['tugofwar1.jpg', 'tugofwar2.jpg', 'tugofwar3.jpg', 'tugofwar4.jpg'],
    description: 'Rope, scissors, cloth.',
  },
  {
    title: 'Growing Flowers',
    year: '2024',
    medium: 'Video',
    images: ['growingflowers.jpg'],
    video: 'GrowingFlowers_last4min_compressed.mp4',
  },
  {
    title: 'Process',
    year: '2023',
    medium: 'Oil paint on canvas',
    images: ['process1.jpg', 'process2.jpg', 'process3.jpg', 'artshow1.jpg'],
    description:
      'In this piece I explore process, disgust, acceptability. Displayed in the Columbia End of Semester Show.',
    url: 'https://www.instagram.com/p/CyoOoGJADPi/?img_index=1',
  },
  {
    title: 'Memories of a Walk to the Sea',
    year: '2024',
    medium: 'Single-channel video',
    images: ['walksea1.png', 'walksea2.png', 'walksea3.png', 'walksea4.png'],
    description:
      "Exploring themes of acceptability, performance, given assistance, and minding your own business. In conversation with Almagul Menlibayeva's Eternal Bride (2002).",
    url: 'https://drive.google.com/file/d/1K_2VKySQ5RS5STQ6tmEFeSGxiABQCLTp/view?usp=sharing',
  },
  {
    title: 'Afternoon',
    year: '2023',
    medium: 'Oil paint on canvas',
    images: ['afternoon.jpg'],
    url: 'https://www.instagram.com/p/C0a13tQgFKX/',
  },
  {
    title: 'Self Portrait',
    year: '2023',
    medium: 'Oil paint on canvas',
    images: ['selfportrait1.jpg'],
  },
  {
    title: 'untitled',
    year: '2024',
    medium: 'Oil paint on canvas',
    images: ['untitled1.jpg'],
  },
  {
    title: 'Ratrock Ratvice',
    year: '2022',
    images: ['ratrock-ratvice.jpg'],
  },
]
