
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { FileUpload } from './file-upload';

describe('FileUpload', () => {
    it('renders the default label', () => {
        render(<FileUpload />);
        expect(screen.getByText('Upload files')).toBeInTheDocument();
    });

    it('renders a custom label', () => {
        render(<FileUpload label="Profile picture" />);
        expect(screen.getByText('Profile picture')).toBeInTheDocument();
    });

    it('renders the file input', () => {
        render(<FileUpload />);
        expect(document.querySelector('input[type="file"]')).toBeInTheDocument();
    });

    it('supports accepted file types', () => {
        render(<FileUpload accept="image/*" />);
        expect(document.querySelector('input[type="file"]')).toHaveAttribute(
            'accept',
            'image/*'
        );
    });

    it('supports multiple file selection', () => {
        render(<FileUpload multiple />);
        expect(document.querySelector('input[type="file"]')).toHaveAttribute(
            'multiple'
        );
    });

    it('disables the file input when disabled', () => {
        render(<FileUpload disabled />);
        expect(document.querySelector('input[type="file"]')).toBeDisabled();
    });

    it('displays selected file names', async () => {
        const user = userEvent.setup();

        render(<FileUpload />);

        const file = new File(['hello'], 'hello.txt', {
            type: 'text/plain',
        });

        const input = screen.getByLabelText('Upload files');

        await user.upload(input, file);

        expect(screen.getByText(/hello\.txt/)).toBeInTheDocument();
    });

    it('calls onFilesChange when files are selected', async () => {
        const user = userEvent.setup();
        const onFilesChange = vi.fn();

        render(<FileUpload onFilesChange={onFilesChange} />);

        const file = new File(['hello'], 'hello.txt', {
            type: 'text/plain',
        });

        await user.upload(screen.getByLabelText('Upload files'), file);

        expect(onFilesChange).toHaveBeenCalledWith([file]);
    });

    // it('rejects multiple files when multiple is false', async () => {
    //     const user = userEvent.setup();

    //     render(<FileUpload />);

    //     const files = [
    //         new File(['one'], 'one.txt'),
    //         new File(['two'], 'two.txt'),
    //     ];

    //     await user.upload(screen.getByLabelText('Upload files'), files);

    //     expect(screen.getByRole('alert')).toHaveTextContent(
    //         'Please select only one file.'
    //     );
    // });
    it('rejects multiple files when multiple is false', () => {
        render(<FileUpload />);

        const files = [
            new File(['one'], 'one.txt'),
            new File(['two'], 'two.txt'),
        ];

        const dropZone = screen.getByText(/Drag and drop files here/).parentElement;

        if (!dropZone) {
            throw new Error('File upload drop zone not found');
        }

        fireEvent.drop(dropZone, {
            dataTransfer: {
                files,
            },
        });

        expect(screen.getByRole('alert')).toHaveTextContent(
            'Please select only one file.'
        );
    });

    it('rejects files exceeding maxSize', async () => {
        const user = userEvent.setup();

        render(<FileUpload maxSize={5} />);

        const file = new File(['this is larger than five bytes'], 'large.txt');

        await user.upload(screen.getByLabelText('Upload files'), file);

        expect(screen.getByRole('alert')).toHaveTextContent(
            'Each file must be smaller than'
        );
    });

    it('displays the maximum file size', () => {
        render(<FileUpload maxSize={1024 * 1024} />);

        expect(screen.getByText('Maximum file size: 1.00 MB')).toBeInTheDocument();
    });

    it('supports custom className', () => {
        const { container } = render(<FileUpload className="custom-upload" />);

        expect(container.firstChild).toHaveClass('custom-upload');
    });

    it('handles drag and drop', () => {
        const onFilesChange = vi.fn();

        render(<FileUpload onFilesChange={onFilesChange} />);

        const file = new File(['hello'], 'dropped.txt');

        const dropZone = screen.getByText(/Drag and drop files here/).parentElement!;

        if (!dropZone) {
            throw new Error('File upload drop zone not found');
        }

        fireEvent.drop(dropZone, {
            dataTransfer: {
                files: [file],
            },
        });

        expect(onFilesChange).toHaveBeenCalledWith([file]);
    });
});
