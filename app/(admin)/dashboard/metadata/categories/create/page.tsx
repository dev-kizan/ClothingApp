// app/(admin)/dashboard/metadata/categories/create/page.tsx

import React from 'react';
import { CreateCategoryForm } from './create-form';
import { BulkImportSheet } from './bulk-import-sheet'; // Import the new Client Component

export default function AdminCreateCategoryPage() {
    return (
        <div>
            <h1 className="text-3xl text-black font-bold mb-6">Create New Category</h1>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl text-black"></h2>
                {/* Use the new Client Component for the sheet */}
                <BulkImportSheet />
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
                <CreateCategoryForm />
            </div>
        </div>
    );
}