import { useNavigate } from "react-router";

import { ArrowLeftIcon } from "lucide-react";

import AddTaskForm from "@/components/forms/add-task-form";
import { Button } from "@/components/ui/button";

function AddTaskPage() {
  const navigate = useNavigate();
  return (
    <section className="flex flex-col items-center justify-center gap-3 h-full max-w-3xl mx-auto">
      <Button
        className={"self-start"}
        size={"sm"}
        variant={"outline"}
        onClick={() => navigate(-1)}
      >
        <ArrowLeftIcon />
        Go Back
      </Button>
      <AddTaskForm />
    </section>
  );
}

export default AddTaskPage;
