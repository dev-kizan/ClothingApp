// types/product.ts

export interface ProductColorImage {
    product_id: string;
    color_id: number;
    image_url: string;
    is_thumbnail: boolean;
}

export interface ProductColorSwatch {
    color_id: number;
    color_name: string;
    swatch_image_url: string;
}

export interface ProductDetails {
    product_id: number;
    product_name: string;
    price: number;
    main_image_url: string;
    product_slug: string;
    fit_name: string;
    category_id: number;
    category_name: string;
    product_description: string;
}

export interface VariantDetails {
    variant_id: number;
    product_id: number;
    size_id: number;
    size_name: string;
    color_id: number;
    color_name: string;
    stock: number;
    sku: string;
    image_url: string;
}

export interface CleanedProduct {
    id: string;
    name: string;
    price: number;
    image: string;
    slug: string;
    variantId: string | null;
    fitName: string;
    color_count: number;
    variants: {
        id: string;
        size_id: number;
        size_name: string;
        color_id: number;
        color_name: string;
        image_url: string;
        stock: number;
    }[];
    all_product_images: ProductColorImage[];
}

export interface Product {
    product_id: number;
    product_name: string;
    price: number;
    main_image_url: string;
    product_slug: string;
    product_description: string;
    category_id: number;
    fit_id: number;
    fit_name: string;
    category_name: string;
}

export interface ProductVariant {
    id: string;
    variant_id: number;
    product_id: number;
    size_id: number;
    size_name: string;
    color_id: number;
    color_name: string;
    stock: number;
    sku: string;
    image_url: string;
}