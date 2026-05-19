import { Button } from "@/components/ui/button";
import { Link } from "react-router";

function AddTaskButton() {
  return (
    <Button
      nativeButton={false}
      className={"min-w-25"}
      variant={"secondary"}
      render={<Link to={"/task/create"} />}
    >
      Add Task
    </Button>
  );
}

export default AddTaskButton;
