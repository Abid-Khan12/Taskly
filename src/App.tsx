import { Route, Routes } from "react-router";

import DashboardLayout from "@/layouts/dashboard-layout";

import DashboardPage from "@/pages/dashboard-page";
import TasksPage from "@/pages/task-page";
import AddTaskPage from "@/pages/add-task-page";
import EditTaskPage from "@/pages/edit-task-page";

function App() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/tasks" element={<TasksPage />} />
        <Route path="/task/create" element={<AddTaskPage />} />
        <Route path="/task/:id" element={<EditTaskPage />} />
      </Route>
    </Routes>
  );
}

export default App;
