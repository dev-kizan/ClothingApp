// components/public/ImageSlider.tsx:
"use client";

import Image from 'next/image';
import React, { useState, useRef } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

interface Image {
    image_url: string;
    is_thumbnail: boolean;
}

interface ImageSliderProps {
    images: Image[];
    altText: string;
}

const ImageSlider: React.FC<ImageSliderProps> = ({ images, altText }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const thumbnailGalleryRef = useRef<HTMLDivElement>(null);

    const goToImage = (index: number) => {
        setActiveIndex(index);
        // Optional: scroll the thumbnail into view
        if (thumbnailGalleryRef.current) {
            const thumbnailElement = thumbnailGalleryRef.current.children[index] as HTMLElement;
            thumbnailElement?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    };

    const nextThumbnails = () => {
        if (thumbnailGalleryRef.current) {
            thumbnailGalleryRef.current.scrollTop += 88; // 80px + 8px gap
        }
    };

    const prevThumbnails = () => {
        if (thumbnailGalleryRef.current) {
            thumbnailGalleryRef.current.scrollTop -= 88;
        }
    };

    return (
        <div className="flex flex-col-reverse md:flex-row gap-4 w-full h-full">
            {/* Thumbnail Gallery (Left Column) */}
            <div className="hidden md:flex gap-4 flex-col items-center">
                <button
                    onClick={prevThumbnails}
                    className="p-1 mb-2 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
                >
                    <ChevronLeftIcon className="w-5 h-5 transform rotate-90" />
                </button>
                <div
                    ref={thumbnailGalleryRef}
                    className="flex flex-col gap-2 overflow-y-auto w-24 h-64 items-center p-1 hide-scrollbar"
                >
                    {images.map((img, index) => (
                        <div
                            key={index}
                            onClick={() => goToImage(index)}
                            className={`flex-none w-20 h-20 rounded-lg cursor-pointer transition-transform duration-200 hover:scale-105 border-2 ${index === activeIndex ? 'border-blue-600' : 'border-transparent'}`}
                        >
                            <Image
                                src={img.image_url}
                                alt={`${altText} - thumbnail ${index + 1}`}
                                width={80}
                                height={80}
                                className="w-full h-full object-cover rounded-md"
                                unoptimized={img.image_url?.includes('placehold.co')}
                            />
                        </div>
                    ))}
                </div>
                <button
                    onClick={nextThumbnails}
                    className="p-1 mt-2 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
                >
                    <ChevronRightIcon className="w-5 h-5 transform rotate-90" />
                </button>
            </div>

            {/* Main Image View */}
            <div className="relative md:h-3/4 md:w-3/4 aspect-[3/4] md:aspect-[3/4] rounded-lg overflow-hidden shadow-lg">
                {images.length > 0 && (
                    <Image
                        src={images[activeIndex].image_url}
                        alt={altText}
                        fill
                        className="object-cover"
                        unoptimized={images[activeIndex]?.image_url?.includes('placehold.co')}
                    />
                )}
            </div>

            {/* Horizontal Thumbnail Gallery for Mobile */}
            <div className="flex md:hidden w-full overflow-x-auto gap-2 py-2">
                {images.map((img, index) => (
                    <div
                        key={index}
                        onClick={() => goToImage(index)}
                        className={`flex-none w-20 h-20 rounded-lg cursor-pointer border-2 ${index === activeIndex ? 'border-blue-600' : 'border-transparent'}`}
                    >
                        <Image
                            src={img.image_url}
                            alt={`${altText} - thumbnail ${index + 1}`}
                            width={80}
                            height={80}
                            className="w-full h-full object-cover rounded-md"
                            unoptimized={img.image_url?.includes('placehold.co')}
                        />
                    </div>
                ))}
            </div>
            {/* Custom CSS for hiding the scrollbar */}
            <style jsx>{`
                .hide-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
                .hide-scrollbar::-webkit-scrollbar {
                    display: none;
                }
            `}</style>
        </div>
    );
};

export default ImageSlider;