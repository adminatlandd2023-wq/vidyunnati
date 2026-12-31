import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-welcome',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main class="splash-screen">
      <div class="splash-aura" aria-hidden="true"></div>
      <div class="splash-content">
        <img class="splash-symbol" src="assets/vidyunnati-mark.svg" alt="" width="58" height="58" />
        <div class="splash-wordmark">VIDYUNNATI</div>
        <p>Elevate lives through the power of shared knowledge.</p>
        <div class="splash-progress" aria-hidden="true"><span></span></div>
      </div>
    </main>
  `,
  styles: [`
    .splash-screen{min-height:100vh;background:#fbfaf7;display:grid;place-items:center;overflow:hidden;position:relative;color:#211f1c}
    .splash-aura{position:absolute;width:580px;height:580px;border-radius:50%;background:radial-gradient(circle,rgba(41,73,168,.10),rgba(41,73,168,.035) 44%,transparent 70%);animation:aura 2.4s ease both}
    .splash-content{position:relative;text-align:center;animation:rise .9s ease both}
    .splash-symbol{display:block;width:58px;height:58px;object-fit:contain;margin:0 auto 25px}
    .splash-wordmark{font:800 clamp(21px,4vw,30px) Manrope,sans-serif;letter-spacing:.2em;color:#211f1c}
    .splash-content p{color:#625c54;font-size:12px;letter-spacing:.06em;margin:18px 0 32px}
    .splash-progress{height:2px;width:180px;background:rgba(41,73,168,.15);margin:auto;overflow:hidden}
    .splash-progress span{display:block;width:35%;height:100%;background:#2949a8;animation:progress 1.45s ease forwards}
    @keyframes rise{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
    @keyframes aura{from{opacity:0;transform:scale(.88)}to{opacity:1;transform:scale(1)}}
    @keyframes progress{to{width:100%}}
  `]
})
export class WelcomeComponent implements OnInit, OnDestroy {
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);
  private timer?: number;

  ngOnInit(): void {
    if (!this.auth.isAuthenticated()) {
      void this.router.navigateByUrl('/login');
      return;
    }
    this.timer = window.setTimeout(() => void this.router.navigateByUrl('/dashboard'), 1600);
  }

  ngOnDestroy(): void {
    if (this.timer !== undefined) window.clearTimeout(this.timer);
  }
}
