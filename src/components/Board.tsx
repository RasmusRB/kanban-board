import {
  DndContext,
  type DragEndEvent,
  type DragOverEvent,
  DragOverlay,
  type DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { useState } from 'react';
import { ColumnComponent } from './Column';
import { TaskCard } from './TaskCard';
import { useAppDispatch, useAppSelector } from '@/hooks/redux';
import { moveTask, reorderTask } from '@/store/boardSlice';
import type { Task } from '@/types';

export function Board() {
  const dispatch = useAppDispatch();
  const { tasks, columns, columnOrder } = useAppSelector(state => state.board);
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const task = tasks[active.id as string];
    setActiveTask(task);
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;

    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    // Find the columns
    const activeColumn = findColumnByTaskId(activeId);
    const overColumn = findColumnByTaskId(overId) || findColumn(overId);

    if (!activeColumn || !overColumn) return;
    if (activeColumn.id === overColumn.id) return;

    // Move task to different column
    const overIndex = overColumn.taskIds.indexOf(overId);

    let newIndex;
    if (overId in columns) {
      // Dropping over a column
      newIndex = overColumn.taskIds.length;
    } else {
      // Dropping over a task
      newIndex = overIndex;
    }

    dispatch(
      moveTask({
        taskId: activeId,
        sourceColumnId: activeColumn.id,
        destinationColumnId: overColumn.id,
        destinationIndex: newIndex,
      })
    );
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveTask(null);

    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    // Find the columns
    const activeColumn = findColumnByTaskId(activeId);
    const overColumn = findColumnByTaskId(overId) || findColumn(overId);

    if (!activeColumn || !overColumn) return;

    if (activeColumn.id === overColumn.id) {
      // Reordering within the same column
      const oldIndex = activeColumn.taskIds.indexOf(activeId);
      const newIndex = activeColumn.taskIds.indexOf(overId);

      if (oldIndex !== newIndex) {
        dispatch(
          reorderTask({
            columnId: activeColumn.id,
            sourceIndex: oldIndex,
            destinationIndex: newIndex,
          })
        );
      }
    }
  };

  const findColumn = (columnId: string) => {
    return columns[columnId];
  };

  const findColumnByTaskId = (taskId: string) => {
    return Object.values(columns).find(column =>
      column.taskIds.includes(taskId)
    );
  };

  return (
    <div className='min-h-screen bg-linear-to-br from-slate-50 to-slate-100 px-8 py-8'>
      <div className='mx-auto max-w-7xl'>
        <div className='mb-20 px-4 text-center'>
          <h1 className='mb-3 text-4xl font-bold text-gray-900'>
            Project Board
          </h1>
          <p className='text-lg text-gray-600'>
            Manage your tasks with drag and drop
          </p>
        </div>

        <DndContext
          sensors={sensors}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <div className='flex justify-center gap-8 overflow-x-auto px-4 pb-8'>
            {columnOrder.map(columnId => {
              const column = columns[columnId];
              const columnTasks = column.taskIds.map(taskId => tasks[taskId]);

              return (
                <ColumnComponent
                  key={column.id}
                  column={column}
                  tasks={columnTasks}
                />
              );
            })}
          </div>

          <DragOverlay>
            {activeTask ? <TaskCard task={activeTask} /> : null}
          </DragOverlay>
        </DndContext>
      </div>
    </div>
  );
}
