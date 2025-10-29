import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import type { Task } from '@/types';

interface TaskCardProps {
  task: Task;
}

const priorityColors = {
  low: 'bg-blue-100 text-blue-800',
  medium: 'bg-yellow-100 text-yellow-800',
  high: 'bg-orange-100 text-orange-800',
  urgent: 'bg-red-100 text-red-800',
};

export function TaskCard({ task }: TaskCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`cursor-grab rounded-lg transition-all duration-200 active:cursor-grabbing ${
        isDragging ? 'z-50 scale-105 opacity-50' : 'hover:scale-[1.02]'
      } ${
        isDragging ? 'ring-2 ring-blue-500 ring-offset-2 ring-offset-white' : ''
      }`}
    >
      <Card
        className={`transition-all duration-200 ${
          isDragging
            ? 'shadow-2xl'
            : 'hover:shadow-md hover:ring-1 hover:ring-gray-200'
        }`}
      >
        <CardHeader className='pb-2'>
          <div className='flex items-start justify-between'>
            <h3 className='text-sm leading-tight font-medium'>{task.title}</h3>
            <Badge
              variant='secondary'
              className={priorityColors[task.priority]}
            >
              {task.priority}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className='pt-0'>
          <p className='text-muted-foreground mb-3 text-xs'>
            {task.description}
          </p>

          {task.tags.length > 0 && (
            <div className='mb-3 flex flex-wrap gap-1'>
              {task.tags.map(tag => (
                <Badge key={tag} variant='outline' className='text-xs'>
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          <div className='flex items-center justify-between'>
            <div className='text-muted-foreground text-xs'>{task.id}</div>
            {task.assignee && (
              <Avatar className='h-6 w-6'>
                <AvatarFallback className='text-xs'>
                  {task.assignee
                    .split(' ')
                    .map(n => n[0])
                    .join('')
                    .toUpperCase()}
                </AvatarFallback>
              </Avatar>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
