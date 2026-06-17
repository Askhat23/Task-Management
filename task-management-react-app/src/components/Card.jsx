import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { format } from 'date-fns';

const Card = ({ task, listName, setOpenEditModal, setSelectedTask }) => {
  const isCompleted = listName === 'completed';
  const today = new Date();
  const oneWeekLater = new Date();
  oneWeekLater.setDate(today.getDate() + 7);
  const dueDate = task.dueDate ? new Date(task.dueDate) : null;
  const isOverdue = dueDate && dueDate < today;
  const isDueSoon = dueDate && dueDate >= today && dueDate <= oneWeekLater;

  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: task.id, data: { listName: task.listName } });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      className={`gap-3 flex items-center justify-center shadow-md w-[95%] rounded mb-3 ${isCompleted ? '' : isOverdue ? 'border border-red-500' : isDueSoon ? 'border border-yellow-500' : ''}`}
    >
      {/* Task text */}
      <span
        onClick={() => {
          setSelectedTask(task);
          setOpenEditModal(true);
        }}
        className={`text-sm sm:text-xs cursor-pointer w-full pl-2 font-semibold truncate ${
          isCompleted ? 'text-gray-500' : ''
        }`}
        title={task.text}
      >
        {task.text}
      </span>

      {/* Actions */}
      <div
        {...listeners} // ✅ attach drag listeners only here
        className="cursor-move flex flex-col w-17 h-12 sm:h-8 md:h-12 items-center justify-center"
      >
        <div className="text-green-600 text-xs sm:text-[10px] md:text-xs">
          {task.category}
        </div>
        <div
          className={`text-xs sm:text-[10px] md:text-xs ${isCompleted ? 'text-gray-500' : isOverdue ? 'text-red-600' : isDueSoon ? 'text-yellow-600' : 'text-gray-500'}`}
        >
          {task.dueDate ? format(new Date(task.dueDate), 'MMM d') : ''}
        </div>
      </div>
    </div>
  );
};

export default Card;
