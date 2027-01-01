import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, OnDestroy, OnInit, ViewChild, effect, inject, signal } from '@angular/core';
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
  @ViewChild('messageList') private messageList?: ElementRef<HTMLDivElement>;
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

  private keepMessagesAtBottom = true;
  private scrollFrame?: number;

  constructor() {
    effect(() => {
      this.chat.messages();
      const conversationId = this.selected()?.id;
      if (conversationId && this.keepMessagesAtBottom) this.scrollToBottom(conversationId);
    });
  }

  async ngOnInit(): Promise<void> {
    const user = this.auth.currentUser();
    if (user) this.chat.connect(user.username, this.auth.isAdmin());
    try { const courses = await firstValueFrom(this.coursesService.getCourses()); if (this.alive) this.courses.set(courses); }
    catch { this.notice.set('Course list could not be loaded.'); }
    if (this.alive && user && !this.auth.isAdmin()) await this.startJen();
  }
  ngOnDestroy(): void { this.alive = false; if (this.scrollFrame !== undefined) cancelAnimationFrame(this.scrollFrame); }
  select(conversation: Conversation): void { this.keepMessagesAtBottom = true; this.selected.set(conversation); this.chat.open(conversation.id); this.draft = ''; }
  onMessagesScroll(event: Event): void {
    const element = event.currentTarget as HTMLDivElement;
    this.keepMessagesAtBottom = element.scrollHeight - element.scrollTop - element.clientHeight < 80;
  }
  async startJen(): Promise<void> {
    if (this.busy()) return;
    await this.perform(async () => {
      const conversation = await this.chat.call<Conversation>('startJenConversation', {});
      if (this.alive) this.select(conversation);
    });
  }
  async startAdvisor(): Promise<void> {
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
    const sent = await this.perform(async () => {
      this.keepMessagesAtBottom = true;
      if (conversation.type === 'jen' && !this.auth.isAdmin()) {
        await this.chat.call('sendJenMessage', { conversationId: conversation.id, text, requestId: this.requestId });
      } else {
        await this.chat.call('sendMessage', { conversationId: conversation.id, text, messageId: this.requestId });
      }
      this.draft = ''; this.pendingText = ''; this.requestId = '';
    });
    if (sent) this.scrollToBottom(conversation.id);
    if (!sent) { this.pendingText = ''; this.requestId = ''; }
  }
  async assign(): Promise<void> {
    if (!this.courseId || !this.advisorEmail.trim() || this.busy()) return;
    await this.perform(async () => {
      await this.chat.call('assignAdvisor', { courseId: this.courseId, email: this.advisorEmail.trim() });
      this.notice.set('Advisor assigned. New conversations will use this advisor.');
    });
  }
  async report(messageId: string): Promise<void> {
    const conversation = this.selected();
    if (!conversation || conversation.type !== 'jen' || this.busy()) return;
    await this.perform(async () => {
      await this.chat.call('reportJenAnswer', { conversationId: conversation.id, messageId });
      this.notice.set('Thanks. An admin can review this answer.');
    });
  }
  private async perform(action: () => Promise<void>): Promise<boolean> {
    this.busy.set(true); this.notice.set('');
    try { await action(); return true; }
    catch (error) {
      const code = (error as { code?: string }).code;
      this.notice.set(code === 'functions/resource-exhausted' ? 'You have reached the maximum requests for today. Please try again after 24 hours'
        : code === 'functions/failed-precondition' ? 'This course does not have an available advisor yet.'
        : code === 'functions/not-found' ? 'That account could not be found. Ask the advisor to sign in first.'
        : code === 'functions/permission-denied' ? 'This action is not available for your account.'
        : code === 'functions/unavailable' ? 'Jen could not answer right now. Please try again later.'
        : 'We could not complete that action. Please try again.');
      return false;
    } finally { this.busy.set(false); }
  }
  private scrollToBottom(conversationId: string): void {
    if (this.scrollFrame !== undefined) cancelAnimationFrame(this.scrollFrame);
    this.scrollFrame = requestAnimationFrame(() => {
      this.scrollFrame = undefined;
      const element = this.messageList?.nativeElement;
      if (!this.alive || !this.keepMessagesAtBottom || this.selected()?.id !== conversationId || !element) return;
      const behavior: ScrollBehavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
      element.scrollTo({ top: element.scrollHeight, behavior });
    });
  }
}
