import UpdateTaskForm from "@/components/forms/update-task-form";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon } from "lucide-react";
import { useNavigate, useParams } from "react-router";

function EditTaskPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  return (
    <section className="flex flex-col items-center justify-center gap-3 h-full max-w-3xl mx-auto">
      <Button
        className={"self-start"}
        size={"sm"}
        variant={"outline"}
        onClick={() => navigate("/tasks")}
      >
        <ArrowLeftIcon />
        Go Back
      </Button>
      <UpdateTaskForm id={id!} />
    </section>
  );
}

export default EditTaskPage;
