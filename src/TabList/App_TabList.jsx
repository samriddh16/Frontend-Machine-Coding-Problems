import TabList from "./TabList.jsx";

function AppTabList() {
    const tabList = [
        {
            id: "a",
            label: "Component A",
            Component: ComponentA,
        },
        {
            id: "b",
            label: "Component B",
            Component: ComponentB,
        },
        {
            id: "c",
            label: "Component C",
            Component: ComponentC,
        },
        {
            id: "d",
            label: "Component D",
            Component: ComponentD,
        },
    ];

    return (
        <main className="min-h-screen bg-slate-100 px-4 py-12 sm:px-8">
            <div className="mx-auto max-w-3xl">
                <div className="mb-8 text-center">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
                        React Machine Coding
                    </p>

                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                        Tab List Component
                    </h1>

                    <p className="mt-3 text-slate-500">
                        Explore different components using interactive tabs.
                    </p>
                </div>

                <TabList tabs={tabList} />
            </div>
        </main>
    );
}

function ComponentA() {
    return <h2 className="text-2xl font-bold text-slate-800">Component A</h2>;
}

function ComponentB() {
    return <h2 className="text-2xl font-bold text-slate-800">Component B</h2>;
}

function ComponentC() {
    return <h2 className="text-2xl font-bold text-slate-800">Component C</h2>;
}

function ComponentD() {
    return <h2 className="text-2xl font-bold text-slate-800">Component D</h2>;
}

export default AppTabList;
