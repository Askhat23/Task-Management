import { useDroppable } from '@dnd-kit/core';
import Card from '../components/Card';

const List = ({
  tasks,
  title,
  color,
  setOpenEditModal,
  setSelectedTask,
  handleSaveUpdatedTask,
  handleFilterTasks,
  handleFilterCategory,
  listName,
  newTask,
  setNewTask,
  handleAddTask,
}) => {
  const { setNodeRef } = useDroppable({
    id: listName,
    data: { listName },
  });

  return (
    <div
      ref={setNodeRef}
      className="flex flex-col pb-2 w-90 sm:w-52 md:w-85 lg:w-75 xl:w-90 h-140 sm:h-75 md:h-120 lg:h-140 shadow-md bg-neutral-50 dark:bg-neutral-900 dark:text-neutral-100 transition-colors duration-300 rounded-xl"
    >
      <h2
        className={`w-full sm:h-8 md:h-13 py-3 flex items-center justify-center font-semibold text-neutral-100 text-base sm:text-xs md:text-lg rounded-t-lg ${color}`}
      >
        {title}
      </h2>
      <div className="flex flex-col overflow-y-auto scrollbar-none py-5 sm:py-2 md:py-5 items-center">
        {tasks.map((task) => (
          <Card
            key={task.id}
            task={{ ...task, listName }}
            listName={listName}
            setOpenEditModal={setOpenEditModal}
            setSelectedTask={setSelectedTask}
            handleSaveUpdatedTask={handleSaveUpdatedTask}
            filteredTasks={handleFilterTasks}
            filteredCategory={handleFilterCategory}
          />
        ))}
      </div>
      <div className="flex items-center justify-center gap-3 w-full">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAddTask(listName)}
          placeholder="Enter a new task..."
          className="flex w-[75%] px-3 sm:px-1 md:px-3 py-2 sm:py-0 md:py-2 placeholder:text-base placeholder:sm:text-xs placeholder:md:text-base rounded border border-neutral-300 dark:border-neutral-100 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-1 focus:ring-blue-400"
        />

        <button
          onClick={() => handleAddTask(listName)}
          className="bg-blue-500 text-white px-2 sm:px-1 md:px-2 py-1 sm:py-0 md:py-1 rounded cursor-pointer active:scale-95"
        >
          <i className="bx bx-list-plus text-2xl sm:text-base md:text-2xl"></i>
        </button>
      </div>
    </div>
  );
};

export default List;
