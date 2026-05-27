// components/public/Suggestion.tsx
import React from 'react';
import HorizontalProductList from './HorizontalProductList';

interface SuggestionProps {
    currentProductId: number;
    categoryId: number;
}

export default function Suggestion({ currentProductId, categoryId }: SuggestionProps) {
    console.log("Suggestion Component Props:", { currentProductId, categoryId });
    if (!currentProductId || isNaN(categoryId)) {
        return null;
    }

    return (
        <HorizontalProductList
            title="YOU MIGHT ALSO LIKE"
            currentProductId={currentProductId}
            categoryId={categoryId}
        />
    );
}