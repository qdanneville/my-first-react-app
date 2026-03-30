import { Header } from "@/components/header"
import { PoepleList } from "./features/people/people-list"
import { PeopleProvider, usePeopleContext } from "./features/people/people-context"
import { PoepleSelected } from "./features/people/people-selected"
import Layout from "./components/app-layout"

function AppContent() {
  const { selectedPeople, setSelectedPeople } = usePeopleContext()

  return (
    <main className="w-full">
      <Header />
      <PoepleList />
      <PoepleSelected open={selectedPeople !== null} handleClose={() => setSelectedPeople(null)} />
    </main>
  )
}

export function App() {
  return (
    <PeopleProvider>
      <Layout>
        <AppContent />
      </Layout>
    </PeopleProvider>
  )
}

export default App
