import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import Link from "next/link";
import * as React from "react";
import { UrlObject } from "url";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { useLocale } from "next-intl";

interface PaginationProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

function Pagination({ className, ...props }: PaginationProps) {
  return (
    <div
      className={cn("flex flex-wrap justify-center gap-2", className)}
      {...props}
    />
  );
}

interface PaginationContentProps extends React.HTMLAttributes<HTMLUListElement> {
  className?: string;
}

function PaginationContent({
  className,
  ...props
}: PaginationContentProps) {
  return (
    <ul
      className={cn("flex flex-wrap items-center gap-1", className)}
      {...props}
    />
  );
}

interface PaginationItemProps extends React.HTMLAttributes<HTMLLIElement> {
  className?: string;
}

function PaginationItem({
  className,
  ...props
}: PaginationItemProps) {
  return (
    <li className={cn("", className)} {...props} />
  );
}

interface PaginationLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  isActive?: boolean;
  href: string | UrlObject;
}

function PaginationLink({
  className,
  isActive,
  href,
  ...props
}: PaginationLinkProps) {
  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        buttonVariants({
          variant: isActive ? "default" : "outline",
        }),
        "h-10 w-10 p-0 flex items-center justify-center",
        className
      )}
      {...props}
    />
  );
}

function PaginationPrevious({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>) {
  const locale = useLocale();
  return (
    <PaginationLink
      aria-label="Go to previous page"
      className={cn("gap-1 pr-2.5", className)}
      {...props}
    >
      <ChevronLeft className="h-4 w-4" />
      <span>{locale === "ar" ? "السابق" : "Previous"}</span>
    </PaginationLink>
  );
}

function PaginationNext({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>) {
  const locale = useLocale();
  return (
    <PaginationLink
      aria-label="Go to next page"
      className={cn("gap-1 pl-2.5", className)}
      {...props}
    >
      <span>{locale === "ar" ? "التالي" : "Next"}</span>
      <ChevronRight className="h-4 w-4" />
    </PaginationLink>
  );
}

function PaginationEllipsis({ className }: React.HTMLAttributes<HTMLSpanElement>) {
  const locale = useLocale();

  return (
    <span
      className={cn(
        "flex h-10 w-10 items-center justify-center",
        className
      )}
    >
      <MoreHorizontal className="h-4 w-4" />
      <span className="sr-only"> {locale === "ar" ? "المزيد" : "More"} </span>
    </span>
  );
}

export {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipsis,
};
