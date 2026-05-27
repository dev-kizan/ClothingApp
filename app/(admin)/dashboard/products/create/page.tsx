"use client";

import { useState, useCallback, useMemo } from "react";
import { XCircle, Star, CheckCircle2 } from "lucide-react";
import ComboBox from "@/components/admin/combo-box";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

// Dummy Data
const dummyData = {
    categories: [
        { id: "1", name: "T-Shirts", imgUrl: "https://via.placeholder.com/100x100?text=T-Shirt" },
        { id: "2", name: "Pants", imgUrl: "https://via.placeholder.com/100x100?text=Pants" },
        { id: "3", name: "Hoodies", imgUrl: "https://via.placeholder.com/100x100?text=Hoodie" },
    ],
    fits: [
        { id: "101", name: "Slim" },
        { id: "102", name: "Regular" },
        { id: "103", name: "Oversized" },
    ],
    colors: [
        { id: "201", name: "Black", hex: "#000000" },
        { id: "202", name: "White", hex: "#FFFFFF" },
        { id: "203", name: "Navy", hex: "#000080" },
    ],
    sizes: [
        { id: "301", name: "XS" },
        { id: "302", name: "S" },
        { id: "303", name: "M" },
        { id: "304", name: "L" },
        { id: "305", name: "XL" },
    ],
};

// Reusable Dropzone Component
interface DropzoneProps {
    onFilesDropped: (files: File[]) => void;
    title: string;
    existingFiles?: File[] | null;
    onRemoveFile: (fileToRemove: File) => void;
    onSetMainImage: (file: File) => void;
    mainImage?: File | null;
}

