import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";

export default function AddModal() {
    return (
        <>
            <Dialog open>
                <DialogTitle>Add</DialogTitle>
                <form>
                    <DialogContent>
                       <input type="text" name="img"/>
                       <input type="text" name="descp"/>
                       <input type="file" name="img"/>
                    </DialogContent>
                    <DialogActions>
                        <Button>Save</Button>
                    </DialogActions>
                </form>
            </Dialog>
        </>
    )
}
