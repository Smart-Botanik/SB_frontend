import { observer } from "mobx-react-lite";
import { Navigate } from "react-router-dom";

import { useUser } from "@/core/hooks";
import { routes } from "@/core/routing/routes";

export const NavigateToDiariesPage = observer(() => {
  const { userData } = useUser();

  return userData?.id ? <Navigate to={routes.diaries()} /> : <Navigate to={routes.authRoot()} />;
});
