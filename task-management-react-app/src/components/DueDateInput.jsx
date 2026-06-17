import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const DueDateInput = ({ value, onchange }) => {
  return (
    <DatePicker
      selected={value}
      onChange={onchange}
      placeholderText="Due date"
      dateFormat="dd/MMM/yy"
      isClearable
      className="flex-1 px-1 py-1 w-25 text-xs md:text-sm rounded border border-blue-400 
                 bg-white dark:bg-neutral-800 
                 text-neutral-900 dark:text-neutral-100 
                 focus:outline-none focus:ring-1 focus:ring-blue-400"
    />
  );
};

export default DueDateInput;
