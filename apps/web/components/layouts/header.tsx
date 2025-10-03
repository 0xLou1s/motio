"use client";

import * as React from "react";
import Link from "next/link";
import {
  CircleCheckIcon,
  CircleHelpIcon,
  CircleIcon,
  Menu,
  X,
} from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@motio/ui/components/navigation-menu";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@motio/ui/components/accordion";
import Logo from "@motio/ui/components/logo";
import GithubIcon from "@motio/ui/components/icons/github";
import { Button } from "@motio/ui/components/button";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <>
      <div className="flex items-center justify-between h-16 px-4 w-full max-w-7xl mx-auto fixed top-0 left-0 right-0 z-50">
        <div className="flex items-center gap-4 lg:gap-20">
          <div className="dark">
            <Logo />
          </div>

          {/* Desktop Navigation - lg and above */}
          <NavigationMenu viewport={false} className="hidden lg:flex">
            <NavigationMenuList>
              {/* Resources */}
              <NavigationMenuItem>
                <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid gap-2 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                    <li className="row-span-3">
                      <NavigationMenuLink asChild>
                        <a
                          className="from-muted/50 to-muted flex h-full w-full flex-col justify-end rounded-md bg-linear-to-b p-6 no-underline outline-hidden select-none focus:shadow-md"
                          href="/"
                        >
                          <div className="mt-4 mb-2 text-lg font-medium">
                            shadcn/ui
                          </div>
                          <p className="text-muted-foreground text-sm leading-tight">
                            Beautifully designed components built with Tailwind
                            CSS.
                          </p>
                        </a>
                      </NavigationMenuLink>
                    </li>
                    <ListItem href="/docs" title="Docs">
                      Re-usable components built using Radix UI and Tailwind
                      CSS.
                    </ListItem>
                    <ListItem href="/docs/installation" title="Blogs">
                      How to install dependencies and structure your app.
                    </ListItem>
                    <ListItem
                      href="/docs/primitives/Changelogs"
                      title="Typography"
                    >
                      Styles for headings, paragraphs, lists...etc
                    </ListItem>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              {/* Community */}
              <NavigationMenuItem>
                <NavigationMenuTrigger>Community</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[200px] gap-4">
                    <li>
                      <NavigationMenuLink asChild>
                        <Link href="#" className="flex-row items-center gap-2">
                          <CircleHelpIcon />
                          Backlog
                        </Link>
                      </NavigationMenuLink>
                      <NavigationMenuLink asChild>
                        <Link href="#" className="flex-row items-center gap-2">
                          <CircleIcon />
                          To Do
                        </Link>
                      </NavigationMenuLink>
                      <NavigationMenuLink asChild>
                        <Link href="#" className="flex-row items-center gap-2">
                          <CircleCheckIcon />
                          Done
                        </Link>
                      </NavigationMenuLink>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              {/* Pricing */}
              <NavigationMenuItem>
                <NavigationMenuLink
                  asChild
                  className={navigationMenuTriggerStyle()}
                >
                  <Link href="/docs">Pricing</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="flex items-center space-x-2 lg:space-x-4">
          <Button variant={"ghost"}>
            <GithubIcon className="size-5" />
            <p className="hidden sm:block">Star Us</p>
          </Button>
          <Button className="text-xs lg:text-sm px-3 lg:px-4">
            Connect Wallet
          </Button>
          {/* Mobile Menu Button */}
          {isMobileMenuOpen ? (
            <Button
              className="lg:hidden"
              variant={"ghost"}
              size={"icon"}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X className="size-5" />
            </Button>
          ) : (
            <Button
              className="lg:hidden"
              variant={"ghost"}
              size={"icon"}
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="size-5" />
            </Button>
          )}
        </div>
      </div>

      {/* Full Screen Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-14 z-50 bg-background lg:hidden">
          {/* Navigation Links */}
          <div className="px-4 py-8">
            <nav className="space-y-0">
              <Accordion type="multiple" className="w-full">
                <AccordionItem
                  value="resources"
                  className="border-b border-border"
                >
                  <AccordionTrigger className="text-lg hover:no-underline">
                    Resources
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-0">
                      <div className="border-b border-border/50">
                        <Link
                          href="/docs"
                          className="block py-3 hover:bg-accent/30 transition-colors duration-200"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          Docs
                        </Link>
                      </div>
                      <div className="border-b border-border/50">
                        <Link
                          href="/docs/installation"
                          className="block py-3 hover:bg-accent/30 transition-colors duration-200"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          Blogs
                        </Link>
                      </div>
                      <div className="border-b border-border/50">
                        <Link
                          href="/docs/primitives/Changelogs"
                          className="block py-3 hover:bg-accent/30 transition-colors duration-200"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          Typography
                        </Link>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>

              <Accordion type="single" collapsible className="w-full">
                <AccordionItem
                  value="community"
                  className="border-b border-border"
                >
                  <AccordionTrigger className="py-4 text-lg hover:bg-accent/50 transition-all duration-200 hover:no-underline [&[data-state=open]]:bg-accent/30">
                    Community
                  </AccordionTrigger>
                  <AccordionContent className="pb-4">
                    <div className="space-y-0 pl-4">
                      <div className="border-b border-border/50">
                        <Link
                          href="#"
                          className="flex items-center gap-2 py-3 hover:bg-accent/30 transition-colors duration-200"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          <CircleHelpIcon className="size-4" />
                          Backlog
                        </Link>
                      </div>
                      <div className="border-b border-border/50">
                        <Link
                          href="#"
                          className="flex items-center gap-2 py-3 hover:bg-accent/30 transition-colors duration-200"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          <CircleIcon className="size-4" />
                          To Do
                        </Link>
                      </div>
                      <div className="border-b border-border/50">
                        <Link
                          href="#"
                          className="flex items-center gap-2 py-3 hover:bg-accent/30 transition-colors duration-200"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          <CircleCheckIcon className="size-4" />
                          Done
                        </Link>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              <Link
                href="/docs"
                className="block py-4 text-lg"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Pricing
              </Link>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}

function ListItem({
  title,
  children,
  href,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink asChild>
        <Link href={href}>
          <div className="text-sm leading-none font-medium">{title}</div>
          <p className="text-muted-foreground line-clamp-2 text-sm leading-snug">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
}
