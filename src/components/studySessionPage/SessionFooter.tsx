import LearningSessionFooter, {
  type LearningSessionFooterProps,
} from "./LearningSessionFooter";
import TestSessionFooter, {
  type TestSessionFooterProps,
} from "./TestSessionFooter";
import TestSubmissionFooter, {
  type TestSubmissionFooterProps,
} from "./TestSubmissionFooter";

type SessionFooterProps =
  | LearningSessionFooterProps
  | TestSessionFooterProps
  | TestSubmissionFooterProps;

const SessionFooter = (props: SessionFooterProps) => {
  switch (props.variant) {
    case "learning":
      return <LearningSessionFooter {...props} />;
    case "test":
      return <TestSessionFooter {...props} />;
    case "submission":
      return <TestSubmissionFooter {...props} />;
  }
};

export default SessionFooter;
