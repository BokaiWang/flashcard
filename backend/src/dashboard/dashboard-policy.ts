import { Policy } from '@nestjs/authorization';
import { AuthenticatedUser } from '../auth/types.js';

@Policy()
export class DashboardPolicy {
  readDashboardInfo(user: AuthenticatedUser | null) {
    return user !== null;
  }

  readLearningActivity(user: AuthenticatedUser | null) {
    return user !== null;
  }
}
