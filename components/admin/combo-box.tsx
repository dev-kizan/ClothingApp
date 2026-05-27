import React, { useState, useRef, useEffect } from 'react';

interface ComboBoxProps {
    options: string[];
    onSelect: (selected: string | string[]) => void;
    multiple?: boolean;
    singleSelect?: boolean;
    allowCreation?: boolean;
    placeholder?: string;
    // We add a 'selected' prop to manage the component's internal state
    selected?: string[] | string | null;
}

const ComboBox = ({ options, onSelect, multiple, singleSelect, allowCreation, placeholder = 'Select...', selected }: ComboBoxProps) => {
    const [inputValue, setInputValue] = useState('');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [filteredOptions, setFilteredOptions] = useState(options);
    const wrapperRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const newFilteredOptions = options.filter(option =>
            option.toLowerCase().includes(inputValue.toLowerCase())
        );
        setFilteredOptions(newFilteredOptions);
    }, [inputValue, options]);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(event.target.value);
        setIsDropdownOpen(true);
    };

    const handleOptionClick = (option: string) => {
        if (singleSelect) {
            onSelect(option);
            setInputValue('');
            setIsDropdownOpen(false);
        } else if (multiple) {
            // Correct logic for multiple selection
            const currentSelection = Array.isArray(selected) ? selected : [];
            if (!currentSelection.includes(option)) {
                onSelect([...currentSelection, option]);
            } else {
                onSelect(currentSelection.filter(item => item !== option));
            }
            setInputValue('');
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && allowCreation && inputValue.trim() !== '') {
            e.preventDefault();
            const newOption = inputValue.trim();
            if (multiple) {
                const currentSelection = Array.isArray(selected) ? selected : [];
                if (!currentSelection.includes(newOption)) {
                    onSelect([...currentSelection, newOption]);
                }
            } else {
                onSelect(newOption);
            }
            setInputValue('');
            setIsDropdownOpen(false);
        }
    };

    const handleAddCreation = () => {
        if (allowCreation && inputValue.trim() !== '') {
            const newOption = inputValue.trim();
            if (multiple) {
                const currentSelection = Array.isArray(selected) ? selected : [];
                if (!currentSelection.includes(newOption)) {
                    onSelect([...currentSelection, newOption]);
                }
            } else {
                onSelect(newOption);
            }
            setInputValue('');
            setIsDropdownOpen(false);
        }
    };

    return (
        <div className="relative w-full" ref={wrapperRef}>
            <div className="relative">
                <input
                    type="text"
                    value={inputValue}
                    onChange={handleInputChange}
                    onFocus={() => setIsDropdownOpen(true)}
                    onKeyDown={handleKeyDown}
                    placeholder={placeholder}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>
            {isDropdownOpen && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                    {filteredOptions.length > 0 ? (
                        filteredOptions.map((option, index) => (
                            <div
                                key={index}
                                onClick={() => handleOptionClick(option)}
                                className={`px-4 py-2 cursor-pointer hover:bg-gray-100 ${Array.isArray(selected) && selected.includes(option) ? 'bg-gray-200' : ''}`}
                            >
                                {option}
                            </div>
                        ))
                    ) : (
                        allowCreation ? (
                            <div className="px-4 py-2 text-gray-500">
                                <button
                                    onClick={handleAddCreation}
                                    className="w-full text-left text-blue-500 hover:underline"
                                >
                                    Create "{inputValue}"
                                </button>
                            </div>
                        ) : (
                            <div className="px-4 py-2 text-gray-500">No results found</div>
                        )
                    )}
                </div>
            )}
        </div>
    );
};

export default ComboBox;