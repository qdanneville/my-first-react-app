import { createContext, useContext, useEffect, useState } from "react"
import type { People } from "./poeple"

type PeopleContextType = {
    selectedPeople: People | null
    setSelectedPeople: (people: People | null) => void
    historyPeople: People[]
    setHistoryPeople: (people: People[]) => void
    removeFromHistory: (people: People) => void
}

const PeopleContext = createContext<PeopleContextType | null>(null)

export function PeopleProvider({ children }: { children: React.ReactNode }) {
    const [selectedPeople, setSelectedPeople] = useState<People | null>(null)
    const [historyPeople, setHistoryPeople] = useState<People[]>([])

    useEffect(() => {
        if (selectedPeople) {
            setHistoryPeople([...historyPeople, selectedPeople])
            localStorage.setItem('historyPeople', JSON.stringify([...historyPeople, selectedPeople]))
        }

    }, [selectedPeople])

    useEffect(() => {
        const history = localStorage.getItem('historyPeople')
        if (history) {
            setHistoryPeople(JSON.parse(history))
        }
    }, [])

    const removeFromHistory = (people: People) => {
        setHistoryPeople(historyPeople.filter((p) => p.name !== people.name))
        localStorage.setItem('historyPeople', JSON.stringify(historyPeople.filter((p) => p.name !== people.name)))
    }

    return (
        <PeopleContext.Provider value={{ selectedPeople, setSelectedPeople, historyPeople, setHistoryPeople, removeFromHistory }}>
            {children}
        </PeopleContext.Provider>
    )
}

export function usePeopleContext() {
    const context = useContext(PeopleContext)
    if (!context) throw new Error("usePeopleContext must be used within PeopleProvider")
    return context
}
