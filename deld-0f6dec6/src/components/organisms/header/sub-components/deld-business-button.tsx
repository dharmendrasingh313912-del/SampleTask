"use client";

import { CheckCircle, ChevronDown, Store, User } from "lucide-react";
import NextLink from "next/link";
import useBoolean from "@/hooks/use-boolean/use-boolean";
import { cn } from "@/utils/shadcn/cn";
import { DropdownMenu } from "../../../atoms/dropdown-menu/dropdown-menu";
import { DropdownMenuContent } from "../../../atoms/dropdown-menu/dropdown-menu-content";
import { DropdownMenuItem } from "../../../atoms/dropdown-menu/dropdown-menu-item";
import { DropdownMenuTrigger } from "../../../atoms/dropdown-menu/dropdown-menu-trigger";

function DeldBusinessButton() {
  const [isOpen, { setValue: setIsOpen }] = useBoolean(false);

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <button
          id="deld-business-button"
          data-testid="deld-business-button"
          type="button"
          className="font-secondary duration-complex text-foreground flex cursor-pointer items-center gap-2 rounded bg-white/12 px-2 py-2 transition-colors hover:bg-[#f0f0f0]"
        >
          <span className="text-sm leading-7 font-semibold">Deld for Business</span>
          <ChevronDown className={cn("h-4 w-4 transition-transform duration-200", isOpen && "rotate-180")} />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-auto shadow-2xl" data-testid="deld-business-menu">
        <DropdownMenuItem asChild data-testid="deld-business-add" className="rounded">
          <NextLink href="/biz/claim" className="flex items-center gap-3 whitespace-nowrap no-underline">
            <Store className="size-6 shrink-0" />
            Add a Business
          </NextLink>
        </DropdownMenuItem>
        <DropdownMenuItem asChild data-testid="deld-business-claim" className="rounded">
          <NextLink href="/biz/claim" className="flex items-center gap-3 whitespace-nowrap no-underline">
            <CheckCircle className="size-6 shrink-0" />
            Claim your business for free
          </NextLink>
        </DropdownMenuItem>
        <DropdownMenuItem asChild data-testid="deld-business-login" className="rounded">
          <NextLink href="/biz/login" className="flex items-center gap-3 whitespace-nowrap no-underline">
            <User className="size-6 shrink-0" />
            Log in to Business Account
          </NextLink>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export { DeldBusinessButton };
