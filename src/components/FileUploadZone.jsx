import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FileUploadZone = ({ label, acceptedTypes, onUpload, description, icon }) => {
    const [file, setFile] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [status, setStatus] = useState('idle'); // idle, loading, success, error
    const [message, setMessage] = useState('');
    const fileInputRef = useRef(null);

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const droppedFiles = e.dataTransfer.files;
        if (droppedFiles.length > 0) {
            validateAndSetFile(droppedFiles[0]);
        }
    };

    const handleFileChange = (e) => {
        if (e.target.files.length > 0) {
            validateAndSetFile(e.target.files[0]);
        }
    };

    const validateAndSetFile = (selectedFile) => {
        setStatus('idle');
        setMessage('');

        const fileExtension = '.' + selectedFile.name.split('.').pop().toLowerCase();
        if (acceptedTypes && !acceptedTypes.split(',').includes(fileExtension)) {
            setStatus('error');
            setMessage(`Format non supporté. Attendu: ${acceptedTypes}`);
            setFile(null);
            return;
        }
        setFile(selectedFile);
    };

    const handleImport = async () => {
        if (!file) return;

        setStatus('loading');
        setMessage('');

        try {
            await onUpload(file);
            setStatus('success');
            setMessage('Fichier importé avec succès');
        } catch (error) {
            setStatus('error');
            const errorMessage = error.response?.data?.message || error.message || "Erreur lors de l'importation";
            setMessage(errorMessage);
        }
    };

    return (
        <motion.div 
            whileHover={{ y: -5 }}
            className="group relative rounded-[2.5rem] p-8 shadow-xl border border-base-200 overflow-hidden flex flex-col gap-6"
        >
            {/* Background Accent */}
            <div className={`absolute top-0 right-0 w-32 h-32 -mr-16 -mt-16 rounded-full blur-3xl opacity-10 transition-colors duration-500
                ${status === 'success' ? 'bg-success' : status === 'error' ? 'bg-error' : 'bg-primary'}`}
            />

            <div className="flex items-start justify-between">
                <div className="space-y-1">
                    <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">Importateur</span>
                    <h3 className="text-2xl font-black tracking-tight uppercase italic">{label}</h3>
                    <p className="text-xs text-base-content/50 max-w-[200px]">{description}</p>
                </div>
                <div className={`h-12 w-12 rounded-2xl flex items-center justify-center transition-all duration-300
                    ${status === 'success' ? 'bg-success/10 text-success' : 
                      status === 'error' ? 'bg-error/10 text-error' : 
                      'bg-base-100 text-primary group-hover:bg-primary group-hover:text-primary-content group-hover:scale-110'}`}
                >
                    {icon || (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                    )}
                </div>
            </div>

            <div
                className={`relative border-2 border-dashed rounded-[2rem] p-10 flex flex-col items-center justify-center transition-all duration-500 cursor-pointer overflow-hidden
                    ${isDragging ? 'border-primary bg-primary/5 scale-[0.98]' : 'border-base-200 hover:border-primary/40 hover:bg-base-50'}
                    ${status === 'success' ? 'border-success/30 bg-success/5' : ''}
                    ${status === 'error' ? 'border-error/30 bg-error/5' : ''}
                `}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
            >
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept={acceptedTypes}
                    className="hidden"
                />

                <AnimatePresence mode="wait">
                    {status === 'loading' ? (
                        <motion.div 
                            key="loading"
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.5 }}
                            className="flex flex-col items-center gap-3"
                        >
                            <span className="loading loading-ring loading-lg text-primary"></span>
                            <span className="text-xs font-bold uppercase tracking-widest animate-pulse">Traitement...</span>
                        </motion.div>
                    ) : (
                        <motion.div 
                            key="content"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center"
                        >
                            {file ? (
                                <div className="space-y-2">
                                    <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                        </svg>
                                    </div>
                                    <p className="font-bold text-sm truncate max-w-[180px] mx-auto">{file.name}</p>
                                    <p className="text-[10px] opacity-40 uppercase tracking-widest">
                                        {(file.size / 1024).toFixed(1)} KB • {file.name.split('.').pop().toUpperCase()}
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-2 group-hover:scale-105 transition-transform duration-300">
                                    <p className="font-bold text-sm uppercase tracking-tight">Déposer le fichier</p>
                                    <p className="text-[10px] opacity-40 uppercase tracking-[0.2em]">ou parcourir</p>
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <div className="space-y-3 mt-auto">
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        handleImport();
                    }}
                    disabled={!file || status === 'loading' || status === 'success'}
                    className={`btn btn-lg rounded-full w-full border-none shadow-lg transition-all duration-300
                        ${!file ? 'btn-disabled opacity-50' : 
                          status === 'success' ? 'btn-success text-white' : 
                          status === 'error' ? 'btn-error text-white' : 
                          'btn-primary shadow-primary/20 hover:shadow-primary/40'}`}
                >
                    {status === 'loading' ? 'Importation en cours' : 
                     status === 'success' ? 'Importé' : 
                     status === 'error' ? 'Réessayer' : 'Lancer l\'importation'}
                </button>

                <AnimatePresence>
                    {message && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className={`p-3 rounded-2xl text-[10px] font-bold text-center uppercase tracking-widest border
                                ${status === 'success' ? 'bg-success/5 border-success/20 text-success' : 'bg-error/5 border-error/20 text-error'}`}
                        >
                            {message}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
};

export default FileUploadZone;
