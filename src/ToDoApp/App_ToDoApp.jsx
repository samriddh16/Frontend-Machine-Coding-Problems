
import Button from "./Button.jsx";
import InputText from "./InputText.jsx";
import Todos from "./Todos.jsx";
import useHandler from "./hooks/useHandler.jsx";

window.todoId = 1000;

const FilterType = {
    DONE: 1,
    PENDING: 2,
    UNKNOWN: 3,
};

function Todo() {
    const {
        handleFilter,
        handleDone,
        handleEditSave,
        handleEditCancel,
        handleDelete,
        handleEdit,
        handleAddTodo,
        handleTodoChange,
        activeFilter,
        todoToAdd,
        todos,
    } = useHandler();

    let todoToShow = [];
    let doneTodos = [];
    let pendingTodos = [];

    todos.forEach((t) => {
        if (t.isCompleted) {
            doneTodos.push(t);
        } else {
            pendingTodos.push(t);
        }
    });

    if (activeFilter === FilterType.UNKNOWN) {
        todoToShow = [...pendingTodos, ...doneTodos];
    } else if (activeFilter === FilterType.PENDING) {
        todoToShow = [...pendingTodos];
    } else {
        todoToShow = [...doneTodos];
    }

    const filterLabel =
        activeFilter === FilterType.UNKNOWN
            ? "All Tasks"
            : activeFilter === FilterType.DONE
                ? "Completed Tasks"
                : "Pending Tasks";

    return (
        <div className="min-h-screen bg-emerald-50 px-4 py-10 sm:py-14">
            <div className="mx-auto max-w-2xl">

                {/* Header */}
                <header className="mb-10 text-center">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-600/20">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-7 w-7"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="m9 12 2 2 4-4m5-3.5A2.5 2.5 0 0 0 17.5 4h-11A2.5 2.5 0 0 0 4 6.5v11A2.5 2.5 0 0 0 6.5 20h11a2.5 2.5 0 0 0 2.5-2.5v-11Z"
                            />
                        </svg>
                    </div>

                    <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
                        Your Personal Planner
                    </p>

                    <h1 className="text-4xl font-extrabold tracking-tight text-slate-800 sm:text-5xl">
                        My Todo List
                    </h1>

                    <p className="mt-3 text-sm text-slate-500 sm:text-base">
                        Organize your day, one task at a time.
                    </p>
                </header>

                {/* Task Summary */}
                <div className="mb-6 grid grid-cols-3 gap-3">
                    <div className="rounded-2xl border border-emerald-100 bg-white p-4 text-center shadow-sm">
                        <p className="text-2xl font-bold text-slate-800">
                            {todos.length}
                        </p>
                        <p className="mt-1 text-xs font-medium text-slate-500">
                            Total
                        </p>
                    </div>

                    <div className="rounded-2xl border border-emerald-100 bg-white p-4 text-center shadow-sm">
                        <p className="text-2xl font-bold text-emerald-600">
                            {doneTodos.length}
                        </p>
                        <p className="mt-1 text-xs font-medium text-slate-500">
                            Completed
                        </p>
                    </div>

                    <div className="rounded-2xl border border-emerald-100 bg-white p-4 text-center shadow-sm">
                        <p className="text-2xl font-bold text-amber-600">
                            {pendingTodos.length}
                        </p>
                        <p className="mt-1 text-xs font-medium text-slate-500">
                            Pending
                        </p>
                    </div>
                </div>

                {/* Add Todo */}
                <div className="mb-6 rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm sm:p-6">
                    <div className="mb-4">
                        <h2 className="text-lg font-bold text-slate-800">
                            Add a new task
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            What's something you want to get done?
                        </p>
                    </div>

                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            handleAddTodo();
                        }}
                        className="flex flex-col gap-3 sm:flex-row"
                    >
                        <InputText
                            value={todoToAdd}
                            onChange={handleTodoChange}
                            className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                        />

                        <Button
                            type="submit"
                            label="Add Task +"
                            disabled={!todoToAdd.trim()}
                            className="rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                        />
                    </form>
                </div>

                {/* Todo List */}
                <div className="overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-sm">
                    <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="text-lg font-bold text-slate-800">
                                Your Tasks
                            </h2>
                            <p className="mt-1 text-xs text-slate-500">
                                Currently showing: {filterLabel}
                            </p>
                        </div>

                        <Button
                            onClick={handleFilter}
                            label="Change Filter"
                            className="self-start rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100 sm:self-auto"
                        />
                    </div>

                    <Todos
                        onEditCancel={handleEditCancel}
                        onEditSave={handleEditSave}
                        onDone={handleDone}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                        todos={todoToShow}
                    />
                </div>

                <p className="mt-6 text-center text-xs text-slate-400">
                    Small steps every day lead to big results.
                </p>
            </div>
        </div>
    );
}

export default Todo;
