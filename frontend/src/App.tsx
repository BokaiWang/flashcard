import { BrowserRouter, Routes, Route } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import HomePage from "./pages/HomePage";
import { removeRoutePrefixForwardSlash } from "./helpers";
import { routes } from "./routes.constants";
import MainLayout from "./layouts/MainLayout";
import { useEffect } from "react";
import useThemeMode from "./store/themeModeStore";
import LandingPage from "./pages/LandingPage";
import AuthLayout from "./layouts/AuthLayout";
import SignUpPage from "./pages/SignUpPage";
import SignInPage from "./pages/SignInPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import VerifyEmailPage from "./pages/VerifyEmailPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import StudyPage from "./pages/StudyPage";
import ProgressPage from "./pages/ProgressPage";
import DecksPage from "./pages/DecksPage";
import DeckDetailsPage from "./pages/DeckDetailsPage";
import CardsPage from "./pages/CardsPage";
import StudySessionPage from "./pages/StudySessionPage";
import StudyResultsPage from "./pages/StudyResultsPage";
import AccountSettingsPage from "./pages/AccountSettingsPage";
import InstallAppToast from "./components/common/InstallAppToast";
import useInstallPrompt from "./hooks/useInstallPrompt";
import { isMissingCredentials } from "./apiServices/apiInstance";
import SignInRequiredDialog from "./components/common/SignInRequiredDialog";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error) =>
        failureCount < 3 && !isMissingCredentials(error),
    },
  },
});

function App() {
  const theme = useThemeMode((state) => state.theme);
  const installApp = useInstallPrompt();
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
        <SignInRequiredDialog />
        <Routes>
          <Route index element={<LandingPage />} />
          <Route element={<AuthLayout />}>
            <Route path={"/sign-up"} element={<SignUpPage />} />
            <Route path={"/sign-in"} element={<SignInPage />} />
            <Route
              path={routes.forgotPasswordPage}
              element={<ForgotPasswordPage />}
            />
            <Route
              path={routes.verifyEmailPage}
              element={<VerifyEmailPage />}
            />
            <Route
              path={routes.resetPasswordPage}
              element={<ResetPasswordPage />}
            />
          </Route>
          <Route
            element={
              <MainLayout installToast={<InstallAppToast {...installApp} />} />
            }
          >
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
              path={removeRoutePrefixForwardSlash(
                `${routes.studyPage}/results`,
              )}
              element={<StudyResultsPage />}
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
              path={removeRoutePrefixForwardSlash(
                `${routes.decksPage}/:deckId`,
              )}
              element={<DeckDetailsPage />}
            />
            <Route
              path={removeRoutePrefixForwardSlash(routes.cardsPage)}
              element={<CardsPage />}
            />
            <Route
              path={routes.accountSettingsPage}
              element={<AccountSettingsPage />}
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
