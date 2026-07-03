import { observer } from "mobx-react-lite";
import { Navigate } from "react-router-dom";

import { useFeatureFlag, useUser } from "@/core/hooks";
import { routes } from "@/core/routing/routes";

export const NavigateToDiariesPage = observer(() => {
  const { userData } = useUser();
  const growUxEnabled = useFeatureFlag("growUxEnabled");

  if (!userData?.id) {
    return <Navigate to={routes.authRoot()} />;
  }

  return <Navigate to={growUxEnabled ? routes.metrics() : routes.diaries()} />;
});
