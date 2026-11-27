import { specialisationRoute } from '@/components/doctoral/program-route'
import { sabalDba } from '@/lib/data/sabal-programs'

const route = specialisationRoute(sabalDba)

export const generateStaticParams = route.generateStaticParams
export const generateMetadata = route.generateMetadata
export default route.Page
