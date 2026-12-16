import Service from './Service.js'
import CaseStudy from './CaseStudy.js'
import BlogPost from './BlogPost.js'
import PricingPlan from './PricingPlan.js'
import Faq from './Faq.js'
import Testimonial from './Testimonial.js'
import Lead from './Lead.js'

export { User, ROLES } from './User.js'
export { Content, CONTENT_SECTIONS } from './Content.js'

// URL name -> model definition. Used by the generic CRUD controller and the seeder.
export const resources = {
  [Service.resource]: Service,
  [CaseStudy.resource]: CaseStudy,
  [BlogPost.resource]: BlogPost,
  [PricingPlan.resource]: PricingPlan,
  [Faq.resource]: Faq,
  [Testimonial.resource]: Testimonial,
  [Lead.resource]: Lead,
}

export const RESOURCE_NAMES = Object.keys(resources)
