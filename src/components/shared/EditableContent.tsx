import React, { useState, useRef, useEffect } from 'react';
import { ImageIcon, Type, ExternalLink, Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { uploadImageApi } from '@/services/api';

interface EditableContentProps {
  id: string;
  type: 'text' | 'image' | 'textarea';
  value: string;
  editMode: boolean;
  onSave: (id: string, newValue: string) => void;
  children: React.ReactNode;
  className?: string;
  label?: string;
}

export const EditableContent: React.FC<EditableContentProps> = ({
  id,
  type,
  value,
  editMode,
  onSave,
  children,
  className = "",
  label = ""
}) => {
  const [isEditingText, setIsEditingText] = useState(false);
  const [localValue, setLocalValue] = useState(value);
  const [isUploading, setIsUploading] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  // Sync with prop when not editing
  useEffect(() => {
    if (!isEditingText) {
      setLocalValue(value);
    }
  }, [value, isEditingText]);

  if (!editMode) {
    return <>{children}</>;
  }

  const handleTextClick = () => {
    if (type === 'text' || type === 'textarea') {
      setIsEditingText(true);
    }
  };

  const handleTextSave = () => {
    const newVal = contentRef.current?.innerText || "";
    setLocalValue(newVal);
    onSave(id, newVal);
    setIsEditingText(false);
  };

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      const res = await uploadImageApi(file, 'covers');
      if (res.success && res.url) {
        onSave(id, res.url);
      }
    } catch (error) {
      console.error('Failed to upload image', error);
    } finally {
      setIsUploading(false);
      setIsEditingText(false);
    }
  };

  return (
    <span 
      className={`relative group inline-block w-full ${className} ${isEditingText ? 'ring-2 ring-teal-500 rounded-sm' : ''}`}
    >
      {/* Label Overlay */}
      <span className="absolute -top-6 right-0 bg-teal-500 text-white text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none">
        {label || id}
      </span>

      {/* Hover Overlay */}
      <span className={`absolute inset-0 bg-teal-500/10 border-2 border-dashed border-teal-500/50 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none ${isEditingText ? 'hidden' : ''}`} />

      {/* Edit Controls */}
      <span className="absolute top-2 left-2 z-20 flex gap-1 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
        {type === 'image' ? (
          <label className="p-1 px-2 bg-white dark:bg-gray-800 shadow-md rounded-md cursor-pointer flex items-center gap-1 text-xs hover:bg-gray-50">
            {isUploading ? <ExternalLink className="w-3 h-3 animate-spin" /> : <ImageIcon className="w-3 h-3" />}
            تغيير الصورة
            <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} disabled={isUploading} />
          </label>
        ) : isEditingText ? (
          <span className="flex gap-1">
            <Button size="icon" variant="ghost" className="h-6 w-6 bg-green-500 text-white hover:bg-green-600" onClick={handleTextSave}>
              <Check className="w-3 h-3" />
            </Button>
            <Button size="icon" variant="ghost" className="h-6 w-6 bg-red-500 text-white hover:bg-red-600" onClick={() => setIsEditingText(false)}>
              <X className="w-3 h-3" />
            </Button>
          </span>
        ) : (
          <Button size="sm" variant="outline" className="h-6 text-[10px] bg-white dark:bg-gray-800" onClick={handleTextClick}>
            <Type className="w-3 h-3 ml-1" /> تعديل النص
          </Button>
        )}
      </span>

      <span 
        ref={contentRef}
        contentEditable={isEditingText}
        suppressContentEditableWarning
        className={`${isEditingText ? 'outline-none cursor-text min-w-[50px] block w-full' : ''}`}
      >
        {children}
      </span>
    </span>
  );
};
