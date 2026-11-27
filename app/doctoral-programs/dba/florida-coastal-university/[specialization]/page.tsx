import { specialisationRoute } from '@/components/doctoral/program-route'
import { fcuDba } from '@/lib/data/fcu-programs'

const route = specialisationRoute(fcuDba)

export const generateStaticParams = route.generateStaticParams
export const generateMetadata = route.generateMetadata
export default route.Page
