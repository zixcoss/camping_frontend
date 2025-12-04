import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { TextAlignStart } from "lucide-react";
import UserIcon from "./UserIcon";
import { Button } from "../ui/button";
import { publicLinks, privateLinks } from "@/utils/links";
import { Link } from "react-router";
import SignOutLink from "./SignOutLink";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
} from "@clerk/clerk-react";

const DropdownMenuList = () => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant={"outline"}>
          <TextAlignStart />
          <UserIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Menu</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {publicLinks.map((link) => (
          <DropdownMenuItem key={link.title}>
            <Link to={link.url}>{link.title}</Link>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <SignedOut>
          <DropdownMenuItem>
            <SignInButton mode="modal">
              <button className="cursor-pointer">Login</button>
            </SignInButton>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <SignUpButton mode="modal">
              <button className="cursor-pointer">Register</button>
            </SignUpButton>
          </DropdownMenuItem>
        </SignedOut>
        <SignedIn>
          {privateLinks.map((link) => (
            <DropdownMenuItem key={link.title}>
              <Link to={link.url}>{link.title}</Link>
            </DropdownMenuItem>
          ))}
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <SignOutLink />
          </DropdownMenuItem>
        </SignedIn>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default DropdownMenuList;
