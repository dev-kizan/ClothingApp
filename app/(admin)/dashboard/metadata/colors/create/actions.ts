// app/(admin)/dashboard/metadata/colors/actions.ts

// "use server";

// import { createClient } from '@/lib/supabase/server';
// import { revalidatePath } from 'next/cache';
// import { redirect } from 'next/navigation';

// export async function createColors(formData: FormData) {
//     const name = formData.get('name') as string;
//     const hex = formData.get('hex') as string;

//     const supabase = await createClient();

//     const { error } = await supabase
//         .from('colors')
//         .insert([
//             {
//                 color_name: name,
//                 hex_code: hex
//             }
//         ]);

//     if (error) {
//         console.error('Error inserting category:', error);
//         redirect('/dashboard/metadata/colors?status=error&type=colors');
//     }

//     // Revalidate the path to update the UI
//     revalidatePath('/dashboard/metadata/colors');

//     // Redirect with success status and type
//     redirect('/dashboard/metadata/colors?status=success&type=colors');
// }





// app/(admin)/dashboard/metadata/colors/create/actions.ts

"use server";

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function createColors(formData: FormData) {
    const name = formData.get('name') as string;
    const hex = formData.get('hex') as string;

    const supabase = await createClient();

    const { error } = await supabase
        .from('colors')
        .insert([
            {
                color_name: name,
                hex_code: hex
            }
        ]);

    if (error) {
        console.error('Error inserting color:', error);
        redirect(`/dashboard/metadata/colors?status=error&message=${error.message}`);
    }

    revalidatePath('/dashboard/metadata/colors');
    redirect('/dashboard/metadata/colors?status=success&type=colors');
}

export async function bulkImportColors(formData: FormData) {
    const file = formData.get('csv-file') as File | null;
    const pastedText = formData.get('paste-data') as string | null;

    const supabase = await createClient();
    let colorsToInsert = [];

    if (file) {
        // Handle file upload
        const fileContent = await file.text();
        const rows = fileContent.split('\n').filter(row => row.trim() !== '');
        const headers = rows[0].split(',').map(header => header.trim());

        for (let i = 1; i < rows.length; i++) {
            const values = rows[i].split(',');
            const newColor = {
                color_name: values[headers.indexOf('color_name')]?.trim() || null,
                hex_code: values[headers.indexOf('hex_code')]?.trim() || null,
            };
            colorsToInsert.push(newColor);
        }
    } else if (pastedText) {
        // Handle pasted text
        const rows = pastedText.split('\n').filter(row => row.trim() !== '');
        const headers = rows[0].split(/\t|,/).map(header => header.trim());

        for (let i = 1; i < rows.length; i++) {
            const values = rows[i].split(/\t|,/);
            const newColor = {
                color_name: values[headers.indexOf('color_name')]?.trim() || null,
                hex_code: values[headers.indexOf('hex_code')]?.trim() || null,
            };
            colorsToInsert.push(newColor);
        }
    } else {
        redirect('/dashboard/metadata/colors/create?status=error&message=No data provided');
    }

    if (colorsToInsert.length > 0) {
        const { error } = await supabase
            .from('colors')
            .insert(colorsToInsert);

        if (error) {
            console.error('Error in bulk import:', error);
            redirect(`/dashboard/metadata/colors?status=error&message=Bulk import failed: ${error.message}`);
        }

        revalidatePath('/dashboard/metadata/colors');
        redirect('/dashboard/metadata/colors?status=success&type=bulk_colors');
    } else {
        redirect('/dashboard/metadata/colors?status=error&message=No valid data found to import');
    }
}