"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const CARD_SELECTOR = "main .rounded-2xl.border, main ul > li";
const TEXT_SELECTOR = "main h1, main h2";
const ICON_SELECTOR = "main svg.lucide";
const STAGGER_MS = 70;
const MAX_STAGGER = 6;

function tagged(element: Element, attribute: string): boolean {
    return element.hasAttribute(attribute);
}

function tagSides(root: Element) {
    root.querySelectorAll("[data-reveal-sides] > *").forEach((row, rowIndex) => {
        const rowBox = row.getBoundingClientRect();
        const rowCenter = rowBox.left + rowBox.width / 2;

        Array.from(row.children).forEach((element) => {
            const box = element.getBoundingClientRect();
            const center = box.left + box.width / 2;
            const stacked = Math.abs(center - rowCenter) < box.width / 4;
            const left = stacked ? rowIndex % 2 === 0 : center < rowCenter;

            element.setAttribute("data-reveal", "side");
            element.setAttribute("data-side", left ? "left" : "right");
        });
    });
}

function tag(root: Element) {
    tagSides(root);

    root.querySelectorAll(CARD_SELECTOR).forEach((element) => {
        if (element.parentElement?.closest("[data-reveal]")) {
            return;
        }

        element.setAttribute("data-reveal", "card");
    });

    root.querySelectorAll(TEXT_SELECTOR).forEach((element) => {
        if (!element.closest("[data-reveal]")) {
            element.setAttribute("data-reveal", "text");
        }
    });

    root.querySelectorAll(ICON_SELECTOR).forEach((element) => {
        element.setAttribute("data-reveal-icon", "");
    });

    root.querySelectorAll("[data-reveal]").forEach((element) => {
        const siblings = Array.from(element.parentElement?.children ?? []).filter((child) =>
            tagged(child, "data-reveal")
        );
        const index = Math.min(siblings.indexOf(element), MAX_STAGGER);

        (element as HTMLElement).style.setProperty("--reveal-delay", `${Math.max(0, index) * STAGGER_MS}ms`);
    });
}

export function ScrollReveal() {
    const pathname = usePathname();

    useEffect(() => {
        const root = document.querySelector("main");

        if (!root || !("IntersectionObserver" in window)) {
            return;
        }

        tag(root);
        document.documentElement.classList.add("reveal-ready");

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const element = entry.target;

                    if (entry.isIntersecting) {
                        element.classList.add("is-in");
                        element.classList.remove("is-above");
                        return;
                    }

                    element.classList.remove("is-in");
                    element.classList.toggle("is-above", entry.boundingClientRect.top < 0);
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
        );

        const targets = root.querySelectorAll("[data-reveal]");

        targets.forEach((element) => observer.observe(element));

        return () => observer.disconnect();
    }, [pathname]);

    return null;
}
