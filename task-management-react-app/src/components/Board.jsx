import {
  DndContext,
  closestCenter,
  useSensor,
  useSensors,
  PointerSensor,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable';
import { useEffect, useState } from 'react';
import List from '../components/List';
import EditModal from '../components/EditModal';

const Board = ({ searchText, selectedCategory }) => {
  const [newTask, setNewTask] = useState({
    todo: '',
    inProgress: '',
    completed: '',
  });
  const [openEditModal, setOpenEditModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem('tasks');
      return saved
        ? JSON.parse(saved)
        : { todo: [], inProgress: [], completed: [] };
    } catch {
      return { todo: [], inProgress: [], completed: [] };
    }
  });

  const totalTasks =
    (tasks.todo?.length || 0) +
    (tasks.inProgress?.length || 0) +
    (tasks.completed?.length || 0);
  const todoCount = tasks.todo?.length || 0;
  const inProgressCount = tasks.inProgress?.length || 0;
  const completedCount = tasks.completed?.length || 0;

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (targetList) => {
    const text = newTask[targetList];
    if (text.trim() !== '') {
      const newTaskObj = {
        id: Date.now(),
        text,
        completed: false,
        listName: targetList, // must match state keys
        comments: [],
        dueDate: null,
      };

      setTasks((prev) => ({
        ...prev,
        [targetList]: [...prev[targetList], newTaskObj],
      }));

      setNewTask((prev) => ({ ...prev, [targetList]: '' }));
    }
  };

  const handleDeleteTask = (listName, id) => {
    setTasks((prev) => ({
      ...prev,
      [listName]: prev[listName].filter((task) => task.id !== id),
    }));
    localStorage.removeItem('task');
    setOpenEditModal(false);
  };

  const handleSaveUpdatedTask = (updatedTask) => {
    setTasks((prev) => {
      const newTasks = { ...prev };

      // Remove from all lists
      for (const list in newTasks) {
        newTasks[list] = newTasks[list].filter((t) => t.id !== updatedTask.id);
      }

      // Add to the new list
      newTasks[updatedTask.listName] = [
        ...newTasks[updatedTask.listName],
        updatedTask,
      ];

      localStorage.setItem('tasks', JSON.stringify(newTasks));
      return newTasks;
    });
  };

  const handleFilterTasks = (listName) =>
    tasks[listName].filter((task) =>
      task.text.toLowerCase().includes(searchText.toLowerCase()),
    );

  const handleFilterCategory = (listName) => {
    return tasks[listName].filter((task) => {
      const matchesCategory =
        selectedCategory === 'ALL' || task.category === selectedCategory;
      return matchesCategory;
    });
  };

  // unified filter
  const getFilteredTasks = (listName) => {
    return tasks[listName].filter((task) => {
      const matchesText = task.text
        .toLowerCase()
        .includes(searchText.toLowerCase());

      const matchesCategory =
        selectedCategory === 'ALL' || task.category === selectedCategory;

      return matchesText && matchesCategory;
    });
  };

  // Drag and Drop
  const sensors = useSensors(useSensor(PointerSensor));

  const handleDragEnd = ({ active, over }) => {
    if (!over) return;

    const fromList = active.data.current.listName;
    const toList = over.data.current.listName;

    if (!fromList || !toList) return;

    if (fromList === toList) {
      const oldIndex = tasks[fromList].findIndex((t) => t.id === active.id);
      const newIndex = tasks[toList].findIndex((t) => t.id === over.id);

      setTasks((prev) => ({
        ...prev,
        [fromList]: arrayMove(prev[fromList], oldIndex, newIndex),
      }));
    } else {
      const taskToMove = tasks[fromList].find((t) => t.id === active.id);

      setTasks((prev) => ({
        ...prev,
        [fromList]: prev[fromList].filter((t) => t.id !== active.id),
        [toList]: [...prev[toList], { ...taskToMove, listName: toList }],
      }));
    }
  };

  return (
    <div className="h-screen overflow-y-auto scrollbar-none py-25 sm:py-13 md:py-25 lg:py-15 lg:mt-10 xl:mt-7">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <div className="md:overflow-auto md:scrollbar-none flex flex-col sm:flex sm:flex-row md:grid md:grid-cols-2 lg:flex lg:flex-row justify-center items-center rounded-xl min-h-screen sm:min-h-0 md:h-full lg:h-140 gap-5 sm:gap-3 md:gap-5 xl:gap-7">
          <SortableContext
            id="todo"
            items={tasks.todo.map((t) => t.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="flex items-center justify-end">
              <List
                title={
                  <span className="flex items-center justify-center gap-2">
                    <i className="bx bx-plus-circle"></i>To Do
                  </span>
                }
                listName="todo"
                color="bg-blue-400"
                tasks={getFilteredTasks('todo')}
                setOpenEditModal={setOpenEditModal}
                setSelectedTask={setSelectedTask}
                handleSaveUpdatedTask={handleSaveUpdatedTask}
                filteredTasks={handleFilterTasks}
                filteredCategory={handleFilterCategory}
                newTask={newTask.todo}
                setNewTask={(val) =>
                  setNewTask((prev) => ({ ...prev, todo: val }))
                }
                handleAddTask={handleAddTask}
              />
            </div>
          </SortableContext>

          <SortableContext
            id="inProgress"
            items={tasks.inProgress.map((t) => t.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="flex items-center justify-start">
              <List
                title={
                  <span className="flex items-center gap-2">
                    <i className="bx bx-loader text-xl" /> In Progress
                  </span>
                }
                listName="inProgress"
                color="bg-orange-400"
                tasks={getFilteredTasks('inProgress')}
                setOpenEditModal={setOpenEditModal}
                setSelectedTask={setSelectedTask}
                handleSaveUpdatedTask={handleSaveUpdatedTask}
                filteredTasks={handleFilterTasks}
                filteredCategory={handleFilterCategory}
                newTask={newTask.inProgress}
                setNewTask={(val) =>
                  setNewTask((prev) => ({ ...prev, inProgress: val }))
                }
                handleAddTask={handleAddTask}
              />
            </div>
          </SortableContext>

          <SortableContext
            id="completed"
            items={tasks.completed.map((t) => t.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="flex items-center justify-end">
              <List
                title={
                  <span className="flex items-center gap-2">
                    <i className="bx bx-check-circle text-xl"></i>Completed
                  </span>
                }
                listName="completed"
                color="bg-green-400"
                tasks={getFilteredTasks('completed')}
                setOpenEditModal={setOpenEditModal}
                setSelectedTask={setSelectedTask}
                handleSaveUpdatedTask={handleSaveUpdatedTask}
                filteredTasks={handleFilterTasks}
                filteredCategory={handleFilterCategory}
                newTask={newTask.completed}
                setNewTask={(val) =>
                  setNewTask((prev) => ({ ...prev, completed: val }))
                }
                handleAddTask={handleAddTask}
              />
            </div>
          </SortableContext>

          <div className="flex md:flex-col items-center lg:flex-row absolute bottom-5 sm:bottom-2 md:static lg:absolute lg:bottom-5 text-xl sm:text-base md:text-xl lg:text-3xl shadow-md md:shadow-none lg:shadow-md w-85 sm:w-60 md:w-85 lg:w-100 h-15 sm:h-8 md:h-110 lg:h-15 gap-5 sm:gap-3 md:gap-5 px-2 sm:px-1 py-3 sm:py-1 rounded bg-neutral-100 md:bg-neutral-200 lg:bg-neutral-100 dark:bg-neutral-900/90 md:dark:bg-neutral-950">
            <div className="flex-1 flex items-center justify-center font-semibold bg-blue-400 h-8 sm:h-6 md:h-8 lg:h-12 w-20 sm:w-15 md:w-full lg:w-25 rounded md:rounded-xl lg:rounded shadow-md">
              {todoCount}
            </div>
            <div className="flex-1 flex items-center justify-center font-semibold bg-orange-400 h-8 sm:h-6 md:h-8 lg:h-12 w-20 sm:w-15 md:w-full lg:w-25 rounded md:rounded-xl lg:rounded shadow-md">
              {inProgressCount}
            </div>
            <div className="flex-1 flex items-center justify-center font-semibold bg-green-400 h-8 sm:h-6 md:h-8 lg:h-12 w-20 sm:w-15 md:w-full lg:w-25 rounded md:rounded-xl lg:rounded shadow-md">
              {completedCount}
            </div>
            <div className="flex-1 flex gap-1 items-center justify-center font-semibold bg-neutral-100 dark:bg-neutral-800 w-23 h-8 lg:h-12 md:w-full lg:w-25 rounded md:rounded-xl lg:rounded shadow-md">
              {totalTasks}
              <span className="text-base lg:text-xl">total</span>
            </div>
          </div>
        </div>
      </DndContext>

      {openEditModal && (
        <EditModal
          task={selectedTask}
          setOpenEditModal={setOpenEditModal}
          saveUpdatedTask={handleSaveUpdatedTask}
          handleDeleteTask={handleDeleteTask}
          setSelectedTask={setSelectedTask}
        />
      )}
    </div>
  );
};

export default Board;
