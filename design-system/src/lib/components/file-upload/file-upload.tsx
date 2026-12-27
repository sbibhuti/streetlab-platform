
'use client';

import { useId, useRef, useState } from 'react';
import type { ChangeEvent, DragEvent } from 'react';

export interface FileUploadProps {
    label?: string;
    accept?: string;
    multiple?: boolean;
    maxSize?: number;
    disabled?: boolean;
    onFilesChange?: (files: File[]) => void;
    className?: string;
}

export function FileUpload({
    label = 'Upload files',
    accept,
    multiple = false,
    maxSize,
    disabled = false,
    onFilesChange,
    className = '',
}: FileUploadProps) {
    const inputId = useId();
    const inputRef = useRef<HTMLInputElement>(null);
    const [files, setFiles] = useState<File[]>([]);
    const [error, setError] = useState('');
    const [isDragging, setIsDragging] = useState(false);

    const processFiles = (selectedFiles: FileList | File[]) => {
        const fileArray = Array.from(selectedFiles);

        if (!multiple && fileArray.length > 1) {
            setError('Please select only one file.');
            return;
        }

        if (
            maxSize &&
            fileArray.some((file) => file.size > maxSize)
        ) {
            setError(`Each file must be smaller than ${formatSize(maxSize)}.`);
            return;
        }

        setError('');
        setFiles(fileArray);
        onFilesChange?.(fileArray);
    };

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        if (event.target.files) {
            processFiles(event.target.files);
        }
    };

    const handleDrop = (event: DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        setIsDragging(false);

        if (!disabled) {
            processFiles(event.dataTransfer.files);
        }
    };

    const formatSize = (bytes: number) => {
        return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    };

    return (
        <div className={`w-full ${className}`}>
            <label
                htmlFor={inputId}
                className="mb-2 block text-sm font-medium text-(--brand-text)">
                {label}
            </label>

            <div
                onDragOver={(event) => {
                    event.preventDefault();
                    if (!disabled) setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`rounded-lg border-2 border-dashed p-6 text-center transition-colors ${isDragging
                    ? 'border-(--brand-primary) bg-(--brand-background)'
                    : 'border-(--brand-border)'
                    } ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
                onClick={() => {
                    if (!disabled) inputRef.current?.click();
                }}
            >
                <input
                    id={inputId}
                    ref={inputRef}
                    type="file"
                    accept={accept}
                    multiple={multiple}
                    disabled={disabled}
                    onChange={handleChange}
                    className="sr-only"
                />

                <p className="text-sm text-(--brand-text)">
                    Drag and drop files here or{' '}
                    <span className="font-semibold text-(--brand-primary)">
                        browse
                    </span>
                </p>

                {maxSize && (
                    <p className="mt-1 text-xs text-(--brand-text-muted)">
                        Maximum file size: {formatSize(maxSize)}
                    </p>
                )}
            </div>

            {error && (
                <p role="alert" className="mt-2 text-sm text-red-600">
                    {error}
                </p>
            )}

            {files.length > 0 && (
                <ul className="mt-3 space-y-2">
                    {files.map((file, index) => (
                        <li
                            key={`${file.name}-${index}`}
                            className="rounded-md bg-(--brand-background) px-3 py-2 text-sm text-(--brand-text)"
                        >
                            {file.name} ({formatSize(file.size)})
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
