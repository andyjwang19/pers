export type ArtWork = {
  title: string
  year?: string
  medium?: string
  images: string[]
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
    title: 'MIC Brand Refresh',
    year: '2022',
    medium: 'Graphic design',
    images: ['mic1.jpg', 'mic2.jpg', 'mic3.jpg'],
    description:
      'Brand identity refresh for Music Industry at Columbia, as Design Director: a new set of colors, fonts, and design styles.',
    url: 'https://www.instagram.com/musicindustrycolumbia/',
  },
  {
    title: 'Baci Brand Design',
    year: '2022',
    medium: 'Graphic design',
    images: ['baci.jpg'],
    description: 'Logo and uniform for the Baci supper club, playful while taking things very seriously.',
  },
  {
    title: 'Graphic Design Portfolio Zine',
    year: '2022',
    medium: 'Graphic design',
    images: ['portfoliozine.jpg'],
    description: 'A zine designed to present my graphic work with more intention than a folder of loose files.',
  },
  {
    title: 'Lunar New Year Poster',
    year: '2023',
    medium: 'Graphic design',
    images: ['lnyposter.jpg'],
    description: 'A maximalist poster, simultaneously sensorily overwhelming and cohesive.',
  },
  {
    title: 'Got Milk? Poster',
    year: '2022',
    medium: 'Graphic design',
    images: ['gotmilk.jpg'],
    description: 'An exercise in logo-making and illustrative design.',
  },
  {
    title: 'Artist Lineup',
    year: '2022',
    images: ['artist-lineup.jpg'],
  },
  {
    title: 'Ratrock: Looking for Artists',
    year: '2022',
    images: ['ratrock-looking-for-artists.jpg'],
  },
  {
    title: 'Ratrock Ratvice',
    year: '2022',
    images: ['ratrock-ratvice.jpg'],
  },
  {
    title: 'Music Industry Club Artist Showcase',
    year: '2022',
    images: ['mic-artist-showcase.jpg'],
  },
  {
    title: 'Artist Showcase Poster',
    year: '2022',
    images: ['artist-showcase-poster.jpg'],
  },
]
