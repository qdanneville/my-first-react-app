import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

import type { People } from "./poeple";
import { Button } from "@/components/ui/button";
import { usePeopleContext } from "./people-context";

export function PoepleCard({ poeple }: { poeple: People }) {

    const { setSelectedPeople } = usePeopleContext()

    return (
        <Card className="">
            <CardHeader>
                <CardTitle>Nom du personnage</CardTitle>
                <CardDescription>{poeple.name}</CardDescription>
                <CardAction>Card Action</CardAction>
            </CardHeader>
            <CardContent>
                <p>Card Content</p>
            </CardContent>
            <CardFooter>
                <Button onClick={() => setSelectedPeople(poeple)}>Selectionner</Button>
            </CardFooter>
        </Card>
    )
}