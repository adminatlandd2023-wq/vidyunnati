import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { AuthService } from '../../core/services/auth.service';
import { CourseService } from '../../core/services/course.service';
import { Course } from '../../core/models';
import { Conversation, MessagingService } from './messaging.service';
import { PushService } from './push.service';

@Component({
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule],
  providers: [MessagingService],
  templateUrl: './messaging.component.html',
  styleUrl: './messaging.component.scss'
})
export class MessagingComponent implements OnInit, OnDestroy {
  readonly auth = inject(AuthService);
  readonly chat = inject(MessagingService);
  readonly push = inject(PushService);
  private readonly coursesService = inject(CourseService);
  readonly courses = signal<Course[]>([]);
  readonly selected = signal<Conversation | null>(null);
  readonly busy = signal(false);
  readonly notice = signal('');
  readonly adminPanel = signal(false);
  courseId = '';
  advisorEmail = '';
  draft = '';
  private requestId = '';
  private pendingText = '';
  private pendingConversation = '';
  private alive = true;

  async ngOnInit(): Promise<void> {
    const user = this.auth.currentUser();
    if (user) this.chat.connect(user.username, this.auth.isAdmin());
    try { const courses = await firstValueFrom(this.coursesService.getCourses()); if (this.alive) this.courses.set(courses); }
    catch { this.notice.set('Course list could not be loaded.'); }
  }
  ngOnDestroy(): void { this.alive = false; }
  select(conversation: Conversation): void { this.selected.set(conversation); this.chat.open(conversation.id); this.draft = ''; }
  async start(): Promise<void> {
    if (!this.courseId || this.busy()) return;
    await this.perform(async () => {
      const conversation = await this.chat.call<Conversation>('startConversation', { courseId: this.courseId });
      if (this.alive) this.select(conversation);
    });
  }
  async send(): Promise<void> {
    const conversation = this.selected();
    const text = this.draft.trim();
    if (!conversation || !text || this.busy()) return;
    if (text !== this.pendingText || conversation.id !== this.pendingConversation) {
      this.requestId = crypto.randomUUID(); this.pendingText = text; this.pendingConversation = conversation.id;
    }
    await this.perform(async () => {
      await this.chat.call('sendMessage', { conversationId: conversation.id, text, messageId: this.requestId });
      this.draft = ''; this.pendingText = ''; this.requestId = '';
    });
  }
  async assign(): Promise<void> {
    if (!this.courseId || !this.advisorEmail.trim() || this.busy()) return;
    await this.perform(async () => {
      await this.chat.call('assignAdvisor', { courseId: this.courseId, email: this.advisorEmail.trim() });
      this.notice.set('Advisor assigned. New conversations will use this advisor.');
    });
  }
  private async perform(action: () => Promise<void>): Promise<void> {
    this.busy.set(true); this.notice.set('');
    try { await action(); }
    catch (error) {
      const code = (error as { code?: string }).code;
      this.notice.set(code === 'functions/failed-precondition' ? 'This course does not have an available advisor yet.'
        : code === 'functions/not-found' ? 'That account could not be found. Ask the advisor to sign in first.'
        : code === 'functions/permission-denied' ? 'This action is not available for your account.'
        : 'We could not complete that action. Please try again.');
    } finally { this.busy.set(false); }
  }
}
