
import Button from "./Button.jsx";
import { useRef } from "react";

function Todos({
                   todos = [],
                   onDelete,
                   onDone,
                   onEdit,
                   onEditCancel,
                   onEditSave,
               }) {
    if (todos.length === 0) {
        return (
            <div className="px-5 py-14 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-7 w-7"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="1.7"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                        />
                    </svg>
                </div>

                <h3 className="font-semibold text-slate-700">
                    Nothing to show here
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                    Add a task or try changing your filter.
                </p>
            </div>
        );
    }

    return (
        <div className="divide-y divide-slate-100 p-3 sm:p-4">
            {todos.map((data, index) => (
                <TodoItem
                    key={data.id}
                    index={index}
                    data={data}
                    onEdit={onEdit}
                    onDone={onDone}
                    onDelete={onDelete}
                    onEditCancel={onEditCancel}
                    onEditSave={onEditSave}
                />
            ))}
        </div>
    );
}

export default Todos;

function TodoItem({
                      data,
                      onDone,
                      index,
                      onDelete,
                      onEdit,
                      onEditSave,
                      onEditCancel,
                  }) {
    const inputRef = useRef(null);

    function handleEdit(id) {
        return () => {
            onEdit(id);
        };
    }

    function handleDelete(id) {
        return () => {
            onDelete(id);
        };
    }

    function handleEditCancel(id) {
        return () => {
            onEditCancel(id);
        };
    }

    function handleDone(id) {
        return () => {
            onDone(id);
        };
    }

    function handleSaveEdit(id) {
        return () => {
            const value = inputRef.current.value;

            onEditSave(id, value);
            inputRef.current.value = "";
        };
    }

    if (data.isEditMode) {
        return (
            <div className="flex flex-col gap-3 rounded-xl bg-emerald-50/70 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                    Editing task
                </p>

                <input
                    ref={inputRef}
                    type="text"
                    defaultValue={data.todo}
                    className="w-full rounded-lg border border-emerald-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
                    autoFocus
                />

                <div className="flex gap-2">
                    <Button
                        onClick={handleSaveEdit(data.id)}
                        label="Save Changes"
                        className="rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                    />

                    <Button
                        onClick={handleEditCancel(data.id)}
                        label="Cancel"
                        className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                    />
                </div>
            </div>
        );
    }

    return (
        <div
            data-completed-todo={data.isCompleted}
            className="group flex flex-col gap-4 rounded-xl px-3 py-4 transition-colors hover:bg-emerald-50/50 sm:flex-row sm:items-center sm:justify-between sm:px-4"
        >
            <div className="flex min-w-0 items-start gap-3">
                <div
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                        data.isCompleted
                            ? "bg-emerald-600 text-white"
                            : "border-2 border-slate-300 text-transparent"
                    }`}
                >
                    {data.isCompleted && (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="3"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="m5 12 4 4L19 6"
                            />
                        </svg>
                    )}
                </div>

                <div className="min-w-0 flex-1">
                    <p
                        className={`break-words text-sm font-medium ${
                            data.isCompleted
                                ? "text-slate-400 line-through"
                                : "text-slate-700"
                        }`}
                    >
                        {data.todo}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                        Task {index + 1} · {data.isCompleted ? "Completed" : "In progress"}
                    </p>
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
                {!data.isCompleted && (
                    <>
                        <Button
                            onClick={handleEdit(data.id)}
                            label="Edit"
                            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
                        />

                        <Button
                            onClick={handleDone(data.id)}
                            label="Done"
                            className="rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                        />
                    </>
                )}

                <Button
                    onClick={handleDelete(data.id)}
                    label="Delete"
                    className="rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-100"
                />
            </div>
        </div>
    );
}
