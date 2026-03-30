import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"

import { usePeopleContext } from "./people-context"

export function PoepleSelected({ open, handleClose }: { open: boolean, handleClose: () => void }) {

    const { selectedPeople } = usePeopleContext()

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{selectedPeople?.name}</DialogTitle>
                    <DialogDescription>
                        {selectedPeople?.birth_year}
                    </DialogDescription>
                </DialogHeader>
            </DialogContent>
        </Dialog>
    )
}