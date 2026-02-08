export const heroQuery = `*[_type == "hero" && _id == "hero"][0]{
  welcomeText,
  titleLine1,
  titleLine2,
  subtitle,
  keywords,
  backgroundImage,
  scrollText
}`

export const aboutQuery = `*[_type == "about" && _id == "about"][0]{
  label,
  heading,
  paragraph1,
  paragraph2,
  image,
  accentTitle,
  accentSubtitle,
  features
}`

export const pillarsQuery = `*[_type == "pillars" && _id == "pillars"][0]{
  label,
  heading,
  description,
  items[]{
    icon,
    title,
    subtitle,
    description,
    image,
    accentColor
  }
}`

export const galleryQuery = `*[_type == "gallery" && _id == "gallery"][0]{
  label,
  heading,
  description,
  images[]{
    image,
    alt,
    caption,
    span,
    height
  },
  dividerImage,
  quote,
  quoteAuthor
}`

export const discoverQuery = `*[_type == "discover" && _id == "discover"][0]{
  label,
  heading,
  description,
  backgroundImage,
  offerings[]{
    icon,
    title,
    description,
    duration
  },
  ctaText,
  ctaLabel,
  ctaUrl
}`

export const footerQuery = `*[_type == "footer" && _id == "footer"][0]{
  brandName,
  brandDescription,
  navigationLinks[]{
    label,
    href,
    external
  },
  contactText,
  websiteUrl,
  websiteLabel,
  copyrightText
}`

export const siteSettingsQuery = `*[_type == "siteSettings" && _id == "siteSettings"][0]{
  siteName,
  introTagline,
  navLinks[]{
    label,
    href
  },
  ctaLabel,
  ctaUrl
}`
