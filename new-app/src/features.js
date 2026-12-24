// Each feature is a list of entries with a name, links and notes. `key` is both the page's
// hash route and the field its entries are saved under. `categories` is optional.
export const FEATURES = [
  {
    key: 'venues',
    icon: '🏡',
    name: 'Venues',
    singular: 'venue',
    description: 'Save places with links and notes',
    empty: 'No venues yet. Let’s find somewhere lovely!',
  },
  {
    key: 'vendors',
    icon: '📸',
    name: 'Vendors',
    singular: 'vendor',
    description: 'Photographers, videographers and make-up',
    empty: 'No vendors yet. Let’s find our dream team!',
    categories: ['Photographer', 'Videographer', 'Make-up'],
  },
]
