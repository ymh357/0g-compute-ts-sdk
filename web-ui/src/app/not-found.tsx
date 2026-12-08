import { NotFoundView } from './NotFoundView'
// Use native <a> tag instead of Next.js Link to avoid RSC .txt navigation issues in static export
export default function NotFound() {
  return <NotFoundView />
}
