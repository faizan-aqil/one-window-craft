import { useEffect } from 'react'
import { useSite } from '../context/SiteContext.jsx'

export default function usePageTitle(title) {
  const { settings } = useSite()
  const siteName = settings?.siteName || 'One Window Craft'
  const defaultTitle = settings?.seo?.metaTitle || `${siteName} | Create • Automate • Grow`
  const description = settings?.seo?.metaDescription

  useEffect(() => {
    document.title = title ? `${title} | ${siteName}` : defaultTitle
    if (description) {
      const meta = document.querySelector('meta[name="description"]')
      if (meta) meta.setAttribute('content', description)
    }
  }, [title, siteName, defaultTitle, description])
}
