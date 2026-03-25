export interface SanityImage {
  _type: 'image'
  asset: {
    _ref: string
    _type: 'reference'
  }
  alt?: string
}

export interface SanitySlug {
  _type: 'slug'
  current: string
}

export interface Project {
  _id: string
  _type: 'project'
  title: string
  slug: SanitySlug
  description: string
  technologies: string[]
  url?: string
  repoUrl?: string
  image?: SanityImage
  publishedAt: string
}

export interface SiteSettings {
  _id: string
  _type: 'settings'
  siteTitle: string
  siteDescription: string
  bio?: string
  profileImage?: SanityImage
  email?: string
  socialLinks?: {
    github?: string
    linkedin?: string
    twitter?: string
  }
}
