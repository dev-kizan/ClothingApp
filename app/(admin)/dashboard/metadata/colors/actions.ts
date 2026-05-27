// app/(admin)/dashboard/metadata/colors/actions.ts

'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export async function deleteColorAction(colorId: number) {
    const supabase = await createClient();
    const { error } = await supabase
        .from('colors')
        .delete()
        .eq('color_id', colorId);

    if (error) {
        console.error('Error deleting color:', error);
        redirect('/dashboard/metadata/colors?status=error&type=colors');
    }

    // Revalidate the cache for the colors list page to show the updated data
    revalidatePath('/dashboard/metadata/colors');
    redirect('/dashboard/metadata/colors?status=delete&type=colors');
}