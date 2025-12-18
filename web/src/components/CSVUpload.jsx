import React, { useState, useRef } from 'react';
import { Upload, FileText, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { bulkCreateDinos } from '../services/api';

const CSVUpload = ({ onUploadSuccess }) => {
    const [uploading, setUploading] = useState(false);
    const [status, setStatus] = useState(null); // { type: 'success' | 'error', message: string }
    const fileInputRef = useRef(null);

    const parseCSV = (text) => {
        const lines = text.split(/\r?\n/);
        if (lines.length < 2) return [];

        const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
        const result = [];

        for (let i = 1; i < lines.length; i++) {
            if (!lines[i].trim()) continue;
            const values = lines[i].split(',').map(v => v.trim());
            const entry = {};

            headers.forEach((header, index) => {
                const val = values[index];
                if (header === 'age') {
                    entry[header] = parseInt(val) || 0;
                } else {
                    entry[header] = val || '';
                }
            });

            if (entry.name && entry.species) {
                result.push(entry);
            }
        }
        return result;
    };

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setUploading(true);
        setStatus(null);

        const reader = new FileReader();
        reader.onload = async (event) => {
            try {
                const text = event.target.result;
                const dinos = parseCSV(text);

                if (dinos.length === 0) {
                    throw new Error('No valid dinosaur data found in CSV. Ensure headers are: name, species, age, description');
                }

                await bulkCreateDinos(dinos);
                setStatus({ type: 'success', message: `Successfully ingested ${dinos.length} dinosaurs!` });
                if (onUploadSuccess) onUploadSuccess();

                // Clear input
                if (fileInputRef.current) fileInputRef.current.value = '';
            } catch (err) {
                setStatus({ type: 'error', message: err.message || 'Failed to process CSV file.' });
            } finally {
                setUploading(false);
            }
        };

        reader.onerror = () => {
            setStatus({ type: 'error', message: 'Failed to read file.' });
            setUploading(false);
        };

        reader.readAsText(file);
    };

    return (
        <div className="mt-6 mb-8">
            <div className="flex flex-col sm:flex-row items-center gap-4 p-6 bg-dino-card rounded-2xl border border-dino-border shadow-lg relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-vibe-500 opacity-50"></div>

                <div className="flex-1">
                    <h4 className="text-white font-bold flex items-center">
                        <FileText className="h-4 w-4 mr-2 text-vibe-400" />
                        Bulk Ingest via CSV
                    </h4>
                    <p className="text-xs text-gray-400 mt-1">
                        Upload a CSV file with columns: <code className="text-vibe-300">name, species, age, description</code>
                    </p>
                </div>

                <div className="flex-none">
                    <input
                        type="file"
                        accept=".csv"
                        onChange={handleFileChange}
                        className="hidden"
                        ref={fileInputRef}
                        disabled={uploading}
                    />
                    <button
                        onClick={() => fileInputRef.current?.click()}
                        disabled={uploading}
                        className="btn bg-vibe-500/10 text-vibe-400 hover:bg-vibe-500 hover:text-white border border-vibe-500/20 transition-all flex items-center"
                    >
                        {uploading ? (
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        ) : (
                            <Upload className="h-4 w-4 mr-2" />
                        )}
                        {uploading ? 'Processing...' : 'Upload CSV'}
                    </button>
                </div>
            </div>

            {status && (
                <div className={`mt-3 p-3 rounded-lg border flex items-center text-sm animate-in fade-in slide-in-from-top-2 duration-300 ${status.type === 'success'
                        ? 'bg-green-500/10 border-green-500/20 text-green-400'
                        : 'bg-red-500/10 border-red-500/20 text-red-400'
                    }`}>
                    {status.type === 'success' ? (
                        <CheckCircle2 className="h-4 w-4 mr-2 shrink-0" />
                    ) : (
                        <AlertCircle className="h-4 w-4 mr-2 shrink-0" />
                    )}
                    {status.message}
                    <button
                        onClick={() => setStatus(null)}
                        className="ml-auto text-current opacity-50 hover:opacity-100 p-1"
                    >
                        <Loader2 className="h-3 w-3 rotate-45" />
                    </button>
                </div>
            )}
        </div>
    );
};

export default CSVUpload;
