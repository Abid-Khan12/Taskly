import { useUserStore } from "@/store/user-store";

function useGreeting(): string {
  const name = useUserStore((s) => s.user.name);
  const hour = new Date().getHours();

  let timeOfDay: string;

  if (hour >= 5 && hour < 12) {
    timeOfDay = "Good Morning";
  } else if (hour >= 12 && hour < 17) {
    timeOfDay = "Good Afternoon";
  } else if (hour >= 17 && hour < 21) {
    timeOfDay = "Good Evening";
  } else {
    timeOfDay = "Hello";
  }

  return `${timeOfDay}, ${name}`;
}

export default useGreeting;
