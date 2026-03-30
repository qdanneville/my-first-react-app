import {
    Sidebar,
    SidebarFooter,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"

import { usePeopleContext } from "@/features/people/people-context"
import { Button } from "./ui/button"
import { XIcon } from "lucide-react"

export function AppSidebar() {
    const { historyPeople, removeFromHistory } = usePeopleContext()

    return (
        <Sidebar>
            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton>
                            Historique des personnages
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    {historyPeople.map((person) => (
                        <SidebarMenuItem key={person.name} className="flex justify-between items-center">
                            <SidebarMenuButton>
                                {person.name}
                            </SidebarMenuButton>
                            <Button onClick={() => removeFromHistory(person)} variant="ghost" size="icon">
                                <XIcon />
                            </Button>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    )
}