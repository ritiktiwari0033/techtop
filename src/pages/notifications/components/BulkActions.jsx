import React from 'react';
import { Check, Trash2, Square, CheckSquare } from 'lucide-react';

const BulkActions = ({
  selectedCount,
  totalCount,
  onSelectAll,
  onDeselectAll,
  onMarkAsRead,
  onDelete
}) => {
  const isAllSelected = selectedCount === totalCount;

  return (
    <div className="flex items-center justify-between p-4 bg-primary/10 border border-primary/20 rounded-lg mb-4">
      <div className="flex items-center space-x-4">
        <button
          onClick={isAllSelected ? onDeselectAll : onSelectAll}
          className="flex items-center space-x-2 text-sm text-primary hover:text-primary/80 transition-colors"
        >
          {isAllSelected ? (
            <CheckSquare className="h-4 w-4" />
          ) : (
            <Square className="h-4 w-4" />
          )}
          <span>
            {isAllSelected ? 'Deselect all' : `Select all (${totalCount})`}
          </span>
        </button>
        
        <span className="text-sm text-muted-foreground">
          {selectedCount} notification{selectedCount !== 1 ? 's' : ''} selected
        </span>
      </div>

      <div className="flex items-center space-x-2">
        <button
          onClick={onMarkAsRead}
          className="flex items-center space-x-2 px-3 py-1.5 text-sm bg-background border border-border rounded-md hover:bg-muted transition-colors"
        >
          <Check className="h-4 w-4" />
          <span>Mark as read</span>
        </button>
        
        <button
          onClick={onDelete}
          className="flex items-center space-x-2 px-3 py-1.5 text-sm bg-destructive text-destructive-foreground rounded-md hover:bg-destructive/90 transition-colors"
        >
          <Trash2 className="h-4 w-4" />
          <span>Delete</span>
        </button>
      </div>
    </div>
  );
};

export default BulkActions;