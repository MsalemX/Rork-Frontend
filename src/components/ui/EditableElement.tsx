import React, { useState, useRef, useEffect } from 'react';
import { useThemeEditor } from '@/contexts/ThemeEditorContext';
import { cn } from '@/lib/utils';
import { Pencil, Check, X, Image as ImageIcon, Link as LinkIcon } from 'lucide-react';
import { Button } from './button';
import { Input } from './input';

interface EditableElementProps {
  id: string;
  type?: 'text' | 'image' | 'button';
  value: string;
  children?: React.ReactNode;
  className?: string;
  onSave?: (newValue: string) => void;
}

export const EditableElement: React.FC<EditableElementProps> = ({
  id,
  type = 'text',
  value,
  children,
  className,
  onSave,
}) => {
  const { isEditing, updateSetting, themeSettings } = useThemeEditor();
  const [isLocalEditing, setIsLocalEditing] = useState(false);
  const [localValue, setLocalValue] = useState(value);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Sync with theme settings if available
  const currentValue = id.split('.').reduce((obj, key) => obj?.[key], themeSettings) || value;

  useEffect(() => {
    setLocalValue(currentValue);
  }, [currentValue]);

  const handleSave = () => {
    updateSetting(id, localValue);
    if (onSave) onSave(localValue);
    setIsLocalEditing(false);
  };

  const handleCancel = () => {
    setLocalValue(currentValue);
    setIsLocalEditing(false);
  };

  if (!isEditing) {
    if (type === 'image') {
      return <img src={currentValue} className={className} alt="" />;
    }
    return <span className={cn("inline-block", className)}>{children || currentValue}</span>;
  }

  return (
    <span
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        'relative group transition-all duration-200 inline-block',
        isHovered && !isLocalEditing && 'ring-2 ring-[#0d9488] ring-offset-2 rounded-sm cursor-pointer',
        isLocalEditing && 'ring-2 ring-blue-500 ring-offset-2 rounded-sm bg-white z-50',
        className
      )}
      onClick={(e) => {
        if (!isLocalEditing) {
          e.stopPropagation();
          setIsLocalEditing(true);
        }
      }}
    >
      {/* Edit Overlay for Images */}
      {type === 'image' && !isLocalEditing && (
        <span className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-sm">
          <ImageIcon className="w-8 h-8 text-white" />
        </span>
      )}

      {/* Actual Content / Editor */}
      {isLocalEditing ? (
        <span className="flex flex-col gap-2 p-2 w-full min-w-[200px]">
          {type === 'image' || type === 'button' ? (
            <span className="space-y-2 block">
               <label className="text-xs text-gray-500 block">
                {type === 'image' ? 'رابط الصورة' : 'رابط الزر / النص'}
               </label>
               <Input 
                value={localValue}
                onChange={(e) => setLocalValue(e.target.value)}
                autoFocus
                dir="ltr"
                className="text-sm"
              />
            </span>
          ) : (
            <textarea
              value={localValue}
              onChange={(e) => setLocalValue(e.target.value)}
              autoFocus
              className="w-full bg-transparent border-none focus:ring-0 resize-none text-right font-inherit block"
              rows={Math.max(1, localValue.split('\n').length)}
            />
          )}
          <span className="flex justify-end gap-1">
            <Button size="sm" variant="ghost" onClick={(e) => { e.stopPropagation(); handleCancel(); }} className="h-7 w-7 p-0">
              <X className="w-4 h-4 text-red-500" />
            </Button>
            <Button size="sm" variant="ghost" onClick={(e) => { e.stopPropagation(); handleSave(); }} className="h-7 w-7 p-0">
              <Check className="w-4 h-4 text-green-500" />
            </Button>
          </span>
        </span>
      ) : (
        <>
          {type === 'image' ? (
            <img src={currentValue} className="w-full h-full object-cover rounded-sm" alt="" />
          ) : (
            children || currentValue
          )}
          
          {/* Tooltip-style Edit Icon */}
          {!isLocalEditing && isHovered && (
            <span className="absolute -top-8 right-0 bg-[#0d9488] text-white p-1 rounded shadow-lg text-[10px] flex items-center gap-1 z-50">
              <Pencil className="w-3 h-3" />
              <span>تعديل</span>
            </span>
          )}
        </>
      )}
    </span>
  );
};
