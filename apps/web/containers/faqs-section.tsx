import SectionHeader from "@/components/section/section-header";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@motio/ui/components/accordion";
import AnimatedShinyText from "@motio/ui/components/animations/animated-shiny-text";
import { Button } from "@motio/ui/components/button";
import React from "react";

const faqs = [
  {
    value: "item-1",
    question: "What is Motio?",
    answer: [
      "Motio is a multi-chain indexer designed to make blockchain data accessible in real time. By focusing on motion without end, we provide continuous streams of on-chain events with no downtime.",
      "Developers use Motio to query, monitor, and build data-driven applications across multiple blockchains with a unified interface.",
    ],
  },
  {
    value: "item-2",
    question: "Which blockchains are supported?",
    answer: [
      "Motio is designed for multi-chain environments. At launch, we support major ecosystems such as Ethereum, Solana, and Aptos, with more networks continuously being added.",
      "Our modular design means we can integrate new blockchains quickly as the ecosystem evolves.",
    ],
  },
  {
    value: "item-3",
    question: "How does Motio ensure speed and reliability?",
    answer: [
      "Motio uses event-driven architecture and optimized data pipelines to guarantee low-latency indexing. Data is streamed in real time, ensuring your applications always stay in sync.",
      "Redundancy and distributed infrastructure mean that Motio scales automatically with network traffic, without compromising uptime.",
    ],
  },
  {
    value: "item-4",
    question: "Is there an API or SDK available?",
    answer: [
      "Yes — Motio offers both a REST API and a developer-friendly SDK. You can query events, transactions, and program states with just a few lines of code.",
      "The SDK is available in multiple languages and is fully open source, so you can adapt it to your stack.",
    ],
  },
  {
    value: "item-5",
    question: "What is the pricing model?",
    answer: [
      "Motio follows a usage-based pricing model. Small projects can start for free with generous limits, while larger teams only pay for the queries and data streams they actually use.",
      "Custom enterprise plans are available for mission-critical systems requiring dedicated infrastructure and SLAs.",
    ],
  },
];

export default function FaqsSection() {
  return (
    <div className="w-full">
      <SectionHeader>
        <AnimatedShinyText className="text-brand text-md font-light">
          FAQs
        </AnimatedShinyText>
        <h2 className="text-4xl">Frequently Asked Questions</h2>
        <p className="text-muted-foreground text-sm max-w-md text-center">
          Find all your doubts and questions in one place. Still couldn't find
          what you're looking for?
        </p>
        <div className="flex justify-center gap-4 mb-10">
          <Button>Read Docs</Button>
          <Button variant="outline">Contact Us</Button>
        </div>
      </SectionHeader>
      <Accordion
        type="single"
        collapsible
        className="w-full border-t"
        defaultValue="item-1"
      >
        {faqs.map((faq) => (
          <AccordionItem className="px-6" key={faq.value} value={faq.value}>
            <AccordionTrigger className="hover:no-underline hover:cursor-pointer text-md font-normal py-6">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-balance">
              {faq.answer.map((line, idx) => (
                <p key={idx}>{line}</p>
              ))}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
