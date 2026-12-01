
import type { BrandId } from '@/lib/brands'

export interface ProductOption {
  id: string
  name: string
}

interface BrandProductOptions {
  categories: ProductOption[]
  collections: ProductOption[]
  labels: ProductOption[]
}

export const productBadges: ProductOption[] = [
  { id: 'new', name: 'New' },
  { id: 'bestseller', name: 'Bestseller' },
  { id: 'limited-edition', name: 'Limited Edition' }
]

export const productOptions: Record<BrandId, BrandProductOptions> = {
  t4c: {
    categories: [
      { id: 'ai-tech', name: 'AI & Technology' },
      { id: 'conspiracies', name: 'Conspiracies' },
      { id: 'science-reality', name: 'Science & Reality' },
      { id: 'health-society', name: 'Health & Society' }
    ],
    collections: [
      { id: 'fat-shaming', name: 'Fat Shaming Department' },
      { id: 'area-51', name: 'Area 51 Personnel Files' },
      { id: 'moon-landing', name: 'Moon Landing Film Crew' },
      { id: 'reality-exe', name: 'Reality.EXE' }
    ],
    labels: [
      { id: 'artificial-intelligence', name: 'Artificial Intelligence' },
      { id: 'robots', name: 'Robots' },
      { id: 'internet-culture', name: 'Internet Culture' },
      { id: 'conspiracy', name: 'Conspiracy' },
      { id: 'aliens', name: 'Aliens' },
      { id: 'space', name: 'Space' },
      { id: 'quantum-physics', name: 'Quantum Physics' },
      { id: 'satire', name: 'Satire' },
      { id: 'health', name: 'Health' }
    ]
  },

  legends: {
    categories: [
      { id: 'gods-goddesses', name: 'Gods & Goddesses' },
      { id: 'mythical-creatures', name: 'Mythical Creatures' },
      { id: 'heroes-villains', name: 'Heroes & Villains' },
      { id: 'magic-mayhem', name: 'Magic & Mayhem' }
    ],
    collections: [
      { id: 'greek-mythology', name: 'Greek Gods Behaving Badly' },
      { id: 'norse-mythology', name: 'Vikings & Other Problems' },
      { id: 'monsters-myths', name: 'Monsters & Misfits' },
      { id: 'witchcraft', name: 'Witches, Curses & Bad Decisions' }
    ],
    labels: [
      { id: 'greek', name: 'Greek Mythology' },
      { id: 'norse', name: 'Norse Mythology' },
      { id: 'celtic', name: 'Celtic Mythology' },
      { id: 'gods', name: 'Gods' },
      { id: 'monsters', name: 'Monsters' },
      { id: 'witchcraft', name: 'Witchcraft' },
      { id: 'dark-humor', name: 'Dark Humor' },
      { id: 'legends', name: 'Legends' },
      { id: 'fantasy', name: 'Fantasy' }
    ]
  },

  'little-monsters': {
    categories: [
      { id: 'baby', name: 'Baby' },
      { id: 'kids', name: 'Kids' },
      { id: 'creatures', name: 'Little Creatures' },
      { id: 'magic', name: 'Magic & Fantasy' },
      { id: 'family-matching', name: 'Family & Matching' }
    ],
    collections: [
      { id: 'baby-kraken', name: 'Baby Kraken Club' },
      { id: 'tiny-dragons', name: 'Tiny Dragons' },
      { id: 'monster-mischief', name: 'Monster Mischief' },
      { id: 'bedtime-rebels', name: 'Bedtime Rebels' },
      { id: 'mini-me', name: 'Mini Me Club' }
    ],
    labels: [
      { id: 'kraken', name: 'Kraken' },
      { id: 'dragons', name: 'Dragons' },
      { id: 'monsters', name: 'Monsters' },
      { id: 'magic', name: 'Magic' },
      { id: 'bedtime', name: 'Bedtime' },
      { id: 'mischief', name: 'Mischief' },
      { id: 'cute', name: 'Cute' },
      { id: 'adventure', name: 'Adventure' },
      { id: 'humor', name: 'Humor' }
    ]
  },


  'everyday-originals': {
    categories: [
      { id: 'on-the-move', name: 'On the Move' },
      { id: 'everyday-living', name: 'Everyday Living' },
      { id: 'arts-culture', name: 'Arts & Culture' },
      { id: 'nature-beyond', name: 'Nature & Beyond' },
      { id: 'attitude-humor', name: 'Attitude & Humor' }
    ],

    collections: [
      // ON THE MOVE
      { id: 'roadtrip-club', name: 'The Roadtrip Club' },
      { id: 'vanlife-diaries', name: 'Vanlife Diaries' },
      { id: 'two-wheels', name: 'Two Wheels' },
      { id: 'heavy-metal', name: 'Heavy Metal' },
      { id: 'city-stories', name: 'City Stories' },
      { id: 'wanderlust', name: 'Wanderlust' },

      // EVERYDAY LIVING
      { id: 'daily-essentials', name: 'Daily Essentials' },
      { id: 'bookish-things', name: 'Bookish Things' },
      { id: 'office-survival', name: 'Office Survival' },
      { id: 'hobby-hours', name: 'Hobby Hours' },
      { id: 'the-good-life', name: 'The Good Life' },
      { id: 'home-sweet-home', name: 'Home Sweet Home' },

      // ARTS & CULTURE
      { id: 'good-vibrations', name: 'Good Vibrations' },
      { id: 'creative-souls', name: 'Creative Souls' },
      { id: 'pop-culture', name: 'Pop Culture' },
      { id: 'between-the-lines', name: 'Between the Lines' },
      { id: 'ink-and-icons', name: 'Ink & Icons' },

      // NATURE & BEYOND
      { id: 'outside-the-lines', name: 'Outside the Lines' },
      { id: 'animal-lovers', name: 'Animal Lovers' },
      { id: 'flower-power', name: 'Flower Power' },
      { id: 'moonchild', name: 'Moonchild' },
      { id: 'forces-of-nature', name: 'Forces of Nature' },
      { id: 'ocean-vibes', name: 'Ocean Vibes' },

      // ATTITUDE & HUMOR
      { id: 'after-dark', name: 'After Dark' },
      { id: 'no-filter', name: 'No Filter' },
      { id: 'mood-of-the-day', name: 'Mood of the Day' },
      { id: 'life-happens', name: 'Life Happens' },
      { id: 'bad-decisions', name: 'Bad Decisions' }
    ],

    labels: [
      // TRAVEL & VEHICLES
      { id: 'roadtrip', name: 'Roadtrip' },
      { id: 'vanlife', name: 'Vanlife' },
      { id: 'camper', name: 'Camper' },
      { id: 'truck', name: 'Trucks' },
      { id: 'motorcycle', name: 'Motorcycles' },
      { id: 'bicycle', name: 'Bicycles' },
      { id: 'cars', name: 'Cars' },
      { id: 'travel', name: 'Travel' },
      { id: 'city', name: 'Cities' },
      { id: 'beach', name: 'Beach' },

      // EVERYDAY LIVING
      { id: 'coffee', name: 'Coffee' },
      { id: 'food', name: 'Food' },
      { id: 'drinks', name: 'Drinks' },
      { id: 'books', name: 'Books' },
      { id: 'office', name: 'Office' },
      { id: 'hobbies', name: 'Hobbies' },
      { id: 'home', name: 'Home' },
      { id: 'lifestyle', name: 'Lifestyle' },

      // ARTS & CULTURE
      { id: 'music', name: 'Music' },
      { id: 'guitar', name: 'Guitar' },
      { id: 'art', name: 'Art' },
      { id: 'literature', name: 'Literature' },
      { id: 'pop-culture', name: 'Pop Culture' },
      { id: 'tattoo', name: 'Tattoo Art' },
      { id: 'old-school', name: 'Old School' },

      // NATURE & BEYOND
      { id: 'nature', name: 'Nature' },
      { id: 'dogs', name: 'Dogs' },
      { id: 'cats', name: 'Cats' },
      { id: 'wildlife', name: 'Wildlife' },
      { id: 'flowers', name: 'Flowers' },
      { id: 'forest', name: 'Forest' },
      { id: 'ocean', name: 'Ocean' },
      { id: 'moon', name: 'Moon' },
      { id: 'stars', name: 'Stars' },
      { id: 'weather', name: 'Weather' },

      // ATTITUDE & HUMOR
      { id: 'humor', name: 'Humor' },
      { id: 'sarcasm', name: 'Sarcasm' },
      { id: 'spicy', name: 'Spicy' },
      { id: 'cheeky', name: 'Cheeky' },
      { id: 'motivational', name: 'Motivational' },
      { id: 'mood', name: 'Mood' },

      // STYLE
      { id: 'retro', name: 'Retro' },
      { id: 'minimalist', name: 'Minimalist' }
    ]
  }
}