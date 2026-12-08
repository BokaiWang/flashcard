import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { routes } from "@/routes.constants";
import useSignInDialog from "@/store/signInDialogStore";
import { Link } from "react-router";

const SignInRequiredDialog = () => {
  const open = useSignInDialog((state) => state.open);
  const setOpen = useSignInDialog((state) => state.setOpen);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        showCloseButton={false}
        className="motion-reduce:transition-none"
      >
        <DialogHeader>
          <DialogTitle>Sign in to continue</DialogTitle>
          <DialogDescription>
            Sign in to get the full Kotoba Deck experience.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose
            render={<Button variant="secondary" className="min-h-11" />}
          >
            Continue browsing
          </DialogClose>
          <Link
            to={routes.signInPage}
            onClick={() => setOpen(false)}
            className={buttonVariants({ className: "min-h-11" })}
          >
            Sign in
          </Link>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default SignInRequiredDialog;
