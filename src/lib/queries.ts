import { sanityClient } from './sanity'
import type { Project, SiteSettings } from '../types/sanity'

export async function getProjects(): Promise<Project[]> {
  return sanityClient.fetch(
    `*[_type == "project"] | order(publishedAt desc) {
      _id,
      _type,
      title,
      slug,
      description,
      technologies,
      url,
      repoUrl,
      image,
      publishedAt
    }`
  )
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  return sanityClient.fetch(
    `*[_type == "project" && slug.current == $slug][0] {
      _id,
      _type,
      title,
      slug,
      description,
      technologies,
      url,
      repoUrl,
      image,
      publishedAt
    }`,
    { slug }
  )
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  return sanityClient.fetch(
    `*[_type == "settings"][0] {
      _id,
      _type,
      siteTitle,
      siteDescription,
      bio,
      profileImage,
      email,
      socialLinks
    }`
  )
}
