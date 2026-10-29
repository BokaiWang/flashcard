import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import HomePage from "./pages/HomePage";
import LearningPage from "./pages/LearningPage";
import TestResultPage from "./pages/TestResultPage";
import { removeRoutePrefixForwardSlash } from "./helpers";
import { routes } from "./routes.constants";
import LearningResultPage from "./pages/LearningResultPage";
import MainLayout from "./layouts/MainLayout";
import { useEffect } from "react";
import useThemeMode from "./store/themeModeStore";
import LandingPage from "./pages/LandingPage";
import AuthLayout from "./layouts/AuthLayout";
import SignUpPage from "./pages/SignUpPage";
import SignInPage from "./pages/SignInPage";
import StudyPage from "./pages/StudyPage";
import ProgressPage from "./pages/ProgressPage";
import DecksPage from "./pages/DecksPage";
import CardsPage from "./pages/CardsPage";
import StudySessionPage from "./pages/StudySessionPage";

const queryClient = new QueryClient();

function App() {
  const theme = useThemeMode((state) => state.theme);
  useEffect(() => {
    if (theme === "DARK") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route index element={<LandingPage />} />
          <Route element={<AuthLayout />}>
            <Route path={"/sign-up"} element={<SignUpPage />} />
            <Route path={"/sign-in"} element={<SignInPage />} />
          </Route>
          <Route element={<MainLayout />}>
            {/* <Route
              index
              element={
                <Navigate
                  to={removeRoutePrefixForwardSlash(Router.homePage)}
                  replace
                />
              }
            /> */}
            <Route
              path={removeRoutePrefixForwardSlash(routes.homePage)}
              element={<HomePage />}
            />
            <Route
              path={removeRoutePrefixForwardSlash(routes.studyPage)}
              element={<StudyPage />}
            />
            <Route
              path={removeRoutePrefixForwardSlash(
                `${routes.studyPage}/session`,
              )}
              element={<StudySessionPage />}
            />
            <Route
              path={removeRoutePrefixForwardSlash(routes.progressPage)}
              element={<ProgressPage />}
            />
            <Route
              path={removeRoutePrefixForwardSlash(routes.decksPage)}
              element={<DecksPage />}
            />
            <Route
              path={removeRoutePrefixForwardSlash(routes.cardsPage)}
              element={<CardsPage />}
            />
            <Route
              path={removeRoutePrefixForwardSlash(routes.learningPage)}
              element={<LearningPage />}
            />
            <Route
              path={removeRoutePrefixForwardSlash(routes.learningResultPage)}
              element={<LearningResultPage />}
            />
            <Route
              path={removeRoutePrefixForwardSlash(routes.testResultPage)}
              element={<TestResultPage />}
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
