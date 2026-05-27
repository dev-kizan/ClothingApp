"use client";

import React, { useState } from 'react';
import { PlusIcon, MinusIcon } from '@heroicons/react/24/outline';


// Define the shape of a single accordion item
interface AccordionItem {
    title: string;
    content: string;
}

// Define the props for the Accordion component
interface AccordionProps {
    items: AccordionItem[];
}

/**
 * A reusable Accordion component with a transparent background.
 * It uses a "plus" and "minus" icon to indicate the open/closed state.
 *
 * @param items An array of objects, where each object has a `title` and `content`.
 */
const Accordion: React.FC<AccordionProps> = ({ items }) => {
    // State to manage which accordion item is currently open.
    // We use -1 to indicate that no item is open by default.
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    // Function to handle clicking on an accordion item's header.
    const handleItemClick = (index: number) => {
        // If the clicked item is already active, close it. Otherwise, open the new one.
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <div className="w-full max-w-2xl mx-auto rounded-lg">
            {items.map((item, index) => (
                <div key={index} className="border-b border-gray-300 last:border-b-0">
                    {/* Accordion Header */}
                    <div
                        className="flex justify-between items-center p-4 cursor-pointer"
                        onClick={() => handleItemClick(index)}
                    >
                        <h3 className="text-lg font-medium text-gray-800">{item.title}</h3>
                        {/* Conditional rendering of Plus or Minus icon */}
                        {activeIndex === index ? (
                            <MinusIcon className="w-5 h-5 text-gray-600 transition-transform duration-300" />
                        ) : (
                            <PlusIcon className="w-5 h-5 text-gray-600 transition-transform duration-300" />
                        )}
                    </div>

                    {/* Accordion Content (conditionally rendered with transition) */}
                    <div
                        className={`overflow-hidden transition-all duration-300 ease-in-out ${activeIndex === index
                            ? 'max-h-96 opacity-100 p-4 pt-0'
                            : 'max-h-0 opacity-0 p-0'
                            }`}
                    >
                        <div className="text-gray-600 leading-relaxed">
                            {item.content}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Accordion;