import React, { useState, useCallback } from 'react';
import { Upload as UploadIcon, File, X, Check, Loader2, Sparkles } from 'lucide-react';

export default function Upload() {
  const [dragActive, setDragActive] = useState(false);
  const [files, setFiles] = useState<{name: string, size: string, status: 'uploading' | 'processing' | 'done'}[]>([]);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      // Mock adding a file
      const newFile = {
        name: e.dataTransfer.files[0].name,
        size: '2.4 MB',
        status: 'uploading' as const
      };
      setFiles(prev => [...prev, newFile]);
      // Simulate processing
      setTimeout(() => {
        setFiles(prev => prev.map(f => f.name === newFile.name ? {...f, status: 'processing'} : f));
        setTimeout(() => {
           setFiles(prev => prev.map(f => f.name === newFile.name ? {...f, status: 'done'} : f));
        }, 2000);
      }, 1500);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
       const newFile = {
        name: e.target.files[0].name,
        size: '1.8 MB',
        status: 'uploading' as const
      };
      setFiles(prev => [...prev, newFile]);
       // Simulate processing
      setTimeout(() => {
        setFiles(prev => prev.map(f => f.name === newFile.name ? {...f, status: 'processing'} : f));
        setTimeout(() => {
           setFiles(prev => prev.map(f => f.name === newFile.name ? {...f, status: 'done'} : f));
        }, 2000);
      }, 1500);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-display font-bold text-slate-800 dark:text-white mb-2">Upload Documents</h1>
        <p className="text-slate-500 dark:text-slate-400">Upload discharge summaries, lab reports, or insurance forms for AI analysis.</p>
      </div>

      <div 
        className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 ${
          dragActive 
            ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' 
            : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-surface-dark'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          type="file"
          id="file-upload"
          className="hidden"
          multiple
          onChange={handleChange}
        />
        <label 
          htmlFor="file-upload"
          className="cursor-pointer flex flex-col items-center justify-center gap-4"
        >
          <div className="bg-primary-100 dark:bg-primary-900/40 p-4 rounded-full text-primary-600 dark:text-primary-400">
            <UploadIcon size={48} />
          </div>
          <div>
            <p className="text-lg font-medium text-slate-800 dark:text-white">
              <span className="text-primary-600 hover:text-primary-700">Click to upload</span> or drag and drop
            </p>
            <p className="text-sm text-slate-500 mt-1">PDF, DOCX, or JPG up to 10MB</p>
          </div>
        </label>
      </div>

      {files.length > 0 && (
        <div className="mt-8 space-y-4">
          <h2 className="font-semibold text-slate-800 dark:text-white">Recent Uploads</h2>
          <div className="grid gap-4">
            {files.map((file, idx) => (
              <div key={idx} className="bg-white dark:bg-surface-dark p-4 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-slate-100 dark:bg-slate-800 p-2.5 rounded-lg">
                    <File size={24} className="text-slate-500" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-800 dark:text-white text-sm">{file.name}</p>
                    <p className="text-xs text-slate-500">{file.size}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                   {file.status === 'uploading' && (
                     <div className="flex items-center gap-2 text-primary-600 text-sm">
                       <Loader2 size={16} className="animate-spin" />
                       <span>Uploading...</span>
                     </div>
                   )}
                   {file.status === 'processing' && (
                     <div className="flex items-center gap-2 text-purple-600 text-sm">
                       <Sparkles size={16} className="animate-pulse" />
                       <span>AI Analyzing...</span>
                     </div>
                   )}
                   {file.status === 'done' && (
                     <div className="flex items-center gap-2 text-green-600 text-sm bg-green-50 dark:bg-green-900/20 px-3 py-1 rounded-full">
                       <Check size={14} />
                       <span>Valid</span>
                     </div>
                   )}
                   <button className="text-slate-400 hover:text-red-500 transition-colors">
                     <X size={18} />
                   </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}