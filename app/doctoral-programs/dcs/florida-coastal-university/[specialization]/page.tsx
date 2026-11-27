import { specialisationRoute } from '@/components/doctoral/program-route'
import { fcuDcs } from '@/lib/data/fcu-programs'

const route = specialisationRoute(fcuDcs)

export const generateStaticParams = route.generateStaticParams
export const generateMetadata = route.generateMetadata
export default route.Page
