import { useState, useEffect } from 'react';
import DueDateInput from './DueDateInput';

const EditModal = ({
  task,
  setOpenEditModal,
  saveUpdatedTask,
  handleDeleteTask,
  setSelectedTask,
}) => {
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState(task.comments || []);

  const [updatedTaskText, setUpdatedTaskText] = useState(task.text);
  const [updatedCategory, setUpdatedCategory] = useState(
    task.category ? task.category : '',
  );
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [updateDueDate, setUpdateDueDate] = useState(task.dueDate || '');

  useEffect(() => {
    localStorage.setItem('comments', JSON.stringify(comments));
  }, [comments]);

  const handleAddComment = () => {
    if (comment.trim() != '') {
      const newComment = {
        id: Date.now(),
        text: comment,
        date: new Date().toLocaleString(),
      };
      setComments((prev) => [...prev, newComment]);
      setComment('');
    }
  };

  const handleDeleteComments = () => {
    localStorage.removeItem('comments');
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-100 bg-opacity-40">
      <div className="relative flex flex-col bg-neutral-100 dark:bg-neutral-900 border border-blue-500 items-center justify-center w-100 sm:w-100 md:w-120 h-135 sm:h-80 md:h-150 rounded shadow-lg">
        <button onClick={() => setOpenEditModal(false)}>
          <i className="absolute top-2 right-2 text-red-600 hover:text-red-800 bx bx-x-circle cursor-pointer"></i>
        </button>
        <h2 className="absolute top-5 sm:top-2 md:top-5 text-base sm:text-xs md:text-lg font-semibold mb-4">
          Edit Task
        </h2>
        <textarea
          value={updatedTaskText}
          onChange={(e) => setUpdatedTaskText(e.target.value)}
          className="absolute top-16 sm:top-7 md:top-18 py-2 sm:py-1 md:py-2 resize-none px-3 md:px-5 w-[85%] h-10 sm:h-7 md:h-10 text-base sm:text-xs md:text-base bg-neutral-200 dark:bg-neutral-800 rounded"
        >
          {task.text}
        </textarea>
        <div className="flex absolute top-29 sm:top-16 md:top-32 gap-3">
          <select
            value={updatedCategory}
            onChange={(e) => setUpdatedCategory(e.target.value)}
            className="flex-1 px-1 py-1 text-xs md:text-sm w-31 md:w-40 rounded border border-blue-400 bg-white dark:bg-neutral-800"
          >
            <option
              value=""
              disabled
              hidden
            >
              Update a category
            </option>
            <option value="Design">Design</option>
            <option value="Backend">Backend</option>
            <option value="Frontend">Frontend</option>
            <option value="UI-UX">UI-UX</option>
          </select>

          {/* change listName */}
          <select
            className="flex-1 z-50 px-1 py-1 text-[10px] sm:text-xs md:text-sm w-21 rounded border border-blue-400 bg-white dark:bg-neutral-800"
            name="listName"
            value={task.listName}
            onChange={(e) =>
              setSelectedTask((prev) => ({ ...prev, listName: e.target.value }))
            }
          >
            <option value="todo">To Do</option>
            <option value="inProgress">In Progress</option>
            <option value="completed">completed</option>
          </select>

          <DueDateInput
            value={updateDueDate}
            onchange={(date) => setUpdateDueDate(date)}
          />
        </div>
        <div className="absolute flex flex-col items-center justify-center text-base sm:text-sm md:text-base bottom-55 sm:bottom-32 md:bottom-60 w-[90%] h-[30%]">
          Comments
          <textarea
            className="border border-blue-400 w-[95%] h-17 sm:h-25 md:h-20 px-2 py-1 text-sm sm:text-base scrollbar-none resize-none rounded placeholder:text-xs placeholder:md:text-base"
            type="text"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault(); // stop new line when press Enter key
                handleAddComment();
              }
            }}
            placeholder="Enter your update..."
          />
          <button
            onClick={handleAddComment}
            className="px-1 mt-1 sm:mt-2 text-white rounded mb-4 sm:mb-1 md:mb-4 bg-blue-500 hover:bg-blue-800 cursor-pointer active:scale-95 transition-transform duration-300 ease-in-out"
          >
            <i className="bx bx-list-plus text-md md:text-2xl"></i>
          </button>
        </div>
        <div className="w-[85%] h-48 sm:h-20 md:h-48 bottom-12 md:bottom-15 absolute flex flex-col overflow-y-auto scrollbar-none space-y-2 py-1">
          {comments.map((c) => (
            <div
              key={c.id}
              className="flex justify-between py-2 px-2 sm:px-5 rounded bg-neutral-200 dark:bg-neutral-800 text-xs sm:text-sm"
            >
              <span
                className="truncate w-50 sm:w-60"
                title={c.text}
              >
                {c.text}
              </span>
              <span className="text-[10px] sm:text-xs text-gray-500">
                {c.date}
              </span>
            </div>
          ))}
        </div>
        <div className="flex gap-3 md:gap-5 absolute bottom-1 md:bottom-3 text-xs md:text-base">
          <button
            onClick={() => {
              saveUpdatedTask({
                ...task,
                text: updatedTaskText,
                category: updatedCategory,
                comments: comments,
                dueDate: updateDueDate,
                listName: task.listName,
              });
              setOpenEditModal(false);
            }}
            className="rounded-md shadow-2xl w-12 md:w-15 h-6 md:h-8 bg-blue-500 hover:bg-blue-800 cursor-pointer active:scale-95 transition-transform duration-300 ease-in-out"
          >
            Save
          </button>
          <button
            className="text-white bg-red-500 hover:bg-red-800 border w-12 md:w-15 h-6 md:h-8 rounded-md shadow-2xl cursor-pointer"
            onClick={(e) => {
              e.stopPropagation(); // prevent modal open
              setConfirmDelete(true);
            }}
          >
            Delete
          </button>
          {confirmDelete && (
            <div className="absolute bottom-8 md:bottom-12 flex flex-col bg-white dark:bg-neutral-800 border rounded shadow-lg p-3">
              <p className="mb-2 text-xs md:text-sm">
                {' '}
                Are your sure you want to delete this task?
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    handleDeleteTask(task.listName, task.id);
                    handleDeleteComments();
                    setOpenEditModal(false);
                  }}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-700"
                >
                  Yes, delete
                </button>
                <button
                  onClick={() => setConfirmDelete(false)}
                  className="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EditModal;
