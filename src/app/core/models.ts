export type UserRole = 'Learner' | 'Advisor' | 'Admin';

export interface AppUser {
  firstName: string;
  lastName: string;
  email: string;
  photoURL?: string | null;
  dateJoined: string;
  username: string;
  role: UserRole;
  accessTier?: 'trial' | 'monthly' | 'admin';
  trialEndsAt?: string | null;
}

export interface Lesson {
  id: string;
  title: string;
  contentPath: string;
}

export interface CourseModule {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  shortTitle: string;
  categoryId: string;
  description: string;
  eyebrow: string;
  image: string;
  icon?: string;
  visualType: 'abstract' | 'photo';
  accent: string;
  modules: CourseModule[];
}

export interface CourseCategory {
  id: string;
  title: string;
  description: string;
}

export interface CourseProgress {
  completedLessons: number;
  totalLessons: number;
  percentage: number;
}

export interface LessonLocation {
  courseId: string;
  moduleId: string;
  lessonId: string;
}

export interface LearnerProgressState {
  completed: string[];
  lastVisited: Record<string, LessonLocation>;
  recentlyAccessed: string[];
}
