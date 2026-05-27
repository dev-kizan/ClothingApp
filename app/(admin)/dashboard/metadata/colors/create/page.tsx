// app/(admin)/dashboard/metadata/colors/create/page.tsx

// import React from 'react';
// import { Input } from "@/components/ui/input"
// import {
//     Sheet,
//     SheetContent,
//     SheetDescription,
//     SheetFooter,
//     SheetHeader,
//     SheetTitle,
//     SheetTrigger,
// } from "@/components/ui/sheet"
// import {
//     Card,
//     CardContent,
//     CardDescription,
//     CardHeader
// } from "@/components/ui/card"
// import { Button } from '@/components/ui/button';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
// import { Textarea } from "@/components/ui/textarea"
// import ClientCreateColorForm from './client-create-form';

// export default function AdminCreateColorPage() {

//     return (
//         <div>
//             <h1 className="text-3xl text-black font-bold mb-6">Create colors</h1>
//             <div className="flex justify-between items-center mb-4">
//                 <h2 className="text-xl text-black"></h2>
//                 <Sheet>
//                     <SheetTrigger asChild>
//                         <Button variant="outline">Bulk Import</Button>
//                     </SheetTrigger>
//                     <SheetContent side='right' className="sm:max-w-none w-[400px] sm:w-[600px] p-2">
//                         <SheetHeader>
//                             <SheetTitle>Bulk Import Categories</SheetTitle>
//                             <SheetDescription>
//                                 Choose your preferred method for bulk importing categories.
//                             </SheetDescription>
//                         </SheetHeader>
//                         <div className="flex w-full flex-col gap-6">
//                             <Tabs defaultValue="upload">
//                                 <TabsList className="grid w-full grid-cols-2">
//                                     <TabsTrigger value="upload">Upload CSV</TabsTrigger>
//                                     <TabsTrigger value="paste">Paste Text</TabsTrigger>
//                                 </TabsList>
//                                 <TabsContent value="upload">
//                                     <Card>
//                                         <CardHeader>
//                                             <CardDescription>
//                                                 Upload a CSV or TSV file. The first row should be the headers of the table, and your headers should not include any special characters other than hyphens (-) or underscores (_).
//                                                 <div className='mb-2'></div>
//                                                 Tip: Datetime columns should be formatted as YYYY-MM-DD HH:mm:ss
//                                             </CardDescription>
//                                         </CardHeader>
//                                         {/* TODO: Implement bulk import form with its own action */}
//                                         <form>
//                                             <CardContent className="grid gap-6 h-64">
//                                                 <div className="flex flex-col items-center justify-center rounded-md border border-dashed border-gray-400 p-6 text-center">
//                                                     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-file-input h-10 w-10 text-gray-400">
//                                                         <path d="M4 22h14a2 2 0 0 0 2-2V7.5L14.5 2H6a2 2 0 0 0-2 2v2" />
//                                                         <polyline points="14 2 14 8 20 8" />
//                                                         <path d="M4 12v6" />
//                                                         <path d="M7 15h6" />
//                                                         <path d="M10 12v6" />
//                                                     </svg>
//                                                     <p className="mt-2 text-sm text-gray-500">
//                                                         Drag and drop, or <a href="#" className="font-medium text-blue-600 hover:text-blue-500">browse</a> your files
//                                                     </p>
//                                                     <Input id="csv-file" type="file" className="sr-only" required />
//                                                 </div>
//                                             </CardContent>
//                                         </form>
//                                     </Card>
//                                 </TabsContent>
//                                 <TabsContent value="paste">
//                                     <Card>
//                                         <CardHeader>
//                                             <CardDescription>
//                                                 Copy a table from a spreadsheet program such as Google Sheets or Excel and paste it in the field below. The first row should be the headers of the table, and your headers should not include any special characters other than hyphens (-) or underscores (_).
//                                                 <div className='mb-2'></div>
//                                                 Tip: Datetime columns should be formatted as YYYY-MM-DD HH:mm:ss
//                                             </CardDescription>
//                                         </CardHeader>
//                                         {/* TODO: Implement bulk paste form with its own action */}
//                                         <form>
//                                             <CardContent className="grid gap-6">
//                                                 <div className="grid gap-3 h-64">
//                                                     <Textarea id="paste-data" />
//                                                 </div>
//                                             </CardContent>
//                                         </form>
//                                     </Card>
//                                 </TabsContent>
//                             </Tabs>
//                         </div>
//                         <SheetFooter>
//                             {/* TODO: Add a button to submit bulk import form */}
//                             <Button type="submit">Import Data</Button>
//                         </SheetFooter>
//                     </SheetContent>
//                 </Sheet>
//             </div>
//             {/* Render the Client Component with the form */}
//             <ClientCreateColorForm />
//         </div>
//     );
// }




// app/(admin)/dashboard/metadata/colors/create/page.tsx

import React from 'react';
import { CreateColorForm } from './create-form';
import { BulkImportSheet } from './bulk-import-sheet';

export default function AdminCreateColorPage() {
    return (
        <div>
            <h1 className="text-3xl text-black font-bold mb-6">Create colors</h1>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl text-black"></h2>
                <BulkImportSheet />
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
                <CreateColorForm />
            </div>
        </div>
    );
}