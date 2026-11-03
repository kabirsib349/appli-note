"use client";

import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { toast } from "react-toastify";

interface ExportButtonProps {
    title: string | null;
    description: string | null;
}

export default function ExportButton({ title, description }: ExportButtonProps) {
    const handleExport = () => {
        const safeTitle = title || "Note sans titre";
        const printWindow = window.open("", "_blank");
        if (!printWindow) {
            toast.error("Veuillez autoriser les fenêtres contextuelles (pop-ups) pour exporter.");
            return;
        }

        printWindow.document.write(`
            <!DOCTYPE html>
            <html lang="fr">
            <head>
                <meta charset="UTF-8">
                <title>${safeTitle}</title>
                <style>
                    @media print {
                        @page { margin: 2cm; }
                    }
                    body { font-family: Georgia, serif; max-width: 800px; margin: 0 auto; padding: 2rem; color: #111; }
                    h1 { font-size: 2rem; margin-bottom: 0.5rem; }
                    .content { line-height: 1.7; }
                </style>
            </head>
            <body>
                <h1>${safeTitle}</h1>
                <div class="content">${description || ""}</div>
                <script>window.onload = () => { window.print(); window.onafterprint = () => window.close(); }<\/script>
            </body>
            </html>
        `);
        printWindow.document.close();
    };

    return (
        <Button type="button" variant="outline" onClick={handleExport} className="bg-white hover:bg-gray-100 text-gray-800">
            <Download className="w-4 h-4 mr-2" />
            Exporter en PDF
        </Button>
    );
}