const Dropzone = ({ onFilesDropped, title, existingFiles, onRemoveFile, onSetMainImage, mainImage }: DropzoneProps) => {
    const [isHovered, setIsHovered] = useState(false);

    const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsHovered(false);
        const files = Array.from(e.dataTransfer.files);
        onFilesDropped(files);
    }, [onFilesDropped]);

    const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files) {
            onFilesDropped(Array.from(files));
        }
    }, [onFilesDropped]);

    return (
        <div className="flex flex-col">
            <div
                className={`border-2 border-dashed rounded-md p-6 text-center transition-colors cursor-pointer ${isHovered ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300'
                    }`}
                onDragOver={(e) => { e.preventDefault(); setIsHovered(true); }}
                onDragLeave={() => setIsHovered(false)}
                onDrop={handleDrop}
                onClick={() => { document.getElementById(`${title}-file-input`)?.click(); }}
            >
                <input
                    id={`${title}-file-input`}
                    type="file"
                    multiple
                    className="hidden"
                    onChange={handleFileSelect}
                />
                <p className="text-gray-500">{title}</p>
                <p className="text-xs text-gray-400 mt-1">Drag 'n' drop files here, or click to select</p>
            </div>
            {existingFiles && existingFiles.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                    {existingFiles.map((file, index) => (
                        <div key={index} className="w-24 h-24 relative group">
                            <img
                                src={URL.createObjectURL(file)}
                                alt={`preview-${index}`}
                                className="w-full h-full object-cover rounded-md"
                            />
                            {/* Cancel icon */}
                            <button
                                type="button"
                                onClick={(e) => { e.stopPropagation(); onRemoveFile(file); }}
                                className="absolute top-1 right-1 bg-red-500 rounded-full text-white p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <XCircle size={16} />
                            </button>
                            {/* Main image star icon */}
                            <button
                                type="button"
                                onClick={(e) => { e.stopPropagation(); onSetMainImage(file); }}
                                className={`absolute bottom-1 right-1 rounded-full p-1 transition-colors ${mainImage === file ? 'text-yellow-400' : 'text-gray-300 hover:text-yellow-400'}`}
                            >
                                <Star size={18} fill="currentColor" />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

// Reusable Tag/Chip Component
const Tag = ({ name, onRemove }: { name: string; onRemove: () => void; }) => (
    <div className="flex items-center bg-gray-200 text-gray-800 text-sm px-3 py-1 rounded-full whitespace-nowrap">
        <span>{name}</span>
        <button type="button" onClick={onRemove} className="ml-2 text-gray-500 hover:text-gray-700">
            <XCircle size={16} />
        </button>
    </div>
);

export default function ProductForm() {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        // Step 1 - Selections
        selectedCategory: null as { id: string, name: string, imgUrl?: string } | null,
        selectedFit: null as { id: string, name: string } | null,
        selectedColors: [] as { id: string, name: string, hex?: string }[],
        selectedSizes: [] as { id: string, name: string }[],
        // Step 1 - New
        newCategory: { name: "", slug: "", imgUrl: "" },
        newFit: { name: "" },
        newColor: { name: "", hex: "" },
        newSize: { name: "" },
        // Step 2
        productName: "",
        description: "",
        price: "",
        mainImage: null as File | null,
        // Step 3
        variants: {} as Record<string, number>,
        images: {} as Record<string, File[]>,
        mainImageByColor: {} as Record<string, File | null>,
    });

    // State to manage visibility of 'new' fields and new category image
    const [showNewCategory, setShowNewCategory] = useState(false);
    const [showNewFit, setShowNewFit] = useState(false);
    const [showNewColor, setShowNewColor] = useState(false);
    const [showNewSize, setShowNewSize] = useState(false);
    const [newCategoryImgUrl, setNewCategoryImgUrl] = useState("");

    // New state to manage active color tab
    const [activeColor, setActiveColor] = useState('');
    // New state to track completed colors
    const [completedColors, setCompletedColors] = useState<Record<string, boolean>>({});

    // Handlers for ComboBox changes
    const handleCategoryChange = useCallback((selectedOption: string | string[]) => {
        if (typeof selectedOption !== 'string') return;
        const category = dummyData.categories.find(c => c.name === selectedOption);
        if (category) {
            setFormData(prev => ({ ...prev, selectedCategory: category }));
        }
    }, []);

    const handleFitChange = useCallback((selectedOption: string | string[]) => {
        if (typeof selectedOption !== 'string') return;
        const fit = dummyData.fits.find(f => f.name === selectedOption);
        if (fit) {
            setFormData(prev => ({ ...prev, selectedFit: fit }));
        }
    }, []);

    const handleColorsChange = useCallback((selectedOptions: string[]) => {
        const newColors = selectedOptions.map(name => {
            const existingColor = dummyData.colors.find(c => c.name === name);
            if (existingColor) return existingColor;
            return { id: `new-${name}`, name, hex: "" };
        });
        setFormData(prev => ({ ...prev, selectedColors: newColors }));
    }, []);

    const handleSizesChange = useCallback((selectedOptions: string[]) => {
        const newSizes = selectedOptions.map(name => {
            const existingSize = dummyData.sizes.find(s => s.name === name);
            return existingSize || { id: `new-${name}`, name };
        });
        setFormData(prev => ({ ...prev, selectedSizes: newSizes }));
    }, []);

    // New input change handlers
    const handleNewInputChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'category' | 'fit' | 'color' | 'size', field: string) => {
        const { value } = e.target;
        if (type === 'category') {
            setFormData(prev => ({ ...prev, newCategory: { ...prev.newCategory, [field]: value } }));
            if (field === 'imgUrl') {
                setNewCategoryImgUrl(value);
            }
        } else if (type === 'fit') {
            setFormData(prev => ({ ...prev, newFit: { ...prev.newFit, [field]: value } }));
        } else if (type === 'color') {
            setFormData(prev => ({ ...prev, newColor: { ...prev.newColor, [field]: value } }));
        } else if (type === 'size') {
            setFormData(prev => ({ ...prev, newSize: { ...prev.newSize, [field]: value } }));
        }
    };

    // Handlers for "Add New" buttons
    const handleAddNewCategory = () => setShowNewCategory(true);
    const handleAddNewFit = () => setShowNewFit(true);
    const handleAddNewColor = () => setShowNewColor(true);
    const handleAddNewSize = () => setShowNewSize(true);

    // Handlers for adding new items to selections
    const handleSaveNewCategory = () => {
        if (formData.newCategory.name) {
            const newCat = { id: `new-${formData.newCategory.name}`, name: formData.newCategory.name, imgUrl: formData.newCategory.imgUrl };
            setFormData(prev => ({
                ...prev,
                selectedCategory: newCat,
                newCategory: { name: "", slug: "", imgUrl: "" },
            }));
            setShowNewCategory(false);
            setNewCategoryImgUrl("");
        }
    };

    const handleSaveNewFit = () => {
        if (formData.newFit.name) {
            const newF = { id: `new-${formData.newFit.name}`, name: formData.newFit.name };
            setFormData(prev => ({
                ...prev,
                selectedFit: newF,
                newFit: { name: "" },
            }));
            setShowNewFit(false);
        }
    };

    const handleSaveNewColor = () => {
        if (formData.newColor.name) {
            const newC = { id: `new-${formData.newColor.name}`, name: formData.newColor.name, hex: formData.newColor.hex };
            setFormData(prev => ({
                ...prev,
                selectedColors: [...prev.selectedColors, newC],
                newColor: { name: "", hex: "" },
            }));
            setShowNewColor(false);
        }
    };

    const handleSaveNewSize = () => {
        if (formData.newSize.name) {
            const newS = { id: `new-${formData.newSize.name}`, name: formData.newSize.name };
            setFormData(prev => ({
                ...prev,
                selectedSizes: [...prev.selectedSizes, newS],
                newSize: { name: "" },
            }));
            setShowNewSize(false);
        }
    };

    const handleGeneralInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    // New handler for main product image
    const handleMainImageDrop = useCallback((files: File[]) => {
        if (files.length > 0) {
            setFormData(prev => ({
                ...prev,
                mainImage: files[0],
            }));
        }
    }, []);

    // New handler to remove main image
    const handleRemoveMainImage = useCallback(() => {
        setFormData(prev => ({
            ...prev,
            mainImage: null,
        }));
    }, []);

    // Dropzone handlers for variants
    const handleVariantImagesDrop = useCallback((colorId: string, files: File[]) => {
        setFormData(prev => {
            const existingFiles = prev.images[colorId] || [];
            const newFiles = [...existingFiles, ...files];
            return {
                ...prev,
                images: {
                    ...prev.images,
                    [colorId]: newFiles,
                },
            };
        });
    }, []);

    const handleRemoveVariantImage = useCallback((colorId: string, fileToRemove: File) => {
        setFormData(prev => {
            const updatedFiles = (prev.images[colorId] || []).filter(f => f !== fileToRemove);
            const newMainImage = prev.mainImageByColor[colorId] === fileToRemove ? null : prev.mainImageByColor[colorId];
            return {
                ...prev,
                images: {
                    ...prev.images,
                    [colorId]: updatedFiles,
                },
                mainImageByColor: {
                    ...prev.mainImageByColor,
                    [colorId]: newMainImage,
                }
            };
        });
    }, []);

    const handleSetMainVariantImage = useCallback((colorId: string, file: File) => {
        setFormData(prev => ({
            ...prev,
            mainImageByColor: {
                ...prev.mainImageByColor,
                [colorId]: file,
            }
        }));
    }, []);

    // Handler to save data for the current tab and move to the next
    const handleNext = (colorId: string) => {
        const isCurrentColorComplete = formData.selectedSizes.every(size => {
            const variantKey = `${colorId}-${size.id}`;
            const stock = formData.variants[variantKey];
            const images = formData.images[colorId];

            return stock !== undefined && stock >= 0 && images && images.length > 0;
        });

        if (isCurrentColorComplete) {
            setCompletedColors(prev => ({ ...prev, [colorId]: true }));
        }

        const colors = formData.selectedColors;
        const currentIndex = colors.findIndex(c => c.id === colorId);
        if (currentIndex < colors.length - 1) {
            setActiveColor(colors[currentIndex + 1].id.toString());
        }
    };


    const nextStep = () => setCurrentStep((prev) => prev + 1);
    const prevStep = () => setCurrentStep((prev) => prev - 1);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Submitting final form data:", formData);
    };

    const renderStep = () => {
        switch (currentStep) {
            case 1:
                const allCategories = dummyData.categories.map(c => c.name);
                const allFits = dummyData.fits.map(f => f.name);
                const allColors = dummyData.colors.map(c => c.name);
                const allSizes = dummyData.sizes.map(s => s.name);

                return (
                    <div className="flex flex-col space-y-6">
                        <h2 className="text-xl font-bold">Step 1: Core Attributes</h2>
                        {/* Category ComboBox */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Category</label>
                            <div className="flex flex-wrap gap-2 my-2">
                                {formData.selectedCategory && (
                                    <Tag name={formData.selectedCategory.name} onRemove={() => setFormData(prev => ({ ...prev, selectedCategory: null }))} />
                                )}
                            </div>
                            <ComboBox
                                options={allCategories}
                                onSelect={handleCategoryChange}
                                placeholder="Select a category"
                                singleSelect
                                selected={formData.selectedCategory ? formData.selectedCategory.name : null}
                            />
                            <div className="pt-2 m-1">
                                <button type="button" onClick={handleAddNewCategory} className="p-1 bg-gray-200 text-xs rounded-full">new category +</button>
                            </div>
                            {showNewCategory && (
                                <div className="mt-2 space-y-2">
                                    <input type="text" placeholder="Category Name" value={formData.newCategory.name} onChange={(e) => handleNewInputChange(e, 'category', 'name')} className="block w-full border border-gray-300 rounded-md p-2" />
                                    <input type="text" placeholder="Slug" value={formData.newCategory.slug} onChange={(e) => handleNewInputChange(e, 'category', 'slug')} className="block w-full border border-gray-300 rounded-md p-2" />
                                    <input type="text" placeholder="Image URL" value={formData.newCategory.imgUrl} onChange={(e) => handleNewInputChange(e, 'category', 'imgUrl')} className="block w-full border border-gray-300 rounded-md p-2" />
                                    {newCategoryImgUrl && (
                                        <div className="mt-4 flex justify-center">
                                            <img src={newCategoryImgUrl} alt="New Category Thumbnail" className="w-24 h-24 rounded-md object-cover" />
                                        </div>
                                    )}
                                    <button type="button" onClick={handleSaveNewCategory} className="py-2 px-4 bg-green-500 text-white rounded-md">Add Category</button>
                                </div>
                            )}
                        </div>
                        {/* Fit ComboBox */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Fit</label>
                            <div className="flex flex-wrap gap-2 my-2">
                                {formData.selectedFit && (
                                    <Tag name={formData.selectedFit.name} onRemove={() => setFormData(prev => ({ ...prev, selectedFit: null }))} />
                                )}
                            </div>
                            <ComboBox
                                options={allFits}
                                onSelect={handleFitChange}
                                placeholder="Select a fit"
                                singleSelect
                                selected={formData.selectedFit ? formData.selectedFit.name : null}
                            />
                            <div className="pt-2 m-1">
                                <button type="button" onClick={handleAddNewFit} className="p-1 bg-gray-200 text-xs rounded-full">new fit +</button>
                            </div>
                            {showNewFit && (
                                <div className="mt-2 space-y-2">
                                    <input type="text" placeholder="Fit Name" value={formData.newFit.name} onChange={(e) => handleNewInputChange(e, 'fit', 'name')} className="block w-full border border-gray-300 rounded-md p-2" />
                                    <button type="button" onClick={handleSaveNewFit} className="py-2 px-4 bg-green-500 text-white rounded-md">Add Fit</button>
                                </div>
                            )}
                        </div>
                        {/* Color ComboBox (Multiple) */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Colors</label>
                            <div className="flex flex-wrap gap-2 my-2">
                                {formData.selectedColors.map((color) => (
                                    <Tag key={color.id} name={color.name} onRemove={() => handleColorsChange(formData.selectedColors.filter(c => c.id !== color.id).map(c => c.name))} />
                                ))}
                            </div>
                            <ComboBox
                                options={allColors}
                                onSelect={(selected) => handleColorsChange(Array.isArray(selected) ? selected : [])}
                                multiple
                                placeholder="Select existing colors"
                                selected={formData.selectedColors.map(c => c.name)}
                            />
                            <div className="pt-2 m-1">
                                <button type="button" onClick={handleAddNewColor} className="p-1 bg-gray-200 text-xs rounded-full">new color +</button>
                            </div>
                            {showNewColor && (
                                <div className="mt-2 space-y-2">
                                    <input type="text" placeholder="Color Name" value={formData.newColor.name} onChange={(e) => handleNewInputChange(e, 'color', 'name')} className="block w-full border border-gray-300 rounded-md p-2" />
                                    <input type="text" placeholder="Hex Code (e.g., #FFFFFF)" value={formData.newColor.hex} onChange={(e) => handleNewInputChange(e, 'color', 'hex')} className="block w-full border border-gray-300 rounded-md p-2" />
                                    <button type="button" onClick={handleSaveNewColor} className="py-2 px-4 bg-green-500 text-white rounded-md">Add Color</button>
                                </div>
                            )}
                        </div>
                        {/* Sizes ComboBox (Multiple) */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Sizes</label>
                            <div className="flex flex-wrap gap-2 my-2">
                                {formData.selectedSizes.map((size) => (
                                    <Tag key={size.id} name={size.name} onRemove={() => handleSizesChange(formData.selectedSizes.filter(s => s.id !== size.id).map(s => s.name))} />
                                ))}
                            </div>
                            <ComboBox
                                options={allSizes}
                                onSelect={(selected) => handleSizesChange(Array.isArray(selected) ? selected : [])}
                                multiple
                                placeholder="Select existing sizes"
                                selected={formData.selectedSizes.map(s => s.name)}
                            />
                            <div className="pt-2 m-1">
                                <button type="button" onClick={handleAddNewSize} className="p-1 bg-gray-200 text-xs rounded-full">new size +</button>
                            </div>
                            {showNewSize && (
                                <div className="mt-2 space-y-2">
                                    <input type="text" placeholder="Size Name" value={formData.newSize.name} onChange={(e) => handleNewInputChange(e, 'size', 'name')} className="block w-full border border-gray-300 rounded-md p-2" />
                                    <button type="button" onClick={handleSaveNewSize} className="py-2 px-4 bg-green-500 text-white rounded-md">Add Size</button>
                                </div>
                            )}
                        </div>
                        <button
                            onClick={nextStep}
                            className="mt-4 py-2 px-4 bg-indigo-600 text-white rounded-md"
                        >
                            Next
                        </button>
                    </div>
                );
            case 2:
                return (
                    <div className="flex flex-col space-y-4">
                        <h2 className="text-xl font-bold">Step 2: Product Details</h2>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Product Name</label>
                            <input type="text" name="productName" value={formData.productName} onChange={handleGeneralInputChange} className="mt-1 block w-full border border-gray-300 rounded-md p-2" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Description</label>
                            <textarea name="description" value={formData.description} onChange={handleGeneralInputChange} rows={4} className="mt-1 block w-full border border-gray-300 rounded-md p-2" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Price</label>
                            <input type="number" name="price" value={formData.price} onChange={handleGeneralInputChange} className="mt-1 block w-full border border-gray-300 rounded-md p-2" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Main Product Image</label>
                            <Dropzone
                                onFilesDropped={handleMainImageDrop}
                                title="Main Image - Drop Zone"
                                existingFiles={formData.mainImage ? [formData.mainImage] : null}
                                onRemoveFile={handleRemoveMainImage}
                                onSetMainImage={() => { }}
                                mainImage={formData.mainImage}
                            />
                        </div>
                        <div className="flex justify-between mt-4">
                            <button type="button" onClick={prevStep} className="py-2 px-4 bg-gray-200 text-gray-700 rounded-md">Back</button>
                            <button type="button" onClick={nextStep} className="py-2 px-4 bg-indigo-600 text-white rounded-md">Next</button>
                        </div>
                    </div>
                );
            case 3:
                const allSelectedColors = formData.selectedColors;
                const allSelectedSizes = formData.selectedSizes.map(s => s.name);

                // Set initial active color if none is set
                if (allSelectedColors.length > 0 && !activeColor) {
                    setActiveColor(allSelectedColors[0].id.toString());
                }

                return (
                    <div className="flex flex-col items-center">
                        <div className="w-full max-w-4xl">
                            <form onSubmit={handleSubmit}>
                                <div className="p-4 border rounded-md">
                                    <h2 className="text-xl font-bold mb-4 text-center">Step 3: Variants & Images</h2>
                                    {allSelectedColors.length > 0 ? (
                                        <Tabs
                                            orientation="vertical"
                                            value={activeColor}
                                            onValueChange={setActiveColor}
                                            className="w-full flex flex-row items-start gap-4"
                                        >
                                            {/* Left side: Vertical Tabs List */}
                                            <TabsList className="shrink-0 grid grid-cols-1 min-w-40 p-0 bg-background border-r border-gray-200 h-40 overflow-y-auto">
                                                {allSelectedColors.map((color) => {
                                                    const isCompleted = completedColors[color.id];
                                                    return (
                                                        <TabsTrigger
                                                            key={color.id}
                                                            value={color.id.toString()}
                                                            className="border-l-2 border-transparent justify-start rounded-none data-[state=active]:shadow-none data-[state=active]:border-primary data-[state=active]:bg-primary/5 py-3"
                                                        >
                                                            <span
                                                                className="inline-block w-4 h-4 rounded-full mr-2 border border-gray-400"
                                                                style={{ backgroundColor: color.hex }}
                                                            />
                                                            {color.name}
                                                            <span className="ml-10 text-xs text-gray-500">
                                                                ({isCompleted ? "S" : "P"})
                                                            </span>
                                                            {isCompleted && <CheckCircle2 className="h-4 w-4 ml-auto text-green-500" />}
                                                        </TabsTrigger>
                                                    );
                                                })}
                                            </TabsList>
                                            {/* Right side: Tab Content */}
                                            <div className="flex-1 max-w-2xl w-full">
                                                {allSelectedColors.map((color, index) => (
                                                    <TabsContent key={color.id} value={color.id.toString()} className="h-full">
                                                        <div className="p-4 rounded-md">
                                                            <h3 className="text-lg font-semibold mb-2">Stock by Size</h3>
                                                            {/* Stock Inputs Section */}
                                                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-2">
                                                                {allSelectedSizes.map((size) => (
                                                                    <div key={size}>
                                                                        <label className="block text-sm font-medium text-gray-700">{size}</label>
                                                                        <input
                                                                            type="number"
                                                                            name={`stock-${color.id}-${size}`}
                                                                            onChange={(e) => setFormData((prev) => ({ ...prev, variants: { ...prev.variants, [`${color.id}-${size}`]: parseInt(e.target.value, 10) || 0, }, }))}
                                                                            className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                                                                            placeholder="Stock"
                                                                        />
                                                                    </div>
                                                                ))}
                                                            </div>
                                                            {/* Image Upload Section */}
                                                            <div className="mt-4">
                                                                <label className="block text-sm font-medium text-gray-700">
                                                                    {color.name} Images
                                                                </label>
                                                                <Dropzone
                                                                    onFilesDropped={(files) => handleVariantImagesDrop(color.id.toString(), files)}
                                                                    title="Images - Drop Zone"
                                                                    existingFiles={formData.images[color.id] || null}
                                                                    onRemoveFile={(file) => handleRemoveVariantImage(color.id, file)}
                                                                    onSetMainImage={(file) => handleSetMainVariantImage(color.id, file)}
                                                                    mainImage={formData.mainImageByColor[color.id] || null}
                                                                />
                                                            </div>
                                                        </div>
                                                        <div className="mt-4 flex justify-between">
                                                            {index > 0 && (
                                                                <button
                                                                    type="button"
                                                                    onClick={() => setActiveColor(allSelectedColors[index - 1].id.toString())}
                                                                    className="py-2 px-4 bg-gray-200 text-gray-700 rounded-md"
                                                                >
                                                                    Back
                                                                </button>
                                                            )}
                                                            {index < allSelectedColors.length - 1 ? (
                                                                <button
                                                                    type="button"
                                                                    onClick={() => handleNext(color.id)}
                                                                    className="py-2 px-4 bg-indigo-600 text-white rounded-md ml-auto"
                                                                >
                                                                    Save & Next
                                                                </button>
                                                            ) : (
                                                                <button
                                                                    type="submit"
                                                                    className="py-2 px-4 bg-indigo-600 text-white rounded-md ml-auto"
                                                                >
                                                                    Publish Product
                                                                </button>
                                                            )}
                                                        </div>
                                                    </TabsContent>
                                                ))}
                                            </div>
                                        </Tabs>
                                    ) : (
                                        <p className="mt-4 text-gray-500 text-center">No colors selected in Step 1. Please go back to select colors.</p>
                                    )}
                                    <div className="flex justify-between mt-6">
                                        <button type="button" onClick={prevStep} className="py-2 px-4 bg-gray-200 text-gray-700 rounded-md">Back</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="max-w-3xl mx-auto p-8">
            <h1 className="text-2xl font-bold mb-6 text-center">Add New Product</h1>
            <div className="mb-8">
                <div className="flex justify-between items-center text-sm font-medium">
                    <span className={currentStep >= 1 ? "text-indigo-600" : "text-gray-500"}>Step 1</span>
                    <span className={currentStep >= 2 ? "text-indigo-600" : "text-gray-500"}>Step 2</span>
                    <span className={currentStep >= 3 ? "text-indigo-600" : "text-gray-500"}>Step 3</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                    <div className="bg-indigo-600 h-2.5 rounded-full" style={{ width: `${(currentStep / 3) * 100}%` }} />
                </div>
            </div>
            {renderStep()}
        </div>
    );
}