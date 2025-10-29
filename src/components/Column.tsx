import { useDroppable } from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TaskCard } from './TaskCard';
import { AddTaskDialog } from './AddTaskDialog';
import type { Column, Task } from '@/types';

interface ColumnComponentProps {
  column: Column;
  tasks: Task[];
}

const columnColors = {
  todo: 'border-gray-200 bg-gray-50',
  'in-progress': 'border-blue-200 bg-blue-50',
  'in-review': 'border-yellow-200 bg-yellow-50',
  done: 'border-green-200 bg-green-50',
};

export function ColumnComponent({ column, tasks }: ColumnComponentProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  const colorClass =
    columnColors[column.id as keyof typeof columnColors] ||
    'border-gray-200 bg-gray-50';

  return (
    <Card
      className={`h-fit w-96 transition-all duration-200 ${colorClass} ${
        isOver
          ? 'ring-opacity-75 scale-[1.02] shadow-lg ring-2 ring-blue-400'
          : 'hover:shadow-md'
      }`}
    >
      <CardHeader className='px-4 pb-3'>
        <CardTitle className='flex items-center justify-between text-sm font-medium'>
          {column.title}
          <span className='rounded-full bg-white px-2 py-1 text-xs text-gray-600 shadow-sm'>
            {tasks.length}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className='px-2 pt-0'>
        <div ref={setNodeRef} className='min-h-[200px] space-y-3 p-2'>
          <SortableContext
            items={tasks.map(task => task.id)}
            strategy={verticalListSortingStrategy}
          >
            {tasks.map(task => (
              <TaskCard key={task.id} task={task} />
            ))}
          </SortableContext>
          <div className='pt-2'>
            <AddTaskDialog columnId={column.id} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
