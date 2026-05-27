// app/(admin)/dashboard/metadata/categories/create/actions.ts

'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function createCategory(formData: FormData) {
    const name = formData.get('name') as string;
    const slug = formData.get('slug') as string;
    const imageUrl = formData.get('category_imgUrl') as string;

    const supabase = await createClient();

    const { error } = await supabase
        .from('categories')
        .insert([
            {
                category_name: name,
                category_slug: slug,
                "category_imgUrl": imageUrl
            }
        ]);

    if (error) {
        console.error('Error inserting category:', error);
        // Redirect with an error query parameter
        redirect(`/dashboard/metadata/categories?status=error&message=${error.message}`);
    }

    revalidatePath('/dashboard/metadata/categories');
    redirect('/dashboard/metadata/categories?status=success&type=categories');
}

// bulk import function
export async function bulkImportCategories(formData: FormData) {
    const file = formData.get('csv-file') as File | null;
    const pastedText = formData.get('paste-data') as string | null;

    const supabase = await createClient();
    let categoriesToInsert = [];

    if (file) {
        // Handle file upload
        const fileContent = await file.text();
        const rows = fileContent.split('\n').filter(row => row.trim() !== '');
        // Trim headers from the CSV file
        const headers = rows[0].split(',').map(header => header.trim());

        for (let i = 1; i < rows.length; i++) {
            const values = rows[i].split(',');
            const newCategory = {
                category_name: values[headers.indexOf('category_name')] || null,
                category_slug: values[headers.indexOf('category_slug')] || null,
                category_imgUrl: values[headers.indexOf('category_imgUrl')] || null,
            };
            categoriesToInsert.push(newCategory);
        }
    } else if (pastedText) {
        // Handle pasted text
        const rows = pastedText.split('\n').filter(row => row.trim() !== '');
        // Trim headers from the pasted text
        const headers = rows[0].split(/\t|,/).map(header => header.trim());

        for (let i = 1; i < rows.length; i++) {
            const values = rows[i].split(/\t|,/);
            const newCategory = {
                category_name: values[headers.indexOf('category_name')] || null,
                category_slug: values[headers.indexOf('category_slug')] || null,
                category_imgUrl: values[headers.indexOf('category_imgUrl')] || null,
            };
            categoriesToInsert.push(newCategory);
        }
    } else {
        redirect('/dashboard/metadata/categories/create?status=error&message=No data provided');
    }

    if (categoriesToInsert.length > 0) {
        const { error } = await supabase
            .from('categories')
            .insert(categoriesToInsert);

        if (error) {
            console.error('Error in bulk import:', error);
            redirect(`/dashboard/metadata/categories?status=error&message=Bulk import failed: ${error.message}`);
        }

        revalidatePath('/dashboard/metadata/categories');
        redirect('/dashboard/metadata/categories?status=success&type=bulk_categories');
    } else {
        redirect('/dashboard/metadata/categories?status=error&message=No valid data found to import');
    }
}