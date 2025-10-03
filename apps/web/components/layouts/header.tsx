"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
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

const NAV_ITEMS = {
  resources: [
    {
      title: "Docs",
      href: "/docs",
      description: "Explore our documentation",
    },
    {
      title: "Blogs",
      href: "/blogs",
      description: "Read our laest insights",
    },
    {
      title: "Changelogs",
      href: "/changelogs",
      description: "View our changelogs",
    },
  ],
  community: [
    {
      title: "Github",
      icon: GithubIcon,
      href: "#",
    },
  ],
  pricing: {
    title: "Pricing",
    href: "/pricing",
  },
};

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <>
      <div className="border-b">
        <div className="flex items-center justify-between h-16 px-2 w-full max-w-7xl mx-auto z-50">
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
                              Motio
                            </div>
                          </a>
                        </NavigationMenuLink>
                      </li>
                      {NAV_ITEMS.resources.map((item) => (
                        <ListItem
                          key={item.title}
                          href={item.href}
                          title={item.title}
                        >
                          {item.description}
                        </ListItem>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                {/* Community */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Community</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[200px] gap-4">
                      {NAV_ITEMS.community.map((item) => (
                        <li key={item.title}>
                          <NavigationMenuLink asChild>
                            <Link
                              href="#"
                              className="flex-row items-center gap-2"
                            >
                              <GithubIcon />
                              Github
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                {/* Pricing */}
                <NavigationMenuItem>
                  <NavigationMenuLink
                    asChild
                    className={navigationMenuTriggerStyle()}
                  >
                    <Link href={NAV_ITEMS.pricing.href}>
                      {NAV_ITEMS.pricing.title}
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          <div className="flex items-center space-x-2 lg:space-x-4">
            <Button variant={"ghost"} size={"lg"}>
              <GithubIcon className="size-5" />
              <p className="hidden sm:block">Star Us</p>
            </Button>
            <Button className="text-xs lg:text-sm px-3 lg:px-4" size={"lg"}>
              Connect Wallet
            </Button>
            {/* Mobile Menu Button with Motion */}
            <motion.div
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.1 }}
            >
              {isMobileMenuOpen ? (
                <Button
                  className="lg:hidden"
                  variant={"secondary"}
                  size={"icon"}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <motion.div
                    initial={{ rotate: 0 }}
                    animate={{ rotate: 180 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <X className="size-5" />
                  </motion.div>
                </Button>
              ) : (
                <Button
                  className="lg:hidden"
                  variant={"secondary"}
                  size={"icon"}
                  onClick={() => setIsMobileMenuOpen(true)}
                >
                  <motion.div
                    initial={{ rotate: 180 }}
                    animate={{ rotate: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <Menu className="size-5" />
                  </motion.div>
                </Button>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Full Screen Mobile Menu with Motion */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 top-14 z-30 bg-background lg:hidden"
          >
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
                        {NAV_ITEMS.resources.map((item, index) => (
                          <div key={item.title}>
                            <Link
                              href={item.href}
                              className="block py-2 text-md hover:bg-accent/30 transition-colors duration-200 rounded-md px-2"
                              onClick={() => setIsMobileMenuOpen(false)}
                            >
                              <p className="font-medium">{item.title}</p>
                              <p className="text-sm text-muted-foreground">
                                {item.description}
                              </p>
                            </Link>
                          </div>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>

                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem
                    value="community"
                    className="border-b border-border"
                  >
                    <AccordionTrigger className="py-4 text-lg hover:no-underline">
                      Community
                    </AccordionTrigger>
                    <AccordionContent className="pb-4">
                      {NAV_ITEMS.community.map((item, index) => (
                        <div key={item.title}>
                          <Link
                            href={item.href}
                            className="flex gap-2 py-2 text-md hover:bg-accent/30 transition-colors duration-200 rounded-md px-2"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            <item.icon className="size-5" />
                            <p>{item.title}</p>
                          </Link>
                        </div>
                      ))}
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>

                <Link
                  href={NAV_ITEMS.pricing.href}
                  className="block py-4 text-lg transition-colors duration-200 rounded-md"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {NAV_ITEMS.pricing.title}
                </Link>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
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
