import { PageHeader } from '../components/ui'
import { useAuth } from '../context/AuthContext'
import { SecurityTab } from './Settings'

// Every logged-in person (owner or client) can change their own password here.
export default function Account() {
  const { user } = useAuth()
  return (
    <div>
      <PageHeader eyebrow="Account" title="My Account" description={`Signed in as ${user?.email || ''}`} />
      <div className="card p-5 sm:p-6">
        <SecurityTab />
      </div>
    </div>
  )
}
